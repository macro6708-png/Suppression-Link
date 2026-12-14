import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { ALL_COMBINED_ITM_ITEMS, getItemsForReportType } from '../data/nfpa25Catalog';
import { getReportMeta, normalizeReportType } from '../data/reportRegistry';
import {
  DeficiencyRecord,
  DeficiencySeverity,
  InspectionReport,
  ItemAnswer,
  PropertyRecord,
  ReportType,
  UserProfile,
} from '../types/itm';
import { db, handleFirestoreError, OperationType } from './firebase';

export function isItemDeficient(itemId: string, answer?: ItemAnswer): boolean {
  if (!answer) return false;
  const item = ALL_COMBINED_ITM_ITEMS.find((it) => it.id === itemId);
  if (item?.isMainDrainDiffCheck) {
    return answer === 'yes';
  }
  return answer === 'no';
}

export function computeSummaryCounts(
  answers: Record<string, ItemAnswer>,
  reportType: ReportType = 'wet'
) {
  let yesCount = 0;
  let noCount = 0;
  let naCount = 0;
  for (const val of Object.values(answers)) {
    if (val === 'yes') yesCount += 1;
    else if (val === 'no') noCount += 1;
    else if (val === 'na') naCount += 1;
  }
  return {
    yesCount,
    noCount,
    naCount,
    totalItems: getItemsForReportType(reportType).length,
  };
}

export async function loadUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return snap.data() as UserProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveUserProfile(
  uid: string,
  profile: Omit<UserProfile, 'uid' | 'updatedAt'>,
  isExisting: boolean
): Promise<void> {
  const path = `users/${uid}`;
  const payload = {
    uid,
    inspectorName: profile.inspectorName.slice(0, 120),
    contractorName: profile.contractorName.slice(0, 160),
    contractorAddress: profile.contractorAddress.slice(0, 240),
    licenseNo: profile.licenseNo.slice(0, 80),
    companyLogoText: profile.companyLogoText.slice(0, 40),
    companyLogoData: (profile.companyLogoData || '').slice(0, 120000),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isExisting) {
      await updateDoc(doc(db, 'users', uid), {
        inspectorName: payload.inspectorName,
        contractorName: payload.contractorName,
        contractorAddress: payload.contractorAddress,
        licenseNo: payload.licenseNo,
        companyLogoText: payload.companyLogoText,
        companyLogoData: payload.companyLogoData,
        updatedAt: payload.updatedAt,
      });
    } else {
      await setDoc(doc(db, 'users', uid), payload);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      isExisting ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function loadProperties(uid: string): Promise<PropertyRecord[]> {
  const path = 'properties';
  try {
    const q = query(
      collection(db, path),
      where('ownerId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as PropertyRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveProperty(
  uid: string,
  prop: Omit<PropertyRecord, 'ownerId' | 'createdAt' | 'updatedAt'>,
  isExisting: boolean
): Promise<void> {
  const path = `properties/${prop.id}`;
  const cleanStatic = Math.min(500, Math.max(0, Number(prop.baselineStaticPsi) || 0));
  const cleanResidual = Math.min(500, Math.max(0, Number(prop.baselineResidualPsi) || 0));

  try {
    if (isExisting) {
      await updateDoc(doc(db, 'properties', prop.id), {
        name: prop.name.trim().slice(0, 160),
        address: prop.address.trim().slice(0, 240),
        phone: prop.phone.trim().slice(0, 40),
        contractNo: prop.contractNo.trim().slice(0, 64),
        riserLabel: prop.riserLabel.trim().slice(0, 100),
        baselineStaticPsi: cleanStatic,
        baselineResidualPsi: cleanResidual,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'properties', prop.id), {
        id: prop.id,
        ownerId: uid,
        name: prop.name.trim().slice(0, 160),
        address: prop.address.trim().slice(0, 240),
        phone: prop.phone.trim().slice(0, 40),
        contractNo: prop.contractNo.trim().slice(0, 64),
        riserLabel: prop.riserLabel.trim().slice(0, 100),
        baselineStaticPsi: cleanStatic,
        baselineResidualPsi: cleanResidual,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      isExisting ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function removeProperty(id: string): Promise<void> {
  const path = `properties/${id}`;
  try {
    await deleteDoc(doc(db, 'properties', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function loadInspections(uid: string): Promise<InspectionReport[]> {
  const path = 'inspections';
  try {
    const q = query(
      collection(db, path),
      where('ownerId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as InspectionReport;
      return {
        ...data,
        reportType: normalizeReportType(data.reportType),
        customData: data.customData || { fields: {}, tables: {} },
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function loadDeficiencies(uid: string): Promise<DeficiencyRecord[]> {
  const path = 'deficiencies';
  try {
    const q = query(
      collection(db, path),
      where('ownerId', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as DeficiencyRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveInspectionWithDeficiencies(
  uid: string,
  report: InspectionReport,
  existingInspection: boolean,
  existingDeficiencies: DeficiencyRecord[],
  severities: Record<string, DeficiencySeverity>
): Promise<void> {
  const path = `inspections/${report.id}`;
  const reportType = normalizeReportType(report.reportType);
  const reportMeta = getReportMeta(reportType);
  const counts = computeSummaryCounts(report.answers, reportType);
  const safeYes = Math.min(300, Math.max(0, counts.yesCount));
  const safeNo = Math.min(300, Math.max(0, counts.noCount));
  const safeNa = Math.min(300, Math.max(0, counts.naCount));
  const safeTotal = Math.min(300, Math.max(0, counts.totalItems));

  // Sanitize maps to fit strict size boundaries
  const cleanAnswers: Record<string, ItemAnswer> = {};
  for (const [k, v] of Object.entries(report.answers).slice(0, 250)) {
    if (v === 'yes' || v === 'no' || v === 'na') {
      cleanAnswers[k.slice(0, 80)] = v;
    }
  }

  const cleanReadings: Record<string, string> = {};
  for (const [k, v] of Object.entries(report.readings).slice(0, 120)) {
    if (typeof v === 'string' && v.trim() !== '') {
      cleanReadings[k.slice(0, 80)] = v.trim().slice(0, 40);
    }
  }

  const cleanNotes: Record<string, string> = {};
  for (const [k, v] of Object.entries(report.deficiencyNotes).slice(0, 250)) {
    if (typeof v === 'string' && v.trim() !== '') {
      cleanNotes[k.slice(0, 80)] = v.trim().slice(0, 500);
    }
  }

  const cleanCustomFields: Record<string, string> = {};
  for (const [k, v] of Object.entries(report.customData?.fields || {}).slice(0, 160)) {
    if (typeof v === 'string' && v.trim() !== '') {
      cleanCustomFields[k.slice(0, 80)] = v.trim().slice(0, 1000);
    }
  }

  const cleanCustomTables: Record<string, Record<string, string>[]> = {};
  for (const [tKey, rows] of Object.entries(report.customData?.tables || {}).slice(0, 8)) {
    if (Array.isArray(rows)) {
      cleanCustomTables[tKey.slice(0, 60)] = rows.slice(0, 32).map((row) => {
        const cleanRow: Record<string, string> = {};
        if (row && typeof row === 'object') {
          for (const [cKey, cVal] of Object.entries(row).slice(0, 24)) {
            if (typeof cVal === 'string' && cVal !== '') {
              cleanRow[cKey.slice(0, 40)] = cVal.slice(0, 200);
            }
          }
        }
        return cleanRow;
      });
    }
  }
  const cleanCustomData = {
    fields: cleanCustomFields,
    tables: cleanCustomTables,
  };

  const sanitizedPropertyName =
    report.propertyName.trim().slice(0, 160) || 'Untitled Property';
  const sanitizedSignature = report.signatureData.slice(0, 50000);

  const rawLog = report.sixMonthLog;
  const cleanSixMonthLog = {
    period: (rawLog?.period || '').trim().slice(0, 80),
    year: (rawLog?.year || '').trim().slice(0, 16),
    system: (rawLog?.system || '').trim().slice(0, 120),
    location: (rawLog?.location || '').trim().slice(0, 160),
    notes: (rawLog?.notes || '').slice(0, 2000),
    rows: (rawLog?.rows || []).slice(0, 32).map((r) => ({
      date: (r.date || '').slice(0, 24),
      inspector: (r.inspector || '').slice(0, 60),
      valvesSealed: (r.valvesSealed || '').slice(0, 24),
      gauges: (r.gauges || '').slice(0, 24),
      alarmValveOk: (r.alarmValveOk || '').slice(0, 24),
      dryAirStatic: (r.dryAirStatic || '').slice(0, 24),
      dryWaterStatic: (r.dryWaterStatic || '').slice(0, 24),
      preactionAirStatic: (r.preactionAirStatic || '').slice(0, 24),
      preactionWaterStatic: (r.preactionWaterStatic || '').slice(0, 24),
      delugeWaterPressure: (r.delugeWaterPressure || '').slice(0, 24),
      noteRef: (r.noteRef || '').slice(0, 24),
    })),
  };

  try {
    const inspectionRef = doc(db, 'inspections', report.id);
    const existingSnap = await getDoc(inspectionRef);
    const docExists = existingSnap.exists() ? true : existingInspection && false;
    if (docExists && existingSnap.data()?.status === 'completed') {
      throw new Error('This report is already finalized and locked.');
    }

    let safePropertyId = report.propertyId.trim().slice(0, 128);
    if (safePropertyId) {
      try {
        const propSnap = await getDoc(doc(db, 'properties', safePropertyId));
        if (!propSnap.exists() || propSnap.data()?.ownerId !== uid) {
          safePropertyId = '';
        }
      } catch {
        safePropertyId = '';
      }
    }

    const batch = writeBatch(db);

    if (docExists) {
      const updatePayload: Record<string, unknown> = {
        reportType,
        propertyId: safePropertyId,
        propertyName: sanitizedPropertyName,
        propertyAddress: report.propertyAddress.trim().slice(0, 240),
        propertyPhone: report.propertyPhone.trim().slice(0, 40),
        inspectorName: report.inspectorName.trim().slice(0, 120),
        contractNo: report.contractNo.trim().slice(0, 64),
        inspectionDate: report.inspectionDate.slice(0, 32),
        frequencies: report.frequencies.slice(0, 8),
        answers: cleanAnswers,
        readings: cleanReadings,
        deficiencyNotes: cleanNotes,
        comments: report.comments.slice(0, 4000),
        sixMonthLog: cleanSixMonthLog,
        customData: cleanCustomData,
        signatureData: sanitizedSignature,
        signatureDate: report.signatureDate.slice(0, 32),
        contractorName: report.contractorName.trim().slice(0, 160),
        contractorAddress: report.contractorAddress.trim().slice(0, 240),
        licenseNo: report.licenseNo.trim().slice(0, 80),
        yesCount: safeYes,
        noCount: safeNo,
        naCount: safeNa,
        totalItems: safeTotal,
        updatedAt: serverTimestamp(),
      };
      if (report.status === 'completed') {
        updatePayload.status = 'completed';
      }
      batch.update(inspectionRef, updatePayload);
    } else {
      batch.set(inspectionRef, {
        id: report.id,
        ownerId: uid,
        reportType,
        propertyId: safePropertyId,
        propertyName: sanitizedPropertyName,
        propertyAddress: report.propertyAddress.trim().slice(0, 240),
        propertyPhone: report.propertyPhone.trim().slice(0, 40),
        inspectorName: report.inspectorName.trim().slice(0, 120),
        contractNo: report.contractNo.trim().slice(0, 64),
        inspectionDate: report.inspectionDate.slice(0, 32),
        frequencies: report.frequencies.slice(0, 8),
        answers: cleanAnswers,
        readings: cleanReadings,
        deficiencyNotes: cleanNotes,
        comments: report.comments.slice(0, 4000),
        sixMonthLog: cleanSixMonthLog,
        customData: cleanCustomData,
        signatureData: sanitizedSignature,
        signatureDate: report.signatureDate.slice(0, 32),
        contractorName: report.contractorName.trim().slice(0, 160),
        contractorAddress: report.contractorAddress.trim().slice(0, 240),
        licenseNo: report.licenseNo.trim().slice(0, 80),
        status: report.status,
        yesCount: safeYes,
        noCount: safeNo,
        naCount: safeNa,
        totalItems: safeTotal,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    // Sync deficiency records for this inspection
    const existingByItemId = new Map<string, DeficiencyRecord>();
    for (const def of existingDeficiencies) {
      if (def.inspectionId === report.id) {
        existingByItemId.set(def.itemId, def);
      }
    }

    const catalogItems = getItemsForReportType(reportType);
    for (const item of catalogItems) {
      const answer = cleanAnswers[item.id];
      const deficient = isItemDeficient(item.id, answer);
      const existingDef = existingByItemId.get(item.id);
      const defId = existingDef?.id || `def_${report.id}_${item.id}`.slice(0, 128);
      const defRef = doc(db, 'deficiencies', defId);

      if (deficient) {
        const noteText = (cleanNotes[item.id] || `Flagged during NFPA 25 ${reportMeta.shortTitle} inspection.`).slice(0, 1000);
        const sev: DeficiencySeverity =
          severities[item.id] ||
          existingDef?.severity ||
          (item.isMainDrainDiffCheck ? 'critical' : 'non-critical');

        if (!existingDef) {
          batch.set(defRef, {
            id: defId,
            ownerId: uid,
            inspectionId: report.id,
            propertyName: sanitizedPropertyName,
            itemId: item.id.slice(0, 80),
            sectionTitle: item.sectionTitle.slice(0, 160),
            itemLabel: item.label.slice(0, 300),
            severity: sev,
            notes: noteText,
            status: 'open',
            resolutionNotes: '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else if (existingDef.status === 'open') {
          batch.update(defRef, {
            severity: sev,
            notes: noteText,
            updatedAt: serverTimestamp(),
          });
        }
      } else if (existingDef && existingDef.status === 'open') {
        batch.delete(defRef);
      }
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(
      error,
      existingInspection ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function deleteInspectionRecord(
  inspectionId: string,
  relatedDeficiencies: DeficiencyRecord[]
): Promise<void> {
  const path = `inspections/${inspectionId}`;
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'inspections', inspectionId));
    for (const def of relatedDeficiencies) {
      if (def.inspectionId === inspectionId) {
        batch.delete(doc(db, 'deficiencies', def.id));
      }
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function resolveDeficiencyRecord(
  deficiencyId: string,
  resolutionNotes: string
): Promise<void> {
  const path = `deficiencies/${deficiencyId}`;
  try {
    await updateDoc(doc(db, 'deficiencies', deficiencyId), {
      status: 'resolved',
      resolutionNotes: resolutionNotes.trim().slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
