import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  AlertTriangle,
  Award,
  Building2,
  Check,
  ChevronDown,
  ClipboardList,
  FileText,
  History,
  Layers,
  LogIn,
  LogOut,
  Plus,
  Printer,
  Save,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { DashboardView } from './components/DashboardView';
import { DeficienciesView } from './components/DeficienciesView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { InspectionFormView } from './components/InspectionFormView';
import { LandingSignInView } from './components/LandingSignInView';
import { PrintableReportView } from './components/PrintableReportView';
import { PropertiesView } from './components/PropertiesView';
import { ReportsLibraryView } from './components/ReportsLibraryView';
import { SettingsView } from './components/SettingsView';
import { createSampleDryInspectionDraft } from './data/dryPipeCatalog';
import {
  createDefaultSixMonthLog,
  createSampleInspectionDraft,
  getItemsForReportType,
} from './data/nfpa25Catalog';
import {
  getReportMeta,
  normalizeReportType,
  REPORT_CATEGORIES,
  REPORT_METADATA,
} from './data/reportRegistry';
import { auth, generateDocId, googleProvider, testConnection } from './lib/firebase';
import {
  computeSummaryCounts,
  deleteInspectionRecord,
  isItemDeficient,
  loadDeficiencies,
  loadInspections,
  loadProperties,
  loadUserProfile,
  removeProperty,
  resolveDeficiencyRecord,
  saveInspectionWithDeficiencies,
  saveProperty,
  saveUserProfile,
} from './lib/itmService';
import { exportReportToPdf } from './lib/pdfExport';
import {
  DeficiencyRecord,
  DeficiencySeverity,
  InspectionReport,
  PropertyRecord,
  ReportType,
  UserProfile,
  WorkspaceTab,
} from './types/itm';

function createBlankReport(
  ownerId: string,
  profile: UserProfile | null,
  reportType: ReportType = 'wet'
): InspectionReport {
  const today = new Date().toISOString().slice(0, 10);
  const meta = getReportMeta(reportType);
  const defaultFreqs = meta.showFrequencySelector
    ? [meta.frequencyOptions?.includes('Quarterly') ? 'Quarterly' : meta.frequencyOptions?.[0] || 'Annually']
    : [];
  return {
    id: generateDocId(reportType === 'wet' ? 'itm' : reportType.slice(0, 12)),
    ownerId,
    reportType,
    propertyId: '',
    propertyName: '',
    propertyAddress: '',
    propertyPhone: '',
    inspectorName: profile?.inspectorName || '',
    contractNo: '',
    inspectionDate: today,
    frequencies: defaultFreqs,
    answers: {},
    readings: {},
    deficiencyNotes: {},
    comments: '',
    sixMonthLog: createDefaultSixMonthLog(today.slice(0, 4)),
    customData: { fields: {}, tables: {} },
    signatureData: '',
    signatureDate: today,
    contractorName: profile?.contractorName || '',
    contractorAddress: profile?.contractorAddress || '',
    licenseNo: profile?.licenseNo || '',
    status: 'draft',
    yesCount: 0,
    noCount: 0,
    naCount: 0,
    totalItems: getItemsForReportType(reportType).length,
  };
}

const LOCAL_SAVED_KEY = 'bsl_local_saved_reports_v1';

function loadLocalSavedReports(): InspectionReport[] {
  try {
    const raw = localStorage.getItem(LOCAL_SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalSavedReports(reports: InspectionReport[]): void {
  try {
    localStorage.setItem(LOCAL_SAVED_KEY, JSON.stringify(reports));
  } catch {
    // ignore quota errors
  }
}

const LOCAL_COMPANY_LOGO_KEY = 'suppressionlink_company_logo_v1';

function loadLocalCompanyLogo(): string {
  try {
    return localStorage.getItem(LOCAL_COMPANY_LOGO_KEY) || '';
  } catch {
    return '';
  }
}

function writeLocalCompanyLogo(val: string): void {
  try {
    if (val) {
      localStorage.setItem(LOCAL_COMPANY_LOGO_KEY, val);
    } else {
      localStorage.removeItem(LOCAL_COMPANY_LOGO_KEY);
    }
  } catch {
    // ignore storage quota errors
  }
}

function WorkspaceApp() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [previewEntered, setPreviewEntered] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [savingReportId, setSavingReportId] = useState<string | null>(null);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(null);
  const [confirmFinalize, setConfirmFinalize] = useState(false);
  const [formsMenuOpen, setFormsMenuOpen] = useState(false);
  const formsMenuRef = useRef<HTMLDivElement | null>(null);

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('inspection');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [localCompanyLogoData, setLocalCompanyLogoData] = useState<string>(() =>
    loadLocalCompanyLogo()
  );
  const [properties, setProperties] = useState<PropertyRecord[]>([]);
  const [inspections, setInspections] = useState<InspectionReport[]>([]);
  const [deficiencies, setDeficiencies] = useState<DeficiencyRecord[]>([]);

  const [openReports, setOpenReports] = useState<InspectionReport[]>(() => {
    const sample = createSampleInspectionDraft('preview');
    const counts = computeSummaryCounts(sample.answers, 'wet');
    return [{ ...sample, ...counts }];
  });
  const [activeReportId, setActiveReportId] = useState<string>(() => {
    return createSampleInspectionDraft('preview').id;
  });
  const [severitiesByReportId, setSeveritiesByReportId] = useState<
    Record<string, Record<string, DeficiencySeverity>>
  >({});

  const activeReport = useMemo(() => {
    return (
      openReports.find((r) => r.id === activeReportId) ||
      openReports[0] ||
      createBlankReport(user?.uid || 'preview', profile, 'wet')
    );
  }, [openReports, activeReportId, user?.uid, profile]);

  const setActiveReport = useCallback(
    (updater: InspectionReport | ((prev: InspectionReport) => InspectionReport)) => {
      setOpenReports((prevList) => {
        const idx = prevList.findIndex((r) => r.id === activeReport.id);
        if (idx === -1) {
          const next = typeof updater === 'function' ? updater(activeReport) : updater;
          return [...prevList, next];
        }
        const current = prevList[idx];
        const next = typeof updater === 'function' ? updater(current) : updater;
        return prevList.map((r, i) => (i === idx ? next : r));
      });
    },
    [activeReport]
  );

  const activeSeverities = useMemo(
    () => severitiesByReportId[activeReport.id] || {},
    [severitiesByReportId, activeReport.id]
  );

  useEffect(() => {
    if (!formsMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (formsMenuRef.current && !formsMenuRef.current.contains(e.target as Node)) {
        setFormsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [formsMenuOpen]);

  const showToast = useCallback((msg: string, isError = false) => {
    setToast({ msg, isError });
    setTimeout(() => setToast(null), isError ? 6000 : 3500);
  }, []);

  const formatErrorMsg = (err: unknown, fallback: string): string => {
    if (!(err instanceof Error)) return fallback;
    try {
      const parsed = JSON.parse(err.message);
      if (parsed?.error) return String(parsed.error).slice(0, 180);
    } catch {
      // plain error string
    }
    return err.message.slice(0, 180) || fallback;
  };

  const refreshCloudData = useCallback(async (uid: string) => {
    setLoadingData(true);
    try {
      const [userProf, propsList, inspList, defList] = await Promise.all([
        loadUserProfile(uid),
        loadProperties(uid),
        loadInspections(uid),
        loadDeficiencies(uid),
      ]);
      setProfile(userProf);
      setProperties(propsList);
      setInspections(inspList);
      setDeficiencies(defList);
    } catch (err) {
      showToast(formatErrorMsg(err, 'Unable to sync cloud reports.'), true);
    } finally {
      setLoadingData(false);
    }
  }, [showToast]);

  useEffect(() => {
    testConnection();
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        await refreshCloudData(nextUser.uid);
        setOpenReports((prev) => {
          const userOwned = prev.filter((r) => r.ownerId === nextUser.uid);
          if (userOwned.length > 0) return userOwned;
          const fresh = createBlankReport(nextUser.uid, null, 'wet');
          setActiveReportId(fresh.id);
          return [fresh];
        });
      } else {
        setProfile(null);
        setProperties([]);
        const sample = createSampleInspectionDraft('preview');
        const counts = computeSummaryCounts(sample.answers, 'wet');
        const sampleWithCounts: InspectionReport = { ...sample, ...counts };
        const drySample = createSampleDryInspectionDraft('preview');
        const dryCounts = computeSummaryCounts(drySample.answers, 'dry');
        const drySampleWithCounts: InspectionReport = { ...drySample, ...dryCounts };
        const localSaved = loadLocalSavedReports();
        const combined = [...localSaved];
        if (!combined.some((r) => r.id === sampleWithCounts.id)) {
          combined.push(sampleWithCounts);
        }
        if (!combined.some((r) => r.id === drySampleWithCounts.id)) {
          combined.push(drySampleWithCounts);
        }
        setInspections(combined);
        setDeficiencies([
          {
            id: 'sample_def_1',
            ownerId: 'preview',
            inspectionId: sample.id,
            propertyName: sample.propertyName,
            itemId: 'quarterly_fdc_plugs',
            sectionTitle: 'Inspections: Quarterly',
            itemLabel: 'Plugs/caps are in place',
            severity: 'non-critical',
            notes: sample.deficiencyNotes.quarterly_fdc_plugs,
            status: 'open',
            resolutionNotes: '',
          },
          {
            id: 'sample_def_2',
            ownerId: 'preview',
            inspectionId: sample.id,
            propertyName: sample.propertyName,
            itemId: 'annual_sprinklers_spare',
            sectionTitle: 'Inspections: Annual',
            itemLabel:
              'Spare sprinklers — proper number and type, including installation wrench',
            severity: 'non-critical',
            notes: sample.deficiencyNotes.annual_sprinklers_spare,
            status: 'open',
            resolutionNotes: '',
          },
        ]);
        setOpenReports([sampleWithCounts, drySampleWithCounts]);
        setActiveReportId(sampleWithCounts.id);
      }
    });
    return unsubscribe;
  }, [refreshCloudData]);

  const handleSignIn = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      setPreviewEntered(false);
    } catch (err) {
      const msg = formatErrorMsg(err, 'Google sign-in popup was cancelled or blocked.');
      setAuthError(msg);
      showToast(msg, true);
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setPreviewEntered(false);
    setAuthError(null);
  };

  const currentReportType = normalizeReportType(activeReport.reportType);
  const activeMeta = getReportMeta(currentReportType);

  const upsertAndActivateReport = useCallback((reportToOpen: InspectionReport, tab: WorkspaceTab = 'inspection') => {
    setConfirmFinalize(false);
    setFormsMenuOpen(false);
    setOpenReports((prev) => {
      const exists = prev.some((r) => r.id === reportToOpen.id);
      return exists
        ? prev.map((r) => (r.id === reportToOpen.id ? reportToOpen : r))
        : [...prev, reportToOpen];
    });
    setActiveReportId(reportToOpen.id);
    setActiveTab(tab);
  }, []);

  const ensureReportForType = useCallback(
    (targetType: ReportType): InspectionReport => {
      const uid = user?.uid || 'preview';
      const existingOpen = openReports.find(
        (r) => normalizeReportType(r.reportType) === targetType && r.ownerId === uid
      );
      if (existingOpen) return existingOpen;

      if (!user && targetType === 'dry') {
        const drySample = createSampleDryInspectionDraft('preview');
        return { ...drySample, ...computeSummaryCounts(drySample.answers, 'dry') };
      }
      if (!user && targetType === 'wet') {
        const wetSample = createSampleInspectionDraft('preview');
        return { ...wetSample, ...computeSummaryCounts(wetSample.answers, 'wet') };
      }
      return createBlankReport(uid, profile, targetType);
    },
    [openReports, profile, user]
  );

  const handleSwitchReportType = (targetType: ReportType) => {
    const targetReport = ensureReportForType(targetType);
    upsertAndActivateReport(targetReport, 'inspection');
  };

  const handleNewInspection = (overrideType?: ReportType) => {
    const uid = user?.uid || 'preview';
    const targetType = overrideType || currentReportType;
    const fresh = createBlankReport(uid, profile, targetType);
    upsertAndActivateReport(fresh, 'inspection');
  };

  const handleCloseOpenReport = (reportId: string) => {
    setOpenReports((prev) => {
      const remaining = prev.filter((r) => r.id !== reportId);
      if (remaining.length === 0) {
        const uid = user?.uid || 'preview';
        const fallback = createBlankReport(uid, profile, 'wet');
        setActiveReportId(fallback.id);
        return [fallback];
      }
      if (activeReportId === reportId) {
        setActiveReportId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleStartForProperty = (prop: PropertyRecord) => {
    const uid = user?.uid || 'preview';
    const next = createBlankReport(uid, profile, currentReportType);
    next.propertyId = prop.id;
    next.propertyName = prop.name;
    next.propertyAddress = prop.address;
    next.propertyPhone = prop.phone;
    next.contractNo = prop.contractNo;
    upsertAndActivateReport(next, 'inspection');
  };

  const handleOpenInspection = (report: InspectionReport) => {
    const sevMap: Record<string, DeficiencySeverity> = {};
    for (const d of deficiencies) {
      if (d.inspectionId === report.id) {
        sevMap[d.itemId] = d.severity;
      }
    }
    setSeveritiesByReportId((prev) => ({ ...prev, [report.id]: sevMap }));
    upsertAndActivateReport(report, 'inspection');
  };

  const handlePrintInspection = (report: InspectionReport) => {
    upsertAndActivateReport(report, 'report');
  };

  const handlePrintReportType = (targetType: ReportType) => {
    const targetReport = ensureReportForType(targetType);
    upsertAndActivateReport(targetReport, 'report');
  };

  const handlePersistSpecificReport = async (
    targetReport: InspectionReport,
    targetStatus: 'draft' | 'completed'
  ) => {
    const rType = normalizeReportType(targetReport.reportType);
    const meta = getReportMeta(rType);
    const cf = targetReport.customData?.fields || {};
    const inferredPropName =
      targetReport.propertyName.trim() ||
      cf.he_prop?.trim() ||
      cf.ag_owner?.trim() ||
      cf.ug_owner?.trim() ||
      cf.pp_job_name?.trim() ||
      cf.hf_location?.trim() ||
      '';

    if (targetStatus === 'completed' && !inferredPropName) {
      showToast('Enter a Property Name before finalizing this report.', true);
      upsertAndActivateReport(targetReport, 'inspection');
      return;
    }

    const finalPropName = inferredPropName || `Draft — ${meta.shortTitle}`;
    const counts = computeSummaryCounts(targetReport.answers, rType);

    if (!user) {
      const localReport: InspectionReport = {
        ...targetReport,
        reportType: rType,
        ownerId: 'preview',
        propertyName: finalPropName,
        status: targetStatus,
        ...counts,
      };
      setOpenReports((prev) =>
        prev.map((r) => (r.id === localReport.id ? localReport : r))
      );
      setInspections((prev) => {
        const nextList = prev.some((i) => i.id === localReport.id)
          ? prev.map((i) => (i.id === localReport.id ? localReport : i))
          : [localReport, ...prev];
        writeLocalSavedReports(nextList);
        return nextList;
      });
      showToast(
        `${meta.shortTitle} (${localReport.id.toUpperCase()}) saved locally. Sign in with Google to sync to cloud.`
      );
      return;
    }

    setSavingReportId(targetReport.id);
    try {
      const existing = inspections.some((i) => i.id === targetReport.id);
      const reportToSave: InspectionReport = {
        ...targetReport,
        reportType: rType,
        ownerId: user.uid,
        propertyName: finalPropName,
        status: targetStatus,
        ...counts,
      };
      await saveInspectionWithDeficiencies(
        user.uid,
        reportToSave,
        existing,
        deficiencies,
        severitiesByReportId[targetReport.id] || {}
      );
      setOpenReports((prev) =>
        prev.map((r) => (r.id === reportToSave.id ? reportToSave : r))
      );
      await refreshCloudData(user.uid);
      showToast(
        targetStatus === 'completed'
          ? `${meta.shortTitle} (${reportToSave.id.toUpperCase()}) finalized & locked.`
          : `${meta.shortTitle} (${reportToSave.id.toUpperCase()}) saved separately.`
      );
    } catch (err) {
      showToast(formatErrorMsg(err, 'Failed to save report to cloud database.'), true);
    } finally {
      setSavingReportId(null);
    }
  };

  const handlePersistReport = async (targetStatus: 'draft' | 'completed') => {
    await handlePersistSpecificReport(activeReport, targetStatus);
  };

  const handleHeaderPdfClick = async () => {
    const needsTabSwitch = activeTab !== 'report';
    if (needsTabSwitch) {
      setActiveTab('report');
    }
    setExportingPdf(true);
    try {
      if (needsTabSwitch) {
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => setTimeout(resolve, 180))
        );
      }
      const sheetEl = document.getElementById('printable-report-sheet');
      const { filename, blobUrl } = await exportReportToPdf(sheetEl, activeReport, false);
      URL.revokeObjectURL(blobUrl);
      showToast(`Saved ${filename}`);
    } catch (err) {
      showToast(formatErrorMsg(err, 'Unable to generate PDF.'), true);
    } finally {
      setExportingPdf(false);
    }
  };

  const handleDuplicateReport = () => {
    const uid = user?.uid || 'preview';
    const today = new Date().toISOString().slice(0, 10);
    const rType = normalizeReportType(activeReport.reportType);
    const cloned: InspectionReport = {
      ...activeReport,
      reportType: rType,
      id: generateDocId(rType === 'wet' ? 'itm' : rType.slice(0, 12)),
      ownerId: uid,
      inspectionDate: today,
      signatureData: '',
      signatureDate: today,
      status: 'draft',
    };
    upsertAndActivateReport(cloned, 'inspection');
    showToast('Duplicated into a separate editable report.');
  };

  const handleDeleteInspection = async (report: InspectionReport) => {
    if (!user) {
      setInspections((prev) => {
        const nextList = prev.filter((i) => i.id !== report.id);
        writeLocalSavedReports(nextList);
        return nextList;
      });
      if (openReports.some((r) => r.id === report.id)) {
        handleCloseOpenReport(report.id);
      }
      showToast('Local inspection report deleted.');
      return;
    }
    try {
      await deleteInspectionRecord(report.id, deficiencies);
      await refreshCloudData(user.uid);
      if (openReports.some((r) => r.id === report.id)) {
        handleCloseOpenReport(report.id);
      }
      showToast('Inspection report deleted.');
    } catch (err) {
      showToast(formatErrorMsg(err, 'Unable to delete report.'), true);
    }
  };

  const handleSaveProperty = async (
    prop: Omit<PropertyRecord, 'ownerId' | 'createdAt' | 'updatedAt'>,
    isExisting: boolean
  ) => {
    if (!user) return;
    try {
      await saveProperty(user.uid, prop, isExisting);
      await refreshCloudData(user.uid);
      showToast(isExisting ? 'Property updated.' : 'Property added.');
    } catch (err) {
      showToast(formatErrorMsg(err, 'Unable to save property.'), true);
    }
  };

  const handleDeleteProperty = async (id: string) => {
    if (!user) return;
    try {
      await removeProperty(id);
      await refreshCloudData(user.uid);
      showToast('Property removed.');
    } catch (err) {
      showToast(formatErrorMsg(err, 'Unable to remove property.'), true);
    }
  };

  const handleResolveDeficiency = async (
    id: string,
    resolutionNotes: string
  ) => {
    if (!user) return;
    try {
      await resolveDeficiencyRecord(id, resolutionNotes);
      await refreshCloudData(user.uid);
      showToast('Deficiency marked as resolved.');
    } catch (err) {
      showToast(formatErrorMsg(err, 'Unable to resolve deficiency.'), true);
    }
  };

  const handleSaveProfile = async (
    data: Omit<UserProfile, 'uid' | 'updatedAt'>
  ) => {
    const nextLogo = data.companyLogoData ?? localCompanyLogoData;
    setLocalCompanyLogoData(nextLogo);
    writeLocalCompanyLogo(nextLogo);
    if (!user) return;
    try {
      await saveUserProfile(
        user.uid,
        { ...data, companyLogoData: nextLogo },
        Boolean(profile)
      );
      await refreshCloudData(user.uid);
      showToast('Contractor profile saved.');
    } catch (err) {
      showToast(formatErrorMsg(err, 'Unable to save contractor profile.'), true);
    }
  };

  const handleUpdateCompanyLogo = async (nextLogoData: string) => {
    setLocalCompanyLogoData(nextLogoData);
    writeLocalCompanyLogo(nextLogoData);
    setProfile((prev) => (prev ? { ...prev, companyLogoData: nextLogoData } : prev));
    if (user) {
      try {
        await saveUserProfile(
          user.uid,
          {
            inspectorName: profile?.inspectorName || user.displayName || '',
            contractorName:
              profile?.contractorName || activeReport.contractorName || '',
            contractorAddress: profile?.contractorAddress || '',
            licenseNo: profile?.licenseNo || '',
            companyLogoText: profile?.companyLogoText || '',
            companyLogoData: nextLogoData,
          },
          Boolean(profile)
        );
        await refreshCloudData(user.uid);
      } catch (err) {
        showToast(formatErrorMsg(err, 'Unable to sync company logo to cloud.'), true);
        return;
      }
    }
    showToast(
      nextLogoData
        ? 'Company logo updated for the right side of the report header.'
        : 'Company logo removed from report header.'
    );
  };

  const activeHealth = useMemo(() => {
    let answered = 0;
    let deficient = 0;
    let critical = 0;
    for (const [itemId, ans] of Object.entries(activeReport.answers)) {
      if (ans) {
        answered += 1;
        if (isItemDeficient(itemId, ans)) {
          deficient += 1;
          const sev = activeSeverities[itemId] || 'non-critical';
          if (sev === 'critical' || sev === 'impairment') critical += 1;
        }
      }
    }
    const healthLabel =
      critical > 0 ? 'CRITICAL' : deficient > 0 ? 'DEFICIENT' : 'GOOD';
    const resultLabel = deficient > 0 ? 'FAIL' : 'PASS';
    const score =
      answered === 0
        ? 100
        : Math.max(0, Math.round(((answered - deficient) / answered) * 100));
    return { healthLabel, resultLabel, score };
  }, [activeReport.answers, activeSeverities]);

  const openDeficiencyCount = deficiencies.filter(
    (d) => d.status === 'open'
  ).length;

  const navTabs: {
    id: WorkspaceTab;
    label: string;
    icon: typeof ClipboardList;
    count?: number;
  }[] = [
    { id: 'reports', label: 'All 21 Reports', icon: Layers },
    { id: 'inspection', label: 'Active Editor', icon: ClipboardList },
    { id: 'dashboard', label: 'History', icon: History },
    { id: 'properties', label: 'Directory', icon: Users },
    {
      id: 'deficiencies',
      label: 'Deficiencies',
      icon: AlertTriangle,
      count: openDeficiencyCount,
    },
    { id: 'settings', label: 'Admin', icon: ShieldCheck },
  ];

  const displayCompany =
    activeReport.contractorName ||
    profile?.contractorName ||
    user?.displayName ||
    'Contractor Account';

  const effectiveCompanyLogoData =
    profile?.companyLogoData !== undefined ? profile.companyLogoData : localCompanyLogoData;

  const saving = savingReportId === activeReport.id;

  if (!authReady) {
    return (
      <div className="min-h-screen workspace-backdrop flex items-center justify-center p-6">
        <div className="bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-sm px-8 py-6 flex flex-col items-center gap-3 text-center">
          <img
            src="/assets/aistudio/Building_SuppressionLink_Shield_Logo_38c6baa7.png"
            alt="Building SuppressionLink ITM Logo"
            referrerPolicy="no-referrer"
            className="h-24 w-auto object-contain"
          />
          <div className="text-sm font-semibold text-[#0F243E]">
            Loading Building SuppressionLink ITM...
          </div>
        </div>
      </div>
    );
  }

  if (!user && !previewEntered) {
    return (
      <LandingSignInView
        onSignIn={handleSignIn}
        onEnterPreview={() => {
          setAuthError(null);
          setPreviewEntered(true);
        }}
        signingIn={signingIn}
        authError={authError}
      />
    );
  }

  return (
    <div className="min-h-screen workspace-backdrop text-slate-900 flex flex-col">
      {/* Top SuppressionLink Header */}
      <header className="no-print bg-white/95 backdrop-blur-sm border-b border-slate-200/90 sticky top-0 z-30 shadow-xs">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-3 pb-2.5 space-y-2.5">
          {/* Header Row 1: Logo + Primary Workspace Tabs + Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Brand Crest & Standard Subtitle */}
            <div className="flex items-center gap-3 shrink-0">
              <img
                src="/assets/aistudio/Building_SuppressionLink_Shield_Logo_38c6baa7.png"
                alt="Building SuppressionLink ITM Logo"
                referrerPolicy="no-referrer"
                className="h-24 sm:h-28 w-auto object-contain shrink-0"
              />
              <div className="leading-tight">
                <div className="text-sm sm:text-base font-bold text-[#0F243E] tracking-tight uppercase whitespace-nowrap">
                  BUILDING SUPPRESSIONLINK ITM
                </div>
                <div className="text-[11px] font-medium text-slate-500 tracking-wide uppercase whitespace-nowrap">
                  {activeMeta.subtitle}
                </div>
              </div>
            </div>

            {/* Primary Nav Tabs & Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5">
              <nav className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl">
                {navTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {tab.label}
                      {typeof tab.count === 'number' && tab.count > 0 && (
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            isActive ? 'text-blue-100' : 'text-red-600'
                          }`}
                        >
                          ({tab.count})
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleNewInspection()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New
                </button>

                <button
                  type="button"
                  disabled={saving || activeReport.status === 'completed'}
                  onClick={() => handlePersistReport('draft')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  <Save className="w-3.5 h-3.5" />
                  {saving ? 'Saving...' : 'Save'}
                </button>

                <button
                  type="button"
                  disabled={exportingPdf}
                  onClick={handleHeaderPdfClick}
                  title="Download standalone PDF for current report"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 ${
                    activeTab === 'report'
                      ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                      : 'text-blue-700 bg-blue-50 border-blue-200 hover:bg-blue-100'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  {exportingPdf ? 'Saving PDF...' : 'PDF'}
                </button>

                {activeReport.status === 'completed' ? (
                  <button
                    type="button"
                    onClick={() => setActiveTab('report')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Award className="w-3.5 h-3.5" />
                    Finalized
                  </button>
                ) : !confirmFinalize ? (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => {
                      if (!user) {
                        showToast('Sign in with Google to finalize and lock reports.');
                        return;
                      }
                      setConfirmFinalize(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Award className="w-3.5 h-3.5" />
                    Finalize
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1 bg-amber-50 border border-amber-300 rounded-lg p-1">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmFinalize(false);
                        handlePersistReport('completed');
                      }}
                      className="px-2.5 py-0.5 text-[11px] font-semibold text-white bg-amber-700 rounded hover:bg-amber-800 whitespace-nowrap"
                    >
                      Confirm Lock
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmFinalize(false)}
                      className="px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Header Row 2: Dedicated 21-Report Selector Menu + Company / Auth Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mr-1">
                Separate Reports:
              </span>

              {/* All 21 NFPA 25 Forms Dropdown Menu */}
              <div className="relative" ref={formsMenuRef}>
                <button
                  type="button"
                  onClick={() => setFormsMenuOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    formsMenuOpen
                      ? 'bg-[#0F243E] text-white border-[#0F243E]'
                      : 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Select Report Form (21)
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {formsMenuOpen && (
                  <div className="absolute left-0 mt-2 w-[min(92vw,780px)] bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-4 max-h-[75vh] overflow-y-auto">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-slate-200">
                      <div>
                        <div className="text-xs font-bold text-[#0F243E] uppercase tracking-wide">
                          21 Standalone NFPA 25 Reports
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Each report opens, saves, and prints independently with its own Report #
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setFormsMenuOpen(false);
                          setActiveTab('reports');
                        }}
                        className="px-2.5 py-1 text-[11px] font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100"
                      >
                        View All 21 Report Cards
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {REPORT_CATEGORIES.map((category) => (
                        <div key={category} className="space-y-1.5">
                          <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider px-2 pb-1 border-b border-slate-200">
                            {category}
                          </div>
                          <div className="space-y-1">
                            {Object.values(REPORT_METADATA)
                              .filter((m) => m.category === category)
                              .map((m) => {
                                const selected =
                                  currentReportType === m.id &&
                                  (activeTab === 'inspection' || activeTab === 'report');
                                return (
                                  <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => handleSwitchReportType(m.id)}
                                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 ${
                                      selected
                                        ? 'bg-[#0F243E] text-white font-semibold'
                                        : 'text-slate-700 hover:bg-slate-100'
                                    }`}
                                  >
                                    <span className="truncate">{m.shortTitle}</span>
                                    <span
                                      className={`text-[10px] font-mono shrink-0 flex items-center gap-1 ${
                                        selected ? 'text-blue-200' : 'text-slate-400'
                                      }`}
                                    >
                                      {m.formCode}
                                      {selected && <Check className="w-3 h-3" />}
                                    </span>
                                  </button>
                                );
                              })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg max-w-[220px]">
                <Building2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">{displayCompany}</span>
              </div>

              {authReady &&
                (user ? (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    title={`Signed in as ${user.email}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSignIn}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F243E] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    Sign In
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* Open Standalone Reports Tabs Strip (each report displays, saves, and prints independently) */}
        {(activeTab === 'inspection' || activeTab === 'report') && (
          <div className="bg-slate-100 border-t border-slate-200 px-4 lg:px-8 py-1.5">
            <div className="max-w-[1440px] mx-auto flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mr-1">
                Open Reports ({openReports.length}):
              </span>
              {openReports.map((docItem) => {
                const docMeta = getReportMeta(docItem.reportType);
                const isCurrent = docItem.id === activeReport.id;
                const isSavedInCloud = inspections.some((i) => i.id === docItem.id);
                return (
                  <div
                    key={docItem.id}
                    className={`inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-lg border text-xs transition-colors ${
                      isCurrent
                        ? 'bg-white border-blue-600 text-[#0F243E] shadow-sm font-semibold'
                        : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => upsertAndActivateReport(docItem, activeTab === 'report' ? 'report' : 'inspection')}
                      className="inline-flex items-center gap-1.5 max-w-[220px]"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          docItem.status === 'completed'
                            ? 'bg-emerald-600'
                            : isSavedInCloud
                            ? 'bg-blue-600'
                            : 'bg-amber-500'
                        }`}
                        title={
                          docItem.status === 'completed'
                            ? 'Finalized'
                            : isSavedInCloud
                            ? 'Saved in Cloud'
                            : 'Unsaved Draft'
                        }
                      />
                      <span className="truncate">{docMeta.shortTitle}</span>
                      <span className="font-mono text-[10px] text-slate-400 shrink-0">
                        #{docItem.id.slice(-4).toUpperCase()}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={savingReportId === docItem.id || docItem.status === 'completed'}
                      onClick={() => handlePersistSpecificReport(docItem, 'draft')}
                      title={`Save ${docMeta.shortTitle} separately`}
                      className="p-1 text-emerald-700 hover:bg-emerald-50 rounded disabled:opacity-40"
                    >
                      <Save className="w-3 h-3" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handlePrintInspection(docItem)}
                      title={`Print / Save PDF for ${docMeta.shortTitle} only`}
                      className="p-1 text-blue-700 hover:bg-blue-50 rounded"
                    >
                      <Printer className="w-3 h-3" />
                    </button>

                    {openReports.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleCloseOpenReport(docItem.id)}
                        title="Close tab"
                        className="p-0.5 text-slate-400 hover:text-red-600 rounded"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => setActiveTab('reports')}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap"
              >
                <Plus className="w-3 h-3" />
                Open Another Report
              </button>
            </div>
          </div>
        )}

        {/* Slim Report Summary Strip matching SuppressionLink */}
        {(activeTab === 'inspection' || activeTab === 'report') && (
          <div className="bg-slate-50 border-t border-slate-200 px-4 lg:px-8 py-1.5">
            <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono tabular-nums">
              <div className="flex flex-wrap items-center gap-3 text-slate-600">
                <span>
                  REPORT #: <strong className="text-slate-900">{activeReport.id.toUpperCase()}</strong>
                </span>
                <span className="text-slate-300">|</span>
                <span>
                  FORM: <strong className="text-slate-900">{activeMeta.shortTitle.toUpperCase()}</strong>
                </span>
                <span className="text-slate-300">|</span>
                <span>
                  HEALTH:{' '}
                  <strong
                    className={
                      activeHealth.healthLabel === 'GOOD'
                        ? 'text-emerald-700'
                        : activeHealth.healthLabel === 'DEFICIENT'
                        ? 'text-amber-700'
                        : 'text-red-600'
                    }
                  >
                    {activeHealth.healthLabel}
                  </strong>
                </span>
                {user && (
                  <>
                    <span className="text-slate-300">|</span>
                    <span className="text-emerald-700 font-semibold">
                      CLOUD SYNC ACTIVE
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-3 text-slate-600">
                <span>
                  RESULT:{' '}
                  <strong
                    className={
                      activeHealth.resultLabel === 'PASS'
                        ? 'text-emerald-700'
                        : 'text-red-600'
                    }
                  >
                    {activeHealth.resultLabel}
                  </strong>
                </span>
                <span className="text-slate-300">|</span>
                <span>
                  SCORE: <strong className="text-slate-900">{activeHealth.score} / 100</strong>
                </span>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 lg:px-8 py-6">
        {activeTab === 'reports' && (
          <ReportsLibraryView
            openReports={openReports}
            savedReports={inspections}
            activeReportId={activeReport.id}
            savingReportId={savingReportId}
            onOpenReportType={handleSwitchReportType}
            onNewReportOfType={(rType) => handleNewInspection(rType)}
            onSelectReport={(rep) => handleOpenInspection(rep)}
            onSaveSpecificReport={(rep) => handlePersistSpecificReport(rep, 'draft')}
            onPrintReportType={handlePrintReportType}
            onPrintSpecificReport={handlePrintInspection}
          />
        )}

        {activeTab === 'inspection' && (
          <InspectionFormView
            report={activeReport}
            properties={properties}
            severities={activeSeverities}
            companyLogoText={profile?.companyLogoText || ''}
            companyLogoData={effectiveCompanyLogoData}
            saving={saving}
            onChange={setActiveReport}
            onSeverityChange={(itemId, sev) =>
              setSeveritiesByReportId((prev) => ({
                ...prev,
                [activeReport.id]: {
                  ...(prev[activeReport.id] || {}),
                  [itemId]: sev,
                },
              }))
            }
            onUpdateCompanyLogo={handleUpdateCompanyLogo}
            onSaveReport={() => handlePersistReport('draft')}
            onDuplicateReport={handleDuplicateReport}
            onOpenReportPreview={() => setActiveTab('report')}
            onOpenReportsLibrary={() => setActiveTab('reports')}
          />
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            inspections={inspections}
            properties={properties}
            deficiencies={deficiencies}
            loading={loadingData}
            isSignedIn={Boolean(user)}
            onNewInspection={handleNewInspection}
            onOpenInspection={handleOpenInspection}
            onPrintInspection={handlePrintInspection}
            onDeleteInspection={handleDeleteInspection}
            onGoToDeficiencies={() => setActiveTab('deficiencies')}
            onGoToProperties={() => setActiveTab('properties')}
            onOpenReportsLibrary={() => setActiveTab('reports')}
          />
        )}

        {activeTab === 'report' && (
          <PrintableReportView
            report={activeReport}
            companyLogoText={profile?.companyLogoText || ''}
            companyLogoData={effectiveCompanyLogoData}
            onUpdateCompanyLogo={handleUpdateCompanyLogo}
            onBackToEditor={() => setActiveTab('inspection')}
            onOpenReportsLibrary={() => setActiveTab('reports')}
          />
        )}

        {activeTab === 'properties' && (
          <PropertiesView
            properties={properties}
            isSignedIn={Boolean(user)}
            onSaveProperty={handleSaveProperty}
            onDeleteProperty={handleDeleteProperty}
            onStartInspectionForProperty={handleStartForProperty}
          />
        )}

        {activeTab === 'deficiencies' && (
          <DeficienciesView
            deficiencies={deficiencies}
            isSignedIn={Boolean(user)}
            onResolveDeficiency={handleResolveDeficiency}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            profile={profile}
            isSignedIn={Boolean(user)}
            userEmail={user?.email}
            companyLogoData={effectiveCompanyLogoData}
            onSaveProfile={handleSaveProfile}
            onUpdateCompanyLogo={handleUpdateCompanyLogo}
          />
        )}
      </main>

      {/* Transient Feedback Toast */}
      {toast && (
        <div
          className={`no-print fixed bottom-5 right-5 z-50 px-4 py-3 text-xs font-semibold rounded-xl shadow-xl border max-w-md ${
            toast.isError
              ? 'bg-red-700 text-white border-red-800'
              : 'bg-[#0F243E] text-white border-slate-700'
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <WorkspaceApp />
    </ErrorBoundary>
  );
}
