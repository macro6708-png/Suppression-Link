import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Check,
  CheckCheck,
  Copy,
  FileText,
  ImagePlus,
  Layers,
  Lock,
  Printer,
  Save,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import {
  getSectionsForReportType,
  INSPECTION_FREQUENCIES,
} from '../data/nfpa25Catalog';
import { getReportMeta, normalizeReportType } from '../data/reportRegistry';
import { isItemDeficient } from '../lib/itmService';
import { processCompanyLogoFile } from '../lib/logoUpload';
import {
  CustomFormData,
  DeficiencySeverity,
  InspectionFrequency,
  InspectionReport,
  ItemAnswer,
  ItmSection,
  PropertyRecord,
} from '../types/itm';
import { FirePumpPerformanceForm } from './forms/FirePumpPerformanceForm';
import { GeneralSystemInfoCard } from './forms/GeneralSystemInfoCard';
import { HazardEvaluationForm } from './forms/HazardEvaluationForm';
import { HydrantFlowTestForm } from './forms/HydrantFlowTestForm';
import { MaterialTestCertForm } from './forms/MaterialTestCertForm';
import { PumpTroublesMatrixForm } from './forms/PumpTroublesMatrixForm';
import { VariantLogCards } from './forms/VariantLogCards';
import { SignaturePad } from './SignaturePad';
import { SixMonthLogCard } from './SixMonthLogCard';

interface InspectionFormViewProps {
  report: InspectionReport;
  properties: PropertyRecord[];
  severities: Record<string, DeficiencySeverity>;
  companyLogoText: string;
  companyLogoData?: string;
  saving?: boolean;
  onChange: (next: InspectionReport) => void;
  onSeverityChange: (itemId: string, severity: DeficiencySeverity) => void;
  onUpdateCompanyLogo?: (logoData: string) => Promise<void>;
  onSaveReport: () => void;
  onDuplicateReport: () => void;
  onOpenReportPreview: () => void;
  onOpenReportsLibrary: () => void;
}

const FrequencyIcon: React.FC<{ freq: InspectionFrequency }> = ({ freq }) => {
  const cls = 'w-9 h-9 text-slate-700 mx-auto shrink-0';
  switch (freq) {
    case 'Daily':
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="8" y="8" width="24" height="24" rx="2" />
          <path d="M14 20 H26 M20 14 V26" />
          <circle cx="20" cy="20" r="8" strokeDasharray="2 2" />
        </svg>
      );
    case 'Weekly':
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M7 22 H15 V15 H25 V22 H33" />
          <circle cx="20" cy="15" r="3.5" />
          <path d="M12 29 H28 M15 22 V29 M25 22 V29" />
        </svg>
      );
    case 'Monthly':
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="20" cy="18" r="10" />
          <path d="M20 18 L25 13 M20 28 V34 M15 34 H25" />
        </svg>
      );
    case 'Quarterly':
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M13 8 V32 M27 8 V32" />
          <rect x="10" y="15" width="20" height="8" rx="1" />
          <circle cx="20" cy="19" r="2" />
        </svg>
      );
    case 'Semiannual':
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="20" cy="20" r="10" />
          <path d="M20 10 A10 10 0 0 1 20 30 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M20 10 V30" />
        </svg>
      );
    case 'Annually':
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M20 7 V14 M13 17 H27 M15 17 L11 26 M25 17 L29 26 M20 17 V28" />
          <path d="M9 32 Q20 27 31 32" />
        </svg>
      );
    case 'Five Years':
    case 'Other':
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="9" y="10" width="22" height="20" rx="2" />
          <path d="M14 17 H26 M14 23 H22" />
          <circle cx="27" cy="24" r="4" fill="#fff" />
          <path d="M27 22 V24 H29" />
        </svg>
      );
  }
};

export const InspectionFormView: React.FC<InspectionFormViewProps> = ({
  report,
  properties,
  severities,
  companyLogoText,
  companyLogoData,
  saving = false,
  onChange,
  onSeverityChange,
  onUpdateCompanyLogo,
  onSaveReport,
  onDuplicateReport,
  onOpenReportPreview,
  onOpenReportsLibrary,
}) => {
  const [filterBySelectedFreq, setFilterBySelectedFreq] = useState(false);
  const companyLogoInputRef = useRef<HTMLInputElement | null>(null);
  const [logoUploadError, setLogoUploadError] = useState<string | null>(null);

  const handleCompanyLogoPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !onUpdateCompanyLogo) return;
    setLogoUploadError(null);
    try {
      const processed = await processCompanyLogoFile(file);
      await onUpdateCompanyLogo(processed);
    } catch (err) {
      setLogoUploadError(err instanceof Error ? err.message : 'Unable to upload logo.');
    }
  };

  const isLocked = report.status === 'completed';
  const reportType = normalizeReportType(report.reportType);
  const meta = getReportMeta(reportType);
  const freqOptions = meta.frequencyOptions || INSPECTION_FREQUENCIES;

  const updateCustomData = (next: CustomFormData) => {
    if (isLocked) return;
    onChange({ ...report, customData: next });
  };

  const allSections = useMemo(
    () => getSectionsForReportType(reportType),
    [reportType]
  );

  const selectedProperty = useMemo(
    () => properties.find((p) => p.id === report.propertyId) || null,
    [properties, report.propertyId]
  );

  const visibleSections: ItmSection[] = useMemo(() => {
    if (!filterBySelectedFreq || report.frequencies.length === 0) {
      return allSections;
    }
    return allSections.filter((sec) =>
      sec.applicableFrequencies.some((f) => report.frequencies.includes(f))
    );
  }, [allSections, filterBySelectedFreq, report.frequencies]);

  const toRoman = (num: number): string => {
    const numerals: [number, string][] = [
      [50, 'L'],
      [40, 'XL'],
      [10, 'X'],
      [9, 'IX'],
      [5, 'V'],
      [4, 'IV'],
      [1, 'I'],
    ];
    let n = Math.max(1, num);
    let out = '';
    for (const [val, sym] of numerals) {
      while (n >= val) {
        out += sym;
        n -= val;
      }
    }
    return out;
  };

  // Balance subsection cards evenly across left & right columns like SuppressionLink (I, II, III, IV...)
  const balancedColumns = useMemo(() => {
    interface ChecklistCardEntry {
      key: string;
      roman: string;
      title: string;
      scopeLabel: string;
      section: ItmSection;
      subsection: ItmSection['subsections'][number];
    }

    const cards: ChecklistCardEntry[] = [];
    let cardIdx = 0;

    for (const section of visibleSections) {
      const scopeShort = section.title.replace(/^Inspections:\s*/i, '').replace(/^Test:\s*/i, '');
      for (const sub of section.subsections) {
        cardIdx += 1;
        cards.push({
          key: `${section.id}_${sub.id}`,
          roman: toRoman(cardIdx),
          title: sub.title || section.title,
          scopeLabel: sub.title ? section.title : scopeShort,
          section,
          subsection: sub,
        });
      }
    }

    const left: ChecklistCardEntry[] = [];
    const right: ChecklistCardEntry[] = [];
    let leftWeight = 0;
    let rightWeight = 0;

    cards.forEach((card) => {
      const weight = card.subsection.items.length + 2;
      if (leftWeight <= rightWeight) {
        left.push(card);
        leftWeight += weight;
      } else {
        right.push(card);
        rightWeight += weight;
      }
    });

    return { left, right };
  }, [visibleSections]);

  const healthSummary = useMemo(() => {
    let total = 0;
    let answered = 0;
    let deficient = 0;
    let criticalOrImpairment = 0;

    for (const sec of visibleSections) {
      for (const sub of sec.subsections) {
        for (const item of sub.items) {
          total += 1;
          const ans = report.answers[item.id];
          if (ans) {
            answered += 1;
            if (isItemDeficient(item.id, ans)) {
              deficient += 1;
              const sev =
                severities[item.id] ||
                (item.isMainDrainDiffCheck ? 'critical' : 'non-critical');
              if (sev === 'critical' || sev === 'impairment') {
                criticalOrImpairment += 1;
              }
            }
          }
        }
      }
    }

    const level: 'good' | 'deficient' | 'critical' =
      criticalOrImpairment > 0
        ? 'critical'
        : deficient > 0
        ? 'deficient'
        : 'good';

    const scorePercent =
      answered === 0
        ? 100
        : Math.max(0, Math.round(((answered - deficient) / answered) * 100));

    return { total, answered, deficient, criticalOrImpairment, level, scorePercent };
  }, [visibleSections, report.answers, severities]);

  const toggleFrequency = (freq: InspectionFrequency) => {
    if (isLocked) return;
    const exists = report.frequencies.includes(freq);
    const nextFreqs = exists
      ? report.frequencies.filter((f) => f !== freq)
      : [...report.frequencies, freq];
    onChange({ ...report, frequencies: nextFreqs });
  };

  const parseAddressParts = (fullAddr: string) => {
    const raw = (fullAddr || '').trim();
    if (!raw) return { street: '', city: '', state: '', zip: '' };
    const parts = raw.split(',').map((p) => p.trim()).filter(Boolean);
    if (parts.length >= 3) {
      const last = parts[parts.length - 1];
      const stateZipMatch = last.match(/^([A-Za-z]{2})\s+(\d{5}(?:-\d{4})?)$/);
      if (stateZipMatch) {
        return {
          street: parts.slice(0, -2).join(', '),
          city: parts[parts.length - 2],
          state: stateZipMatch[1].toUpperCase(),
          zip: stateZipMatch[2],
        };
      }
    }
    return { street: raw, city: '', state: '', zip: '' };
  };

  const fields = report.customData?.fields || {};
  const parsedFallbackAddr = parseAddressParts(report.propertyAddress);
  const customerStreet =
    fields.sl_street !== undefined ? fields.sl_street : parsedFallbackAddr.street;
  const customerCity =
    fields.sl_city !== undefined ? fields.sl_city : parsedFallbackAddr.city;
  const customerState =
    fields.sl_state !== undefined ? fields.sl_state : parsedFallbackAddr.state;
  const customerZip =
    fields.sl_zip !== undefined ? fields.sl_zip : parsedFallbackAddr.zip;
  const customerContact = fields.sl_contact || '';
  const customerEmail = fields.sl_email || '';

  const updateCustomerAddressField = (
    key: 'sl_street' | 'sl_city' | 'sl_state' | 'sl_zip',
    val: string
  ) => {
    if (isLocked) return;
    const nextStreet = key === 'sl_street' ? val : customerStreet;
    const nextCity = key === 'sl_city' ? val : customerCity;
    const nextState = key === 'sl_state' ? val : customerState;
    const nextZip = key === 'sl_zip' ? val : customerZip;
    const stateZip = [nextState.trim(), nextZip.trim()].filter(Boolean).join(' ');
    const composedAddress = [nextStreet.trim(), nextCity.trim(), stateZip]
      .filter(Boolean)
      .join(', ');

    onChange({
      ...report,
      propertyAddress: composedAddress,
      customData: {
        tables: report.customData?.tables || {},
        fields: {
          ...fields,
          sl_street: nextStreet,
          sl_city: nextCity,
          sl_state: nextState,
          sl_zip: nextZip,
        },
      },
    });
  };

  const updateCustomerExtraField = (key: 'sl_contact' | 'sl_email', val: string) => {
    if (isLocked) return;
    onChange({
      ...report,
      customData: {
        tables: report.customData?.tables || {},
        fields: {
          ...fields,
          [key]: val,
        },
      },
    });
  };

  const handleSelectProperty = (propertyId: string) => {
    if (isLocked) return;
    const prop = properties.find((p) => p.id === propertyId);
    if (!prop) {
      onChange({ ...report, propertyId: '' });
      return;
    }
    const parsed = parseAddressParts(prop.address);
    onChange({
      ...report,
      propertyId: prop.id,
      propertyName: prop.name,
      propertyAddress: prop.address,
      propertyPhone: prop.phone,
      contractNo: prop.contractNo || report.contractNo,
      customData: {
        tables: report.customData?.tables || {},
        fields: {
          ...fields,
          sl_street: parsed.street,
          sl_city: parsed.city,
          sl_state: parsed.state,
          sl_zip: parsed.zip,
        },
      },
    });
  };

  const setAnswer = (itemId: string, value: ItemAnswer) => {
    if (isLocked) return;
    onChange({
      ...report,
      answers: {
        ...report.answers,
        [itemId]: value,
      },
    });
  };

  const setReading = (key: string, value: string) => {
    if (isLocked) return;
    onChange({
      ...report,
      readings: {
        ...report.readings,
        [key]: value,
      },
    });
  };

  const setDeficiencyNote = (itemId: string, value: string) => {
    if (isLocked) return;
    onChange({
      ...report,
      deficiencyNotes: {
        ...report.deficiencyNotes,
        [itemId]: value,
      },
    });
  };

  const markSubsection = (
    sub: ItmSection['subsections'][number],
    mode: 'all_yes' | 'unanswered_na'
  ) => {
    if (isLocked) return;
    const nextAnswers = { ...report.answers };
    for (const item of sub.items) {
      if (mode === 'all_yes') {
        nextAnswers[item.id] = item.isMainDrainDiffCheck ? 'no' : 'yes';
      } else if (!nextAnswers[item.id]) {
        nextAnswers[item.id] = 'na';
      }
    }
    onChange({ ...report, answers: nextAnswers });
  };

  const appendDeficienciesToComments = () => {
    if (isLocked) return;
    const lines: string[] = [];
    for (const sec of allSections) {
      for (const sub of sec.subsections) {
        for (const item of sub.items) {
          if (isItemDeficient(item.id, report.answers[item.id])) {
            const note = report.deficiencyNotes[item.id];
            lines.push(`- [${sec.title}] ${item.label}${note ? `: ${note}` : ''}`);
          }
        }
      }
    }
    if (lines.length === 0) return;
    const summaryBlock = `Deficiency Summary:\n${lines.join('\n')}`;
    const existing = report.comments.trim();
    onChange({
      ...report,
      comments: existing ? `${existing}\n\n${summaryBlock}` : summaryBlock,
    });
  };

  const computeMainDrainDrift = (staticKey?: string, residualKey?: string) => {
    if (!selectedProperty || !residualKey) return null;
    const baselineRes = selectedProperty.baselineResidualPsi;
    if (!baselineRes || baselineRes <= 0) return null;
    const currentRes = Number(report.readings[residualKey]);
    if (!Number.isFinite(currentRes) || currentRes <= 0) return null;
    const pctChange = ((baselineRes - currentRes) / baselineRes) * 100;
    const currentStatic = staticKey ? Number(report.readings[staticKey]) : null;
    return {
      baselineRes,
      currentRes,
      currentStatic,
      pctDrop: Math.round(pctChange * 10) / 10,
      exceeds10: Math.abs(pctChange) > 10,
    };
  };

  const renderChecklistCard = (
    key: string,
    roman: string,
    title: string,
    scopeLabel: string,
    sub: ItmSection['subsections'][number]
  ) => (
    <section
      key={key}
      id={`sec-${key}`}
      className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden"
    >
      {/* Dark Navy Card Header Matching SuppressionLink (Roman Numeral + Y / N / N/A) */}
      <div className="bg-[#0F243E] text-white px-4 min-h-11 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <h3 className="text-xs sm:text-sm font-bold tracking-wide uppercase truncate">
            {roman}. {title}
          </h3>
          {scopeLabel && scopeLabel !== title && (
            <span className="hidden sm:inline text-[10px] font-medium text-sky-200/90 whitespace-nowrap shrink-0">
              · {scopeLabel.replace(/^Inspections:\s*/i, '')}
            </span>
          )}
          {!isLocked && (
            <button
              type="button"
              onClick={() => markSubsection(sub, 'all_yes')}
              title="Mark all items in this card Pass"
              className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium bg-[#1b3557] hover:bg-blue-600 text-slate-200 hover:text-white rounded transition-colors whitespace-nowrap shrink-0"
            >
              <CheckCheck className="w-3 h-3" />
              All Pass
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 w-[108px] shrink-0 text-center text-xs font-bold">
          <span>Y</span>
          <span>N</span>
          <span>N/A</span>
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {sub.headerReadings && sub.headerReadings.length > 0 && (
          <div className="px-4 py-2 bg-slate-50/90 flex flex-wrap items-center gap-x-4 gap-y-2">
            {sub.headerReadings.map((reading) => (
              <div key={reading.key} className="flex items-center gap-1.5">
                <label className="text-[11px] font-semibold text-slate-700">
                  {reading.label}
                </label>
                <input
                  type="text"
                  disabled={isLocked}
                  maxLength={16}
                  value={report.readings[reading.key] || ''}
                  onChange={(e) => setReading(reading.key, e.target.value)}
                  placeholder="0"
                  className="w-16 px-2 py-1 text-xs font-mono tabular-nums border border-slate-300 rounded bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                />
                {reading.unitSuffix && (
                  <span className="text-[11px] text-slate-500">
                    {reading.unitSuffix}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {(() => {
          let rowCounter = 0;
          return sub.items.map((item) => {
            rowCounter += 1;
                const ans = report.answers[item.id];
                const deficient = isItemDeficient(item.id, ans);
                const drift = item.isMainDrainDiffCheck
                  ? computeMainDrainDrift(
                      item.mainDrainStaticKey,
                      item.mainDrainResidualKey
                    )
                  : null;

                return (
                  <div key={item.id} className="px-4 py-2.5 space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1 flex items-start gap-2.5 text-[13px] text-slate-800 leading-snug min-w-0">
                        <span className="font-mono text-xs text-slate-400 pt-0.5 w-5 shrink-0 tabular-nums">
                          {rowCounter}.
                        </span>
                        <div className="flex-1 min-w-0">
                          {item.actionLabel && (
                            <span className="inline-block mr-2 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide rounded bg-slate-100 text-slate-700 border border-slate-200 align-middle">
                              {item.actionLabel}
                            </span>
                          )}
                          <span>{item.label}</span>
                          {item.readings &&
                            item.readings
                              .filter((r) => r.position === 'inline')
                              .map((reading) => (
                                <span
                                  key={reading.key}
                                  className="inline-flex items-center gap-1 ml-2 align-middle"
                                >
                                  <input
                                    type="text"
                                    disabled={isLocked}
                                    maxLength={16}
                                    value={report.readings[reading.key] || ''}
                                    onChange={(e) =>
                                      setReading(reading.key, e.target.value)
                                    }
                                    placeholder="—"
                                    aria-label={`${reading.label} (${reading.unit})`}
                                    className="w-16 px-2 py-0.5 text-xs font-mono tabular-nums border border-slate-300 rounded bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
                                  />
                                  <span className="text-xs text-slate-500">
                                    {reading.unit}
                                  </span>
                                </span>
                              ))}
                        </div>
                      </div>

                      {/* Exact Aligned Y / N / N/A Square Checkboxes */}
                      <div
                        className="grid grid-cols-3 w-[108px] shrink-0 justify-items-center items-center"
                        role="group"
                        aria-label={item.label}
                      >
                        {(['yes', 'no', 'na'] as const).map((opt) => {
                          const selected = ans === opt;
                          const isWarn = item.isMainDrainDiffCheck
                            ? opt === 'yes'
                            : opt === 'no';

                          let boxStyle =
                            'border-slate-300 bg-white text-transparent hover:border-slate-400';
                          if (selected && isWarn) {
                            boxStyle = 'border-red-600 bg-red-600 text-white';
                          } else if (selected && opt === 'na') {
                            boxStyle = 'border-slate-600 bg-slate-600 text-white';
                          } else if (selected) {
                            boxStyle = 'border-blue-600 bg-blue-600 text-white';
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={isLocked}
                              onClick={() => setAnswer(item.id, opt)}
                              aria-label={`${item.label} - ${opt.toUpperCase()}`}
                              className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${boxStyle}`}
                            >
                              {selected && isWarn ? (
                                <X className="w-3.5 h-3.5 stroke-[3]" />
                              ) : selected && opt === 'na' ? (
                                <span className="text-[10px] font-bold leading-none">
                                  —
                                </span>
                              ) : selected ? (
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              ) : null}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Below-item readings (Quarterly Main Drain) */}
                    {item.readings &&
                      item.readings.some((r) => r.position === 'below') && (
                        <div className="pl-7 flex flex-wrap items-center gap-4">
                          {item.readings
                            .filter((r) => r.position === 'below')
                            .map((reading) => (
                              <div
                                key={reading.key}
                                className="flex items-center gap-1.5"
                              >
                                <label className="text-xs font-medium text-slate-600">
                                  {reading.label}
                                </label>
                                <input
                                  type="text"
                                  disabled={isLocked}
                                  maxLength={16}
                                  value={report.readings[reading.key] || ''}
                                  onChange={(e) =>
                                    setReading(reading.key, e.target.value)
                                  }
                                  placeholder="0"
                                  className="w-20 px-2 py-1 text-xs font-mono tabular-nums border border-slate-300 rounded bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600"
                                />
                              </div>
                            ))}
                        </div>
                      )}

                    {/* Main Drain 10% Differential Helper */}
                    {drift && (
                      <div
                        className={`ml-7 text-xs px-3 py-1.5 rounded-md border ${
                          drift.exceeds10
                            ? 'bg-red-50 border-red-200 text-red-800'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        }`}
                      >
                        {drift.exceeds10
                          ? `Warning: Residual drop ${drift.pctDrop}% (${drift.baselineRes} → ${drift.currentRes} psi) exceeds 10% NFPA 25 limit.`
                          : `Within 10% tolerance (${drift.pctDrop}% change vs. ${drift.baselineRes} psi baseline).`}
                      </div>
                    )}

                    {/* Inline Deficiency Documentation */}
                    {deficient && (
                      <div className="ml-7 p-2.5 bg-red-50/80 border border-red-200 rounded-lg space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-800 uppercase">
                            {severities[item.id] === 'impairment' ? (
                              <ShieldAlert className="w-3.5 h-3.5" />
                            ) : (
                              <AlertTriangle className="w-3.5 h-3.5" />
                            )}
                            Deficiency Note
                          </span>

                          <div className="inline-flex items-center gap-1 p-0.5 bg-white border border-red-200 rounded">
                            {(
                              [
                                ['non-critical', 'Non-Critical'],
                                ['critical', 'Critical'],
                                ['impairment', 'Impairment'],
                              ] as const
                            ).map(([val, label]) => {
                              const currentSev =
                                severities[item.id] ||
                                (item.isMainDrainDiffCheck
                                  ? 'critical'
                                  : 'non-critical');
                              return (
                                <button
                                  key={val}
                                  type="button"
                                  disabled={isLocked}
                                  onClick={() => onSeverityChange(item.id, val)}
                                  className={`px-2 py-0.5 text-[10px] font-semibold rounded transition-colors whitespace-nowrap ${
                                    currentSev === val
                                      ? 'bg-red-600 text-white'
                                      : 'text-slate-600 hover:text-slate-900'
                                  }`}
                                >
                                  {label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <input
                          type="text"
                          disabled={isLocked}
                          maxLength={500}
                          value={report.deficiencyNotes[item.id] || ''}
                          onChange={(e) =>
                            setDeficiencyNote(item.id, e.target.value)
                          }
                          placeholder="Describe riser/valve location and required corrective work..."
                          className="w-full px-2.5 py-1.5 text-xs border border-red-200 rounded bg-white text-slate-900 focus:outline-none focus:border-red-600"
                        />
                      </div>
                    )}
                  </div>
                );
              });
            })()}
      </div>
    </section>
  );

  return (
    <div className="space-y-6">
      {/* Standalone Report Header Strip */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm px-5 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-blue-700">
            <span>Standalone Report</span>
            <span className="text-slate-300">·</span>
            <span className="font-mono text-slate-700">
              {meta.formCode} ({meta.standardBadge})
            </span>
            <span className="text-slate-300">·</span>
            <span className="font-mono text-slate-900">
              Report # {report.id.toUpperCase()}
            </span>
          </div>
          <h1 className="text-base sm:text-lg font-bold text-[#0F243E] truncate mt-0.5">
            {meta.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenReportsLibrary}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
          >
            <Layers className="w-3.5 h-3.5" />
            All 21 Reports
          </button>
          <button
            type="button"
            disabled={saving || isLocked}
            onClick={onSaveReport}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            {saving ? 'Saving...' : 'Save This Report'}
          </button>
          <button
            type="button"
            onClick={onOpenReportPreview}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {isLocked && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-900">
            <Lock className="w-4 h-4 text-emerald-700 shrink-0" />
            This NFPA 25 report is finalized and locked for compliance audit integrity.
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenReportPreview}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-900 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100 transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Official PDF
            </button>
            <button
              type="button"
              onClick={onDuplicateReport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#0F243E] rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5" />
              Duplicate as New Draft
            </button>
          </div>
        </div>
      )}

      {/* Row 1: 2-Column Customer/Property Info & Inspection Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Left Card: CUSTOMER / PROPERTY INFORMATION (SuppressionLink Field Layout) */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="bg-[#0F243E] text-white px-5 h-12 flex items-center justify-between gap-3 shrink-0">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              CUSTOMER INFORMATION
            </h2>
            {!isLocked && (
              <select
                aria-label="Select saved client or property"
                value={report.propertyId}
                onChange={(e) => handleSelectProperty(e.target.value)}
                className="bg-[#1b3557] text-white text-xs font-medium px-3 h-8 rounded-md border border-slate-500/50 focus:outline-none focus:border-blue-400 max-w-[180px]"
              >
                <option value="">Saved Clients...</option>
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="p-5 space-y-3.5 flex-1 flex flex-col justify-between">
            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Business / Property Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  disabled={isLocked}
                  maxLength={160}
                  value={report.propertyName}
                  onChange={(e) =>
                    onChange({ ...report, propertyName: e.target.value })
                  }
                  placeholder="Enter business or property name"
                  className="w-full h-10 px-3.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Address <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  disabled={isLocked}
                  maxLength={160}
                  value={customerStreet}
                  onChange={(e) =>
                    updateCustomerAddressField('sl_street', e.target.value)
                  }
                  placeholder="Enter street address"
                  className="w-full h-10 px-3.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-5">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    City <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    disabled={isLocked}
                    maxLength={80}
                    value={customerCity}
                    onChange={(e) =>
                      updateCustomerAddressField('sl_city', e.target.value)
                    }
                    placeholder="Enter city"
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    State <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    disabled={isLocked}
                    maxLength={24}
                    value={customerState}
                    onChange={(e) =>
                      updateCustomerAddressField('sl_state', e.target.value)
                    }
                    placeholder="State"
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    ZIP <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    disabled={isLocked}
                    maxLength={16}
                    value={customerZip}
                    onChange={(e) =>
                      updateCustomerAddressField('sl_zip', e.target.value)
                    }
                    placeholder="Enter ZIP"
                    className="w-full h-10 px-3 text-sm font-mono border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    disabled={isLocked}
                    maxLength={40}
                    value={report.propertyPhone}
                    onChange={(e) =>
                      onChange({ ...report, propertyPhone: e.target.value })
                    }
                    placeholder="Enter phone"
                    className="w-full h-10 px-3.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact / Title
                  </label>
                  <input
                    type="text"
                    disabled={isLocked}
                    maxLength={120}
                    value={customerContact}
                    onChange={(e) =>
                      updateCustomerExtraField('sl_contact', e.target.value)
                    }
                    placeholder="Enter contact / title"
                    className="w-full h-10 px-3.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  disabled={isLocked}
                  maxLength={160}
                  value={customerEmail}
                  onChange={(e) =>
                    updateCustomerExtraField('sl_email', e.target.value)
                  }
                  placeholder="Enter email"
                  className="w-full h-10 px-3.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
                />
              </div>
            </div>

            {selectedProperty && selectedProperty.baselineResidualPsi > 0 ? (
              <div className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600 flex items-center justify-between gap-2">
                <span>
                  Linked Riser:{' '}
                  {selectedProperty.riserLabel || meta.shortTitle}
                </span>
                <span className="font-mono tabular-nums font-medium text-slate-800">
                  Baseline {selectedProperty.baselineStaticPsi} / {selectedProperty.baselineResidualPsi} psi
                </span>
              </div>
            ) : (
              <div className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-500">
                Select a saved client above to auto-fill address details and 10% main drain baselines.
              </div>
            )}
          </div>
        </div>

        {/* Right Card: INSPECTION INFORMATION */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="bg-[#0F243E] text-white px-5 h-12 flex items-center justify-between gap-3 shrink-0">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              INSPECTION INFORMATION
            </h2>
            <span className="text-[11px] font-medium text-slate-300 whitespace-nowrap truncate max-w-[260px]">
              {meta.formCode} · {meta.standardBadge}
            </span>
          </div>

          <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
              <div className="sm:col-span-7 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Technician / Inspector <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    disabled={isLocked}
                    maxLength={120}
                    value={report.inspectorName}
                    onChange={(e) =>
                      onChange({ ...report, inspectorName: e.target.value })
                    }
                    placeholder="Technician full name"
                    className="w-full h-10 px-3.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Certification / License # <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    disabled={isLocked}
                    maxLength={80}
                    value={report.licenseNo}
                    onChange={(e) =>
                      onChange({ ...report, licenseNo: e.target.value })
                    }
                    placeholder="NICET / State License #"
                    className="w-full h-10 px-3.5 text-sm font-mono border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contract No.
                  </label>
                  <input
                    type="text"
                    disabled={isLocked}
                    maxLength={64}
                    value={report.contractNo}
                    onChange={(e) =>
                      onChange({ ...report, contractNo: e.target.value })
                    }
                    placeholder="SL-2026-4418"
                    className="w-full h-10 px-3.5 text-sm font-mono border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 disabled:bg-slate-50"
                  />
                </div>
              </div>

              <div className="sm:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-3 flex flex-col justify-between gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                    Report <span className="text-red-600">*</span>
                  </label>
                  <div className="h-10 px-2.5 flex items-center text-xs font-mono font-semibold text-slate-900 bg-white border border-slate-200 rounded-md truncate">
                    {report.id.toUpperCase()}
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    disabled={isLocked}
                    value={report.inspectionDate}
                    onChange={(e) =>
                      onChange({ ...report, inspectionDate: e.target.value })
                    }
                    className="w-full h-10 px-2.5 text-xs font-mono border border-slate-200 rounded-md bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>
            </div>

            {/* Highlighted Fire Protection Company Name & Right-Side Logo Box */}
            <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-lg space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-blue-900 uppercase">
                  <Building2 className="w-3.5 h-3.5 text-blue-700" />
                  Fire Protection Company Name <span className="text-red-600">*</span>
                </label>
                <span className="text-[11px] font-medium text-blue-700">
                  Printed On Report Header
                </span>
              </div>
              <input
                type="text"
                disabled={isLocked}
                maxLength={160}
                value={report.contractorName}
                onChange={(e) =>
                  onChange({ ...report, contractorName: e.target.value })
                }
                placeholder="Enter fire protection contractor company name"
                className="w-full h-9 px-3 text-sm font-medium border border-blue-200 rounded-md bg-white text-slate-900 focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
              />

              {onUpdateCompanyLogo && (
                <div className="pt-2 border-t border-blue-200/80 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {companyLogoData ? (
                      <img
                        src={companyLogoData}
                        alt={companyLogoText || 'Company Header Logo'}
                        className="h-9 max-w-[120px] w-auto object-contain bg-white border border-blue-200 rounded px-1.5 py-0.5 shrink-0"
                      />
                    ) : (
                      <span className="text-[11px] text-blue-800">
                        Optional right-side report header logo
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <input
                      ref={companyLogoInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleCompanyLogoPick}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => companyLogoInputRef.current?.click()}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-blue-800 bg-white border border-blue-300 hover:bg-blue-50 rounded-md transition-colors whitespace-nowrap"
                    >
                      <ImagePlus className="w-3.5 h-3.5" />
                      {companyLogoData ? 'Change Company Logo' : 'Upload Company Logo'}
                    </button>
                    {companyLogoData && (
                      <button
                        type="button"
                        onClick={() => onUpdateCompanyLogo('')}
                        title="Remove company logo"
                        className="p-1 text-slate-500 hover:text-red-600 bg-white border border-blue-200 rounded-md"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  {logoUploadError && (
                    <div className="w-full text-[11px] font-medium text-red-600">
                      {logoUploadError}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Inspection Frequency Inline Checkboxes */}
            {meta.showFrequencySelector !== false && (
              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="text-xs font-semibold text-slate-700">
                  Inspection Frequency <span className="text-red-600">*</span>
                </span>
                {freqOptions.map((freq) => {
                  const checked = report.frequencies.includes(freq);
                  return (
                    <button
                      key={freq}
                      type="button"
                      disabled={isLocked}
                      onClick={() => toggleFrequency(freq)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-800 whitespace-nowrap"
                    >
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          checked
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-white border-slate-300'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      {freq}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Optional Cover Sheet for Water Mist & Foam-Water */}
      {meta.hasGeneralSheet && (
        <GeneralSystemInfoCard
          reportType={reportType}
          customData={report.customData}
          isLocked={isLocked}
          onChange={updateCustomData}
        />
      )}

      {/* Row 2: Horizontal Scope & Frequency Tile Selector */}
      {meta.showFrequencySelector !== false && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-5 h-12 flex items-center justify-between gap-2">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              SYSTEM INSPECTION FREQUENCIES &amp; SCOPE (NFPA 25)
            </h2>
            <div className="inline-flex items-center gap-1 p-0.5 bg-[#1b3557] rounded-md shrink-0">
              <button
                type="button"
                onClick={() => setFilterBySelectedFreq(false)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  !filterBySelectedFreq
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Show All {allSections.length} Sections
              </button>
              <button
                type="button"
                onClick={() => setFilterBySelectedFreq(true)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  filterBySelectedFreq
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Selected Only
              </button>
            </div>
          </div>

          <div
            className={`p-4 grid grid-cols-2 sm:grid-cols-3 ${
              freqOptions.length >= 7 ? 'lg:grid-cols-7' : 'lg:grid-cols-6'
            } gap-3 items-stretch`}
          >
            {freqOptions.map((freq) => {
              const active = report.frequencies.includes(freq);
              return (
                <button
                  key={freq}
                  type="button"
                  disabled={isLocked}
                  onClick={() => toggleFrequency(freq)}
                  className={`p-3.5 rounded-xl border text-center transition-colors flex flex-col items-center justify-between gap-2 min-h-[116px] ${
                    active
                      ? 'border-blue-600 bg-blue-50/50'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <FrequencyIcon freq={freq} />
                  <div className="text-xs font-semibold text-slate-900 whitespace-nowrap">
                    {freq}
                  </div>
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {active && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Checklist Layout Mode */}
      {meta.layoutMode === 'checklist' && (
        <>
          {/* Row 3: INSPECTION RESULT & PASS/FAIL Summary Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center shrink-0">
                <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
                  INSPECTION RESULT (OVERALL SYSTEM HEALTH)
                </h2>
              </div>

              <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-center">
                <div
                  className={`flex items-center gap-3 p-2.5 rounded-lg border ${
                    healthSummary.level === 'good'
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : 'border-transparent opacity-50'
                  }`}
                >
                  <span className="w-28 py-1.5 text-center text-xs font-bold text-white bg-emerald-600 rounded-md shrink-0">
                    GOOD
                  </span>
                  <span className="text-xs sm:text-sm text-slate-800">
                    System is in serviceable condition with zero open deficiencies.
                  </span>
                </div>

                <div
                  className={`flex items-center gap-3 p-2.5 rounded-lg border ${
                    healthSummary.level === 'deficient'
                      ? 'border-amber-200 bg-amber-50/40'
                      : 'border-transparent opacity-50'
                  }`}
                >
                  <span className="w-28 py-1.5 text-center text-xs font-bold text-white bg-amber-600 rounded-md shrink-0">
                    DEFICIENT
                  </span>
                  <span className="text-xs sm:text-sm text-slate-800">
                    System has non-critical deficiencies requiring scheduled service.
                  </span>
                </div>

                <div
                  className={`flex items-center gap-3 p-2.5 rounded-lg border ${
                    healthSummary.level === 'critical'
                      ? 'border-red-200 bg-red-50/40'
                      : 'border-transparent opacity-50'
                  }`}
                >
                  <span className="w-28 py-1.5 text-center text-xs font-bold text-white bg-red-600 rounded-md shrink-0">
                    CRITICAL
                  </span>
                  <span className="text-xs sm:text-sm text-slate-800">
                    System has critical deficiencies or impairments requiring immediate correction.
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center shrink-0">
                <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
                  PASS / FAIL
                </h2>
              </div>

              <div className="p-5 flex-1 flex flex-col items-center justify-center text-center gap-4">
                <div className="flex items-center justify-center gap-8">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      className={`w-6 h-6 rounded flex items-center justify-center border ${
                        healthSummary.deficient === 0
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-white border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                    <span className="text-lg font-bold text-emerald-700">PASS</span>
                  </div>

                  <div className="inline-flex items-center gap-2.5">
                    <span
                      className={`w-6 h-6 rounded flex items-center justify-center border ${
                        healthSummary.deficient > 0
                          ? 'bg-red-600 border-red-600 text-white'
                          : 'bg-white border-slate-300 text-transparent'
                      }`}
                    >
                      <X className="w-4 h-4 stroke-[3]" />
                    </span>
                    <span className="text-lg font-bold text-red-600">FAIL</span>
                  </div>
                </div>

                <div className="w-full pt-3 border-t border-slate-200 flex items-center justify-around text-xs text-slate-600 font-mono tabular-nums">
                  <span>
                    ANSWERED{' '}
                    <strong className="text-slate-900">
                      {healthSummary.answered}/{healthSummary.total}
                    </strong>
                  </span>
                  <span>
                    DEFICIENCIES{' '}
                    <strong
                      className={
                        healthSummary.deficient > 0 ? 'text-red-600' : 'text-slate-900'
                      }
                    >
                      {healthSummary.deficient}
                    </strong>
                  </span>
                  <span>
                    SCORE{' '}
                    <strong className="text-slate-900">
                      {healthSummary.scorePercent} / 100
                    </strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 4: Balanced 2-Column Roman-Numeral Navy-Header Checklist Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-6">
              {balancedColumns.left.map((card) =>
                renderChecklistCard(
                  card.key,
                  card.roman,
                  card.title,
                  card.scopeLabel,
                  card.subsection
                )
              )}
            </div>
            <div className="space-y-6">
              {balancedColumns.right.map((card) =>
                renderChecklistCard(
                  card.key,
                  card.roman,
                  card.title,
                  card.scopeLabel,
                  card.subsection
                )
              )}
            </div>
          </div>
        </>
      )}

      {/* Specialized Form Modes */}
      {meta.layoutMode === 'hydrant_flow' && (
        <HydrantFlowTestForm
          customData={report.customData}
          inspectionDate={report.inspectionDate}
          inspectorName={report.inspectorName}
          isLocked={isLocked}
          onChange={updateCustomData}
        />
      )}

      {meta.layoutMode === 'hazard_eval' && (
        <HazardEvaluationForm
          customData={report.customData}
          isLocked={isLocked}
          onChange={updateCustomData}
        />
      )}

      {(meta.layoutMode === 'cert_aboveground' || meta.layoutMode === 'cert_underground') && (
        <MaterialTestCertForm
          mode={meta.layoutMode}
          customData={report.customData}
          propertyName={report.propertyName}
          propertyAddress={report.propertyAddress}
          inspectionDate={report.inspectionDate}
          contractorName={report.contractorName}
          isLocked={isLocked}
          onChange={updateCustomData}
        />
      )}

      {meta.layoutMode === 'pump_performance' && (
        <FirePumpPerformanceForm
          customData={report.customData}
          propertyName={report.propertyName}
          propertyAddress={report.propertyAddress}
          inspectionDate={report.inspectionDate}
          contractorName={report.contractorName}
          isLocked={isLocked}
          onChange={updateCustomData}
        />
      )}

      {meta.layoutMode === 'pump_troubles' && (
        <PumpTroublesMatrixForm
          customData={report.customData}
          isLocked={isLocked}
          onChange={updateCustomData}
        />
      )}

      {/* Row 4B: Continuation Valve / Flow / Monthly Logs */}
      {meta.logVariant === 'six_month_standard' && (
        <SixMonthLogCard
          log={report.sixMonthLog}
          propertyName={report.propertyName}
          propertyAddress={report.propertyAddress}
          inspectionDate={report.inspectionDate}
          isLocked={isLocked}
          onChange={(nextLog) => onChange({ ...report, sixMonthLog: nextLog })}
        />
      )}

      {meta.logVariant !== 'none' && meta.logVariant !== 'six_month_standard' && (
        <VariantLogCards
          variant={meta.logVariant}
          customData={report.customData}
          yearFallback={report.inspectionDate.slice(0, 4)}
          isLocked={isLocked}
          onChange={updateCustomData}
        />
      )}

      {/* Optional NFPA 25 Fire Pump Controller Advisory */}
      {meta.controllerNotice && (
        <div className="px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
          <strong className="uppercase mr-1.5">NFPA 25 Safety Note:</strong>
          {meta.controllerNotice}
        </div>
      )}

      {/* Row 5: Comments & Contractor Sign-Off Card */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-12 flex items-center justify-between gap-2">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            COMMENTS, CONTRACTOR CREDENTIALS &amp; DIGITAL SIGN-OFF
          </h2>
          {!isLocked && healthSummary.deficient > 0 && (
            <button
              type="button"
              onClick={appendDeficienciesToComments}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-[#1b3557] hover:bg-blue-600 text-white rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Insert Deficiency Summary
            </button>
          )}
        </div>

        <div className="p-5 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Comments
            </label>
            <textarea
              rows={4}
              disabled={isLocked}
              maxLength={4000}
              value={report.comments}
              onChange={(e) => onChange({ ...report, comments: e.target.value })}
              placeholder="Document riser IDs, main drain flow notes, impairment tags, and recommendations..."
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-3 border-t border-slate-200">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Inspector Signature
              </label>
              <SignaturePad
                disabled={isLocked}
                value={report.signatureData}
                onChange={(sig) => onChange({ ...report, signatureData: sig })}
              />
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Signature Date
                  </label>
                  <input
                    type="date"
                    disabled={isLocked}
                    value={report.signatureDate}
                    onChange={(e) =>
                      onChange({ ...report, signatureDate: e.target.value })
                    }
                    className="w-full h-10 px-3 text-sm font-mono border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contractor Address
                  </label>
                  <input
                    type="text"
                    disabled={isLocked}
                    maxLength={240}
                    value={report.contractorAddress}
                    onChange={(e) =>
                      onChange({ ...report, contractorAddress: e.target.value })
                    }
                    placeholder="Business street address"
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <FileText className="w-4 h-4" />
                  Generate printable NFPA 25 {meta.shortTitle} report
                </span>
                <button
                  type="button"
                  onClick={onOpenReportPreview}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0F243E] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Printer className="w-4 h-4" />
                  Open Official PDF Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
