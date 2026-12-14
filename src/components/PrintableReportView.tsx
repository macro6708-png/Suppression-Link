import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Download, ExternalLink, ImagePlus, Layers, Printer, X } from 'lucide-react';
import {
  getSectionsForReportType,
  INSPECTION_FREQUENCIES,
} from '../data/nfpa25Catalog';
import { getReportMeta, normalizeReportType } from '../data/reportRegistry';
import { processCompanyLogoFile } from '../lib/logoUpload';
import { exportReportToPdf } from '../lib/pdfExport';
import { InspectionReport, ItemAnswer } from '../types/itm';
import {
  PUMP_LOAD_STEPS,
  PumpPerformanceGraphSvg,
} from './forms/FirePumpPerformanceForm';
import { HAZARD_QUESTIONS } from './forms/HazardEvaluationForm';
import { HydrantFlowTestGraphSvg } from './forms/HydrantFlowTestForm';
import {
  PUMP_TROUBLE_CAUSES,
  PUMP_TROUBLE_SYMPTOMS,
} from './forms/PumpTroublesMatrixForm';

interface PrintableReportViewProps {
  report: InspectionReport;
  companyLogoText: string;
  companyLogoData?: string;
  onUpdateCompanyLogo?: (logoData: string) => Promise<void>;
  onBackToEditor: () => void;
  onOpenReportsLibrary?: () => void;
}

const ReportCheckbox: React.FC<{ checked: boolean }> = ({ checked }) => (
  <span
    className={`inline-flex items-center justify-center w-4 h-4 border text-[11px] font-bold leading-none shrink-0 ${
      checked
        ? 'border-slate-900 bg-slate-900 text-white'
        : 'border-slate-400 bg-slate-50 text-transparent'
    }`}
  >
    {checked ? '✓' : ''}
  </span>
);

export const PrintableReportView: React.FC<PrintableReportViewProps> = ({
  report,
  companyLogoText,
  companyLogoData,
  onUpdateCompanyLogo,
  onBackToEditor,
  onOpenReportsLibrary,
}) => {
  const [filterBySelectedFreq, setFilterBySelectedFreq] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [printingPdf, setPrintingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState<{
    message: string;
    blobUrl?: string;
    isPrintFallback?: boolean;
    isError?: boolean;
  } | null>(null);
  const lastBlobUrlRef = useRef<string | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const logoInputRef = useRef<HTMLInputElement | null>(null);
  const reportType = normalizeReportType(report.reportType);
  const meta = getReportMeta(reportType);
  const freqOptions = meta.frequencyOptions || INSPECTION_FREQUENCIES;
  const fields = report.customData?.fields || {};
  const tables = report.customData?.tables || {};

  const handleUploadCompanyLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !onUpdateCompanyLogo) return;
    try {
      const processed = await processCompanyLogoFile(file);
      await onUpdateCompanyLogo(processed);
      updateBlobNotice({
        message: 'Company logo placed on the right side of the report header.',
      });
    } catch (err) {
      updateBlobNotice({
        message: err instanceof Error ? err.message : 'Could not upload company logo.',
        isError: true,
      });
    }
  };

  const updateBlobNotice = (notice: {
    message: string;
    blobUrl?: string;
    isPrintFallback?: boolean;
    isError?: boolean;
  } | null) => {
    if (lastBlobUrlRef.current && lastBlobUrlRef.current !== notice?.blobUrl) {
      URL.revokeObjectURL(lastBlobUrlRef.current);
      lastBlobUrlRef.current = null;
    }
    if (notice?.blobUrl) {
      lastBlobUrlRef.current = notice.blobUrl;
    }
    setPdfNotice(notice);
  };

  useEffect(() => {
    return () => {
      if (lastBlobUrlRef.current) {
        URL.revokeObjectURL(lastBlobUrlRef.current);
        lastBlobUrlRef.current = null;
      }
    };
  }, []);

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    updateBlobNotice(null);
    try {
      const { filename, blobUrl } = await exportReportToPdf(
        sheetRef.current,
        report,
        filterBySelectedFreq
      );
      updateBlobNotice({
        message: `Saved ${filename} to your Downloads folder.`,
        blobUrl,
      });
    } catch (err) {
      updateBlobNotice({
        message: `Could not generate PDF: ${err instanceof Error ? err.message : 'Unknown error'}`,
        isError: true,
      });
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handlePrintReport = async () => {
    const inIframe = (() => {
      try {
        return window.self !== window.top;
      } catch {
        return true;
      }
    })();

    try {
      window.print();
    } catch {
      // Blocked by iframe sandbox
    }

    if (inIframe) {
      setPrintingPdf(true);
      updateBlobNotice(null);
      try {
        const { filename, blobUrl } = await exportReportToPdf(
          sheetRef.current,
          report,
          filterBySelectedFreq,
          { autoPrint: true }
        );
        updateBlobNotice({
          message: `Print-ready PDF downloaded (${filename}). Embedded preview frames do not permit direct browser print dialogs — open the PDF or open this app in a full browser tab to print.`,
          blobUrl,
          isPrintFallback: true,
        });
      } catch (err) {
        updateBlobNotice({
          message: `Print failed in preview frame: ${err instanceof Error ? err.message : 'Unknown error'}`,
          isError: true,
        });
      } finally {
        setPrintingPdf(false);
      }
    }
  };

  useEffect(() => {
    const prevTitle = document.title;
    const safeProp = report.propertyName ? ` - ${report.propertyName}` : '';
    document.title = `${meta.shortTitle}${safeProp} (${report.id.toUpperCase()})`;
    return () => {
      document.title = prevTitle || 'Building SuppressionLink ITM';
    };
  }, [meta.shortTitle, report.id, report.propertyName]);

  const sections = useMemo(() => {
    const baseSections = getSectionsForReportType(reportType);
    if (!filterBySelectedFreq || report.frequencies.length === 0) {
      return baseSections;
    }
    return baseSections.filter((sec) =>
      sec.applicableFrequencies.some((f) => report.frequencies.includes(f))
    );
  }, [filterBySelectedFreq, report.frequencies, reportType]);

  const renderAnswerRow = (
    ans: ItemAnswer | undefined,
    label: string,
    actionLabel?: string,
    inlineReadings?: { key: string; unit: string }[]
  ) => (
    <div className="flex items-start gap-3 py-1 text-[12px] leading-snug text-slate-900">
      <div className="grid grid-cols-3 w-40 shrink-0 gap-1.5 pt-0.5">
        <span className="flex items-center justify-between pr-1">
          <span className="text-[11px]">Yes</span>
          <ReportCheckbox checked={ans === 'yes'} />
        </span>
        <span className="flex items-center justify-between pr-1">
          <span className="text-[11px]">No</span>
          <ReportCheckbox checked={ans === 'no'} />
        </span>
        <span className="flex items-center justify-between pr-0.5">
          <span className="text-[11px]">N/A</span>
          <ReportCheckbox checked={ans === 'na'} />
        </span>
      </div>

      {meta.hasActionColumn && (
        <div className="w-20 shrink-0 text-[11px] font-semibold text-slate-700 pt-0.5">
          {actionLabel || 'Inspect'}
        </div>
      )}

      <div className="flex-1">
        <span>{label}</span>
        {inlineReadings &&
          inlineReadings.map((r) => (
            <span key={r.key} className="inline-flex items-center gap-1 ml-2">
              <span className="inline-block min-w-[44px] px-1.5 py-0.5 bg-indigo-50/80 border border-indigo-100 text-center font-mono text-[11px] tabular-nums">
                {report.readings[r.key] || '\u00A0'}
              </span>
              <span className="text-[11px]">{r.unit}</span>
            </span>
          ))}
      </div>
    </div>
  );

  const renderKvBox = (label: string, val?: string, mono = false) => (
    <div className="flex items-center gap-2 text-[11.5px]">
      <span className="font-bold shrink-0">{label}:</span>
      <span
        className={`flex-1 bg-indigo-50/80 px-2 py-0.5 min-h-[22px] text-slate-900 ${
          mono ? 'font-mono' : ''
        }`}
      >
        {val || '\u00A0'}
      </span>
    </div>
  );

  const renderGeneralSheetPrint = () => (
    <div className="print-avoid-break border border-slate-300 p-4 space-y-3 text-[11.5px]">
      <div className="font-bold text-slate-950 uppercase border-b border-slate-300 pb-1">
        General System Information ({reportType === 'foam_water' ? 'Foam-Water' : 'Water Mist'})
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
        {renderKvBox('System', fields.gen_system)}
        {renderKvBox('Location', fields.gen_location)}
        {renderKvBox('System Designation', fields.gen_designation)}
        {renderKvBox('Building', fields.gen_building)}
        {renderKvBox('Control Valve Location', fields.gen_control_valve_loc)}
        {renderKvBox('Hazard Protected', fields.gen_hazard)}
        {renderKvBox('Modified Since Last Insp.', fields.gen_modified)}
        {renderKvBox('Valves Supervised', fields.gen_valve_supervision)}
        {renderKvBox('Valves Identified w/ Signs', fields.gen_valves_signs)}
        {renderKvBox('Operating Instructions', fields.gen_operating_inst)}
        {reportType === 'water_mist'
          ? renderKvBox('Detection System Last Insp.', fields.gen_detection_date)
          : renderKvBox('FDC Location / Signs', `${fields.gen_fdc_location || ''} (${fields.gen_fdc_signs || '—'})`)}
      </div>
      {fields.gen_notes && (
        <div className="text-[11px] bg-indigo-50/80 p-2">
          <strong>Notes:</strong> {fields.gen_notes}
        </div>
      )}
    </div>
  );

  const renderSpecializedPrintBody = () => {
    if (meta.layoutMode === 'hydrant_flow') {
      const staticNum = Number(fields.hf_static_psi) || 0;
      const residualNum = Number(fields.hf_residual_psi) || 0;
      const flowNum = Number(fields.hf_graph_flow) || Number(fields.hf_projected_gpm) || 0;
      const scaleMult = Number(fields.hf_graph_flow_mult) || 1;
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 border border-slate-300 p-4">
            {renderKvBox('Tested By', fields.hf_tested_by || report.inspectorName)}
            {renderKvBox('Time', fields.hf_time)}
            {renderKvBox('Weather', fields.hf_weather)}
            {renderKvBox('Location of Test', fields.hf_location)}
            {renderKvBox('Residual Hydrant Loc.', fields.hf_residual_loc)}
            {renderKvBox('Residual Elevation', fields.hf_residual_elev)}
            {renderKvBox('Flow Hydrant(s) Loc.', fields.hf_flow_loc)}
            {renderKvBox('Flow Elevation', fields.hf_flow_elev)}
            {renderKvBox('Static Pressure (psi)', fields.hf_static_psi, true)}
            {renderKvBox('Residual Pressure (psi)', fields.hf_residual_psi, true)}
            {renderKvBox('Nozzle Size / Coeff', `${fields.hf_nozzle_size || '2.5'} in. / c=${fields.hf_nozzle_coeff || '0.9'}`, true)}
            {renderKvBox('Pitot Pressure(s) (psi)', fields.hf_pitot_psi, true)}
            {renderKvBox('Measured Flow (gpm)', fields.hf_graph_flow, true)}
            {renderKvBox('Projected @ 20 psi (gpm)', fields.hf_projected_gpm, true)}
          </div>
          {fields.hf_remarks && (
            <div className="border border-slate-300 p-3 text-[11.5px]">
              <strong>Remarks:</strong> {fields.hf_remarks}
            </div>
          )}
          {fields.hf_map_notes && (
            <div className="border border-slate-300 p-3 text-[11.5px]">
              <strong>Location Map Schematic Notes:</strong> {fields.hf_map_notes}
            </div>
          )}
          <div className="print-avoid-break space-y-1.5">
            <div className="text-[12px] font-bold uppercase">Hydraulic Graph — Pressure vs. (Flow)^1.85</div>
            <HydrantFlowTestGraphSvg
              staticPsi={staticNum}
              residualPsi={residualNum}
              flowGpm={flowNum}
              scaleMult={scaleMult}
            />
          </div>
        </div>
      );
    }

    if (meta.layoutMode === 'hazard_eval') {
      const sec1 = tables.hazard_sec1 || [];
      const sec3 = tables.hazard_sec3 || [];
      return (
        <div className="space-y-4 text-[11px]">
          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 border border-slate-300 p-3">
            {renderKvBox('Owner', fields.he_owner)}
            {renderKvBox("Owner's Address", fields.he_owner_addr)}
            {renderKvBox('Property Evaluated', fields.he_prop || report.propertyName)}
            {renderKvBox('Property Address', fields.he_prop_addr || report.propertyAddress)}
          </div>

          <div className="space-y-1.5">
            <div className="font-bold uppercase">Section 1. Sprinklered Occupancy &amp; Storage Hazards</div>
            <table className="w-full border-collapse border border-slate-700 text-[10.5px]">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-700">
                  <th className="p-1 border-r border-slate-700 w-7">#</th>
                  <th className="p-1 border-r border-slate-700">Area</th>
                  <th className="p-1 border-r border-slate-700">System &amp; Sprinklers</th>
                  <th className="p-1 border-r border-slate-700">Design Capability</th>
                  <th className="p-1 border-r border-slate-700">Hazard Protected</th>
                  <th className="p-1">Improvements Needed</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-slate-400 h-6">
                    <td className="p-1 border-r border-slate-400 text-center font-bold">{i + 1}</td>
                    <td className="p-1 border-r border-slate-400 bg-indigo-50/60">{sec1[i]?.area || '\u00A0'}</td>
                    <td className="p-1 border-r border-slate-400 bg-indigo-50/60">{sec1[i]?.systemType || '\u00A0'}</td>
                    <td className="p-1 border-r border-slate-400 bg-indigo-50/60">{sec1[i]?.capability || '\u00A0'}</td>
                    <td className="p-1 border-r border-slate-400 bg-indigo-50/60">{sec1[i]?.hazard || '\u00A0'}</td>
                    <td className="p-1 bg-indigo-50/60">{sec1[i]?.improvements || '\u00A0'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="print-avoid-break space-y-1.5">
            <div className="font-bold uppercase">Section 2. Evaluation of Protection (Areas 1–5)</div>
            <table className="w-full border-collapse border border-slate-700 text-[10.5px]">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-700">
                  <th className="p-1 border-r border-slate-700 text-left">Question</th>
                  {[1, 2, 3, 4, 5].map((a) => (
                    <th key={a} className="p-1 border-r border-slate-700 w-12 text-center">A{a}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HAZARD_QUESTIONS.map((q) => (
                  <tr key={q.key} className="border-b border-slate-400">
                    <td className="p-1 border-r border-slate-400">
                      <strong>{q.key}.</strong> {q.text}
                    </td>
                    {[1, 2, 3, 4, 5].map((a) => (
                      <td key={a} className="p-1 border-r border-slate-400 text-center font-mono bg-indigo-50/60">
                        {fields[`he_q_${q.key}_${a}`] || '\u00A0'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {fields.he_sec2_explanations && (
              <div className="border border-slate-400 p-2 bg-indigo-50/60">
                <strong>Explanations:</strong> {fields.he_sec2_explanations}
              </div>
            )}
          </div>

          <div className="print-avoid-break space-y-1.5">
            <div className="font-bold uppercase">Section 3. Unsprinklered Areas</div>
            <table className="w-full border-collapse border border-slate-700 text-[10.5px]">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-700">
                  <th className="p-1 border-r border-slate-700 w-7">#</th>
                  <th className="p-1 border-r border-slate-700">Area Without Protection</th>
                  <th className="p-1 border-r border-slate-700">Basis of Lack of Protection</th>
                  <th className="p-1">Basis for Omission Under Codes</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-slate-400 h-6">
                    <td className="p-1 border-r border-slate-400 text-center font-bold">{i + 1}</td>
                    <td className="p-1 border-r border-slate-400 bg-indigo-50/60">{sec3[i]?.area || '\u00A0'}</td>
                    <td className="p-1 border-r border-slate-400 bg-indigo-50/60">{sec3[i]?.lackBasis || '\u00A0'}</td>
                    <td className="p-1 bg-indigo-50/60">{sec3[i]?.codeBasis || '\u00A0'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border border-slate-300 p-3 space-y-1.5">
            {renderKvBox('Water Supply Investigation', fields.he_ws_investigation)}
            {renderKvBox('Water Supply Acceptability', fields.he_ws_acceptability)}
            <div className="grid grid-cols-2 gap-4">
              {renderKvBox('Evaluation Completed', fields.he_completed)}
              {renderKvBox('Deficiencies Identified', fields.he_deficiencies_found)}
            </div>
          </div>
        </div>
      );
    }

    if (meta.layoutMode === 'cert_aboveground' || meta.layoutMode === 'cert_underground') {
      const skipKeys = new Set(['cert_extra_notes']);
      const fieldEntries = Object.entries(fields).filter(([k, v]) => !skipKeys.has(k) && v);
      const tableEntries = Object.entries(tables).filter(([, rows]) => rows && rows.length > 0);
      return (
        <div className="space-y-4 text-[11px]">
          <div className="p-3 border border-slate-300 bg-slate-50 text-[10.5px] leading-snug">
            Upon completion of work, inspection and tests shall be made by the contractor&apos;s representative and witnessed by the property owner or authorized agent. All defects shall be corrected and system left in service before contractor&apos;s personnel leave the job.
          </div>

          {fieldEntries.length > 0 && (
            <div className="grid grid-cols-2 gap-x-5 gap-y-1.5 border border-slate-300 p-3">
              {fieldEntries.map(([k, v]) => (
                <div key={k} className="flex items-baseline gap-2 border-b border-slate-100 pb-0.5">
                  <span className="font-semibold text-slate-700 capitalize">
                    {k.replace(/^(ag_|ug_|cert_)/, '').replace(/_/g, ' ')}:
                  </span>
                  <span className="flex-1 bg-indigo-50/70 px-1.5 font-mono text-[10.5px]">{v}</span>
                </div>
              ))}
            </div>
          )}

          {tableEntries.map(([tKey, rows]) => {
            const cols = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
            if (cols.length === 0) return null;
            return (
              <div key={tKey} className="print-avoid-break space-y-1">
                <div className="font-bold uppercase text-slate-900">
                  {tKey.replace(/^(ag_|ug_)/, '').replace(/_/g, ' ')}
                </div>
                <table className="w-full border-collapse border border-slate-700 text-[10.5px]">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-700">
                      {cols.map((c) => (
                        <th key={c} className="p-1 border-r border-slate-700 uppercase">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, idx) => (
                      <tr key={idx} className="border-b border-slate-400">
                        {cols.map((c) => (
                          <td key={c} className="p-1 border-r border-slate-400 bg-indigo-50/60 font-mono">
                            {row[c] || '\u00A0'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}

          <div className="grid grid-cols-2 gap-4 border border-slate-700 p-3 print-avoid-break">
            <div className="space-y-1.5">
              <div className="font-bold uppercase">For Property Owner / Authorized Agent</div>
              {renderKvBox('Signed', fields.cert_owner_sig)}
              {renderKvBox('Title / Date', fields.cert_owner_title_date)}
            </div>
            <div className="space-y-1.5">
              <div className="font-bold uppercase">For Installing Contractor</div>
              {renderKvBox('Contractor / Witness', fields.cert_contractor_sig || fields.cert_witnessed_by)}
              {renderKvBox('Title / Date', fields.cert_contractor_title_date)}
            </div>
          </div>

          {fields.cert_extra_notes && (
            <div className="border border-slate-300 p-2.5">
              <strong>Additional Notes:</strong> {fields.cert_extra_notes}
            </div>
          )}
        </div>
      );
    }

    if (meta.layoutMode === 'pump_performance') {
      const singleRows = tables.pump_single_load || [];
      const elecRows = tables.pump_elec_load || [];
      return (
        <div className="space-y-4 text-[11px]">
          <div className="grid grid-cols-2 gap-x-5 gap-y-1.5 border border-slate-300 p-3">
            {renderKvBox('Job Name / No.', `${fields.pp_job_name || ''} ${fields.pp_job_no || ''}`)}
            {renderKvBox('Test Method', fields.pp_test_method)}
            {renderKvBox('Pump Make / Model', `${fields.pp_pump_make || ''} ${fields.pp_pump_model || ''}`)}
            {renderKvBox('Rated Cap / Press.', `${fields.pp_pump_rated_cap || ''} gpm @ ${fields.pp_pump_rated_psi || ''} psi`, true)}
            {renderKvBox('Motor Make / HP / V', `${fields.pp_motor_make || ''} / ${fields.pp_motor_hp || ''} HP / ${fields.pp_motor_volts || ''} V`)}
            {renderKvBox('Controller Make / Model', `${fields.pp_ctrl_make || ''} ${fields.pp_ctrl_model || ''}`)}
          </div>

          <div className="print-avoid-break space-y-1">
            <div className="font-bold uppercase">Single Pump Load Test Readings</div>
            <table className="w-full border-collapse border border-slate-700 text-[9.5px] text-center">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-700">
                  <th className="p-1 border-r border-slate-700">Load</th>
                  <th className="p-1 border-r border-slate-700">RPM</th>
                  <th className="p-1 border-r border-slate-700">Suct.</th>
                  <th className="p-1 border-r border-slate-700">Disch.</th>
                  <th className="p-1 border-r border-slate-700">Net psi</th>
                  <th className="p-1 border-r border-slate-700">P1–P6</th>
                  <th className="p-1 border-r border-slate-700">Flow gpm</th>
                  <th className="p-1">Oil/Temp</th>
                </tr>
              </thead>
              <tbody>
                {PUMP_LOAD_STEPS.map((step, idx) => {
                  const r = singleRows[idx] || {};
                  const pitots = [r.p1, r.p2, r.p3, r.p4, r.p5, r.p6].filter(Boolean).join(', ');
                  return (
                    <tr key={idx} className="border-b border-slate-400">
                      <td className="p-1 border-r border-slate-400 font-bold">{step}</td>
                      <td className="p-1 border-r border-slate-400 font-mono bg-indigo-50/50">{r.rpm || '\u00A0'}</td>
                      <td className="p-1 border-r border-slate-400 font-mono bg-indigo-50/50">{r.suctionPsi || '\u00A0'}</td>
                      <td className="p-1 border-r border-slate-400 font-mono bg-indigo-50/50">{r.dischPsi || '\u00A0'}</td>
                      <td className="p-1 border-r border-slate-400 font-mono bg-indigo-50/50 font-bold">{r.netPsi || '\u00A0'}</td>
                      <td className="p-1 border-r border-slate-400 font-mono bg-indigo-50/50">{pitots || '\u00A0'}</td>
                      <td className="p-1 border-r border-slate-400 font-mono bg-indigo-50/50 font-bold">{r.flowGpm || '\u00A0'}</td>
                      <td className="p-1 font-mono bg-indigo-50/50">{[r.dieselOilPsi, r.dieselWaterTemp].filter(Boolean).join(' / ') || '\u00A0'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {elecRows.some((r) => Object.values(r).some(Boolean)) && (
            <div className="print-avoid-break space-y-1">
              <div className="font-bold uppercase">Electric Motor Voltage &amp; Amperes</div>
              <table className="w-full border-collapse border border-slate-700 text-[9.5px] text-center">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-700">
                    <th className="p-1 border-r border-slate-700">Load</th>
                    <th className="p-1 border-r border-slate-700">L1-L2</th>
                    <th className="p-1 border-r border-slate-700">L2-L3</th>
                    <th className="p-1 border-r border-slate-700">L1-L3</th>
                    <th className="p-1 border-r border-slate-700">L1 A</th>
                    <th className="p-1 border-r border-slate-700">L2 A</th>
                    <th className="p-1">L3 A</th>
                  </tr>
                </thead>
                <tbody>
                  {PUMP_LOAD_STEPS.map((step, idx) => {
                    const r = elecRows[idx] || {};
                    return (
                      <tr key={idx} className="border-b border-slate-400">
                        <td className="p-1 border-r border-slate-400 font-bold">{step}</td>
                        {['v12', 'v23', 'v13', 'a1', 'a2', 'a3'].map((c) => (
                          <td key={c} className="p-1 border-r border-slate-400 font-mono bg-indigo-50/50">{r[c] || '\u00A0'}</td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="print-avoid-break space-y-1.5">
            <div className="font-bold uppercase">Fire Pump Hydraulic Curve (N^1.85)</div>
            <PumpPerformanceGraphSvg
              rows={singleRows}
              ratedCapacity={Number(fields.pp_pump_rated_cap) || 1000}
              ratedPressure={Number(fields.pp_pump_rated_psi) || 100}
            />
          </div>
        </div>
      );
    }

    if (meta.layoutMode === 'pump_troubles') {
      return (
        <div className="space-y-4 text-[10.5px]">
          <table className="w-full border-collapse border border-slate-800 text-[9px]">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-800 text-center font-bold">
                <th className="p-1 border-r border-slate-800 text-left w-44">Fire Pump Troubles</th>
                {PUMP_TROUBLE_CAUSES.map((c) => (
                  <th key={c.num} className="p-0.5 border-r border-slate-400">{c.num}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PUMP_TROUBLE_SYMPTOMS.map((sym) => {
                const selectedSet = new Set(
                  (fields[`pt_${sym.id}`] || '').split(',').map((s) => s.trim()).filter(Boolean)
                );
                return (
                  <tr key={sym.id} className="border-b border-slate-400">
                    <td className="p-1 border-r border-slate-800 font-medium">{sym.label}</td>
                    {PUMP_TROUBLE_CAUSES.map((c) => (
                      <td
                        key={c.num}
                        className={`p-0.5 border-r border-slate-400 text-center font-bold ${
                          selectedSet.has(String(c.num)) ? 'bg-slate-900 text-white' : ''
                        }`}
                      >
                        {selectedSet.has(String(c.num)) ? '✕' : '\u00A0'}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="grid grid-cols-2 gap-3 text-[9.5px]">
            {(['Suction', 'Pump', 'Driver and/or Pump', 'Driver'] as const).map((grp) => (
              <div key={grp} className="border border-slate-300 p-2 space-y-0.5">
                <div className="font-bold uppercase border-b border-slate-200 pb-0.5">{grp}</div>
                {PUMP_TROUBLE_CAUSES.filter((c) => c.group === grp).map((c) => (
                  <div key={c.num}>
                    <strong className="font-mono">{c.num}.</strong> {c.label}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {fields.pt_diagnosis_notes && (
            <div className="border border-slate-300 p-2.5 text-[11px]">
              <strong>Diagnostic Notes:</strong> {fields.pt_diagnosis_notes}
            </div>
          )}
        </div>
      );
    }

    return null;
  };

  const renderContinuationSheet = () => {
    if (meta.logVariant === 'none') return null;

    if (meta.logVariant === 'six_month_standard') {
      return (
        <div className="print-page-break pt-6 border-t-2 border-slate-300 space-y-4">
          <div className="text-center">
            <h2 className="text-[14px] font-bold tracking-tight text-slate-950 uppercase">
              {meta.printTitle} (Continued)
            </h2>
          </div>

          <div className="space-y-2 text-[12px]">
            <div className="flex items-center gap-2">
              <span className="font-bold whitespace-nowrap">
                This form covers a 6-month period.
              </span>
              <span className="flex-1 bg-indigo-50/80 px-2 py-1 min-h-[24px]">
                {report.sixMonthLog?.period || ''}
              </span>
            </div>

            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-5 flex items-center gap-2">
                <span className="font-bold whitespace-nowrap">Year:</span>
                <span className="flex-1 bg-indigo-50/80 px-2 py-1 min-h-[24px] font-mono">
                  {report.sixMonthLog?.year || ''}
                </span>
              </div>
              <div className="col-span-7 flex items-center gap-2">
                <span className="font-bold whitespace-nowrap">System:</span>
                <span className="flex-1 bg-indigo-50/80 px-2 py-1 min-h-[24px]">
                  {report.sixMonthLog?.system || ''}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-bold whitespace-nowrap">Location:</span>
              <span className="flex-1 bg-indigo-50/80 px-2 py-1 min-h-[24px]">
                {report.sixMonthLog?.location || ''}
              </span>
            </div>
          </div>

          <div className="text-[11px] leading-snug text-slate-900 space-y-0.5">
            <div className="font-bold">General</div>
            <div>1. If valves are sealed, note &ldquo;yes&rdquo; in this block. If any are not sealed, reseal and note &ldquo;resealed&rdquo; in this block.</div>
            <div>2. Gauges for dry, preaction, and deluge systems must be inspected for normal air and water pressures.</div>
            <div>3–6. Record pressure readings in psi (bar). A loss of more than 10% should be investigated.</div>
            <div>7. Record any notes about the system that the inspector believes to be significant.</div>
          </div>

          <table className="w-full border-collapse text-[8.5px] leading-tight text-slate-900 border-t border-b border-slate-900">
            <thead>
              <tr className="text-center font-bold border-b border-slate-900">
                <th rowSpan={2} className="py-1.5 px-0.5 border-r border-slate-700 align-bottom">Date</th>
                <th rowSpan={2} className="py-1.5 px-0.5 border-r border-slate-700 align-bottom">Inspector</th>
                <th rowSpan={2} className="py-1.5 px-0.5 border-r border-slate-700 align-bottom">Valves Sealed (1)</th>
                <th rowSpan={2} className="py-1.5 px-0.5 border-r border-slate-700 align-bottom">Gauges (2)</th>
                <th rowSpan={2} className="py-1.5 px-0.5 border-r border-slate-700 align-bottom">Alarm Valve OK (3)</th>
                <th colSpan={2} className="py-1 px-0.5 border-r border-b border-slate-700">Dry Pipe Valve (4)</th>
                <th colSpan={2} className="py-1 px-0.5 border-r border-b border-slate-700">Preaction Valve (5)</th>
                <th rowSpan={2} className="py-1.5 px-0.5 border-r border-slate-700 align-bottom">Deluge Valve Water Pressure (6)</th>
                <th rowSpan={2} className="py-1.5 px-0.5 align-bottom">Notes (7)</th>
              </tr>
              <tr className="text-center font-bold border-b border-slate-900">
                <th className="py-1 px-0.5 border-r border-slate-700">Air Static Press.</th>
                <th className="py-1 px-0.5 border-r border-slate-700">Water Static Press.</th>
                <th className="py-1 px-0.5 border-r border-slate-700">Air Static Press.</th>
                <th className="py-1 px-0.5 border-r border-slate-700">Water Static Press.</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({
                length: Math.max(16, report.sixMonthLog?.rows?.length || 0),
              }).map((_, idx) => {
                const row = report.sixMonthLog?.rows?.[idx];
                return (
                  <tr key={idx} className="border-b border-slate-700 h-6">
                    <td className="px-1 border-r border-slate-700 bg-indigo-50/60 font-mono text-center">{row?.date || '\u00A0'}</td>
                    <td className="px-1 border-r border-slate-700 bg-indigo-50/60">{row?.inspector || '\u00A0'}</td>
                    <td className="px-1 border-r border-slate-700 bg-indigo-50/60 text-center">{row?.valvesSealed || '\u00A0'}</td>
                    <td className="px-1 border-r border-slate-700 bg-indigo-50/60 text-center">{row?.gauges || '\u00A0'}</td>
                    <td className="px-1 border-r border-slate-700 bg-indigo-50/60 text-center">{row?.alarmValveOk || '\u00A0'}</td>
                    <td className="px-1 border-r border-slate-700 bg-indigo-50/60 font-mono text-center">{row?.dryAirStatic || '\u00A0'}</td>
                    <td className="px-1 border-r border-slate-700 bg-indigo-50/60 font-mono text-center">{row?.dryWaterStatic || '\u00A0'}</td>
                    <td className="px-1 border-r border-slate-700 bg-indigo-50/60 font-mono text-center">{row?.preactionAirStatic || '\u00A0'}</td>
                    <td className="px-1 border-r border-slate-700 bg-indigo-50/60 font-mono text-center">{row?.preactionWaterStatic || '\u00A0'}</td>
                    <td className="px-1 border-r border-slate-700 bg-indigo-50/60 font-mono text-center">{row?.delugeWaterPressure || '\u00A0'}</td>
                    <td className="px-1 bg-indigo-50/60 font-mono text-center">{row?.noteRef || '\u00A0'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="space-y-1 text-[12px]">
            <div className="font-bold">Notes:</div>
            <div className="bg-indigo-50/80 min-h-[72px] p-2.5 whitespace-pre-wrap">
              {report.sixMonthLog?.notes || '\u00A0'}
            </div>
          </div>
        </div>
      );
    }

    // Variant Continuation Logs (Standpipe, Water Spray, Water Mist, Foam-Water)
    const tableConfig: Record<string, { title: string; key: string; cols: [string, string][] }[]> = {
      standpipe_prv_and_weekly: [
        {
          title: 'Hose Connection Reducing / Restricting Valves — Flow Test',
          key: 'standpipe_prv_flow',
          cols: [
            ['location', 'Location/Floor'],
            ['model', 'Model #'],
            ['staticInlet', 'Static In'],
            ['staticOutlet', 'Static Out'],
            ['flowInlet', 'Flow In'],
            ['flowOutlet', 'Flow Out'],
            ['flowGpm', 'Flow (gpm)'],
          ],
        },
        {
          title: 'Weekly 6-Month Valve Seal Log',
          key: 'standpipe_weekly_log',
          cols: [
            ['date', 'Date'],
            ['inspector', 'Inspector'],
            ['valvesSealed', 'Valves Sealed'],
            ['notes', 'Notes'],
          ],
        },
      ],
      water_spray_weekly: [
        {
          title: 'Water Spray 6-Month Weekly Log',
          key: 'water_spray_weekly_log',
          cols: [
            ['date', 'Date'],
            ['inspector', 'Inspector'],
            ['valvesSealed', 'Valves Sealed'],
            ['nozzlesOk', 'Nozzles OK'],
            ['alarmValveOk', 'Alarm OK'],
            ['delugeValveOk', 'Deluge OK'],
            ['notes', 'Notes'],
          ],
        },
      ],
      water_mist_weekly: [
        {
          title: 'Water Mist 6-Month Weekly Tank & Air Log',
          key: 'water_mist_weekly_log',
          cols: [
            ['date', 'Date'],
            ['inspector', 'Inspector'],
            ['waterLevel', 'Water Level'],
            ['airTankPressure', 'Air Tank Press.'],
            ['airCompressor', 'Air Compressor'],
            ['notes', 'Notes'],
          ],
        },
      ],
      foam_water_monthly: [
        {
          title: 'Foam-Water 1-Year Monthly Log',
          key: 'foam_water_monthly_log',
          cols: [
            ['date', 'Date'],
            ['inspector', 'Inspector'],
            ['fdc', 'FDC'],
            ['valvesLocked', 'Valves'],
            ['alarmDevices', 'Alarms'],
            ['waterPressure', 'Press.'],
            ['instructions', 'Instr.'],
            ['nozzles', 'Nozzles'],
            ['valves', 'Prop. Valves'],
            ['concTank', 'Conc. Tank'],
          ],
        },
      ],
    };

    const configs = tableConfig[meta.logVariant] || [];
    return (
      <div className="print-page-break pt-6 border-t-2 border-slate-300 space-y-5">
        <div className="text-center">
          <h2 className="text-[14px] font-bold tracking-tight text-slate-950 uppercase">
            {meta.printTitle} (Continued)
          </h2>
        </div>
        {configs.map((cfg) => {
          const rows = tables[cfg.key] || [];
          return (
            <div key={cfg.key} className="space-y-1.5">
              <div className="text-[12px] font-bold text-slate-900">{cfg.title}</div>
              <table className="w-full border-collapse border border-slate-700 text-[10px]">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-700 text-center">
                    {cfg.cols.map(([cKey, cLabel]) => (
                      <th key={cKey} className="p-1 border-r border-slate-700">{cLabel}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: Math.max(8, rows.length) }).map((_, i) => (
                    <tr key={i} className="border-b border-slate-400 h-6">
                      {cfg.cols.map(([cKey]) => (
                        <td key={cKey} className="p-1 border-r border-slate-400 bg-indigo-50/50 text-center">
                          {rows[i]?.[cKey] || '\u00A0'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Screen-only toolbar */}
      <div className="no-print bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToEditor}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Editor
          </button>
          {onOpenReportsLibrary && (
            <button
              type="button"
              onClick={onOpenReportsLibrary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              <Layers className="w-4 h-4" />
              All 21 Reports
            </button>
          )}
          <span className="text-xs text-slate-500">
            Standalone Report — <strong className="text-slate-800">{meta.shortTitle}</strong> · {meta.formCode} ·{' '}
            <span className="font-mono">{report.id.toUpperCase()}</span>
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {meta.layoutMode === 'checklist' && (
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setFilterBySelectedFreq(false)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  !filterBySelectedFreq
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                Complete Form
              </button>
              <button
                type="button"
                onClick={() => setFilterBySelectedFreq(true)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filterBySelectedFreq
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                Selected Frequencies
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onUpdateCompanyLogo && (
              <>
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUploadCompanyLogo}
                  className="hidden"
                />
                <div className="inline-flex items-center">
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    title="Upload or replace the company logo shown on the right side of the report header"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-300 hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 ${
                      companyLogoData ? 'rounded-l-lg border-r-0' : 'rounded-lg'
                    }`}
                  >
                    <ImagePlus className="w-4 h-4" />
                    {companyLogoData ? 'Change Company Logo' : 'Company Logo'}
                  </button>
                  {companyLogoData && (
                    <button
                      type="button"
                      onClick={() => onUpdateCompanyLogo('')}
                      title="Remove company logo"
                      className="px-2 py-2 text-xs text-slate-500 hover:text-red-600 bg-slate-100 border border-slate-300 rounded-r-lg hover:bg-red-50 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </>
            )}

            <button
              type="button"
              disabled={downloadingPdf}
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              {downloadingPdf ? 'Generating PDF...' : 'Save PDF'}
            </button>

            <button
              type="button"
              disabled={printingPdf}
              onClick={handlePrintReport}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4" />
              {printingPdf ? 'Preparing...' : 'Print'}
            </button>
          </div>
        </div>
      </div>

      {pdfNotice && (
        <div
          className={`no-print max-w-[880px] mx-auto px-4 py-2.5 border text-xs rounded-lg flex flex-wrap items-center justify-between gap-3 ${
            pdfNotice.isError
              ? 'bg-red-50 border-red-200 text-red-900'
              : 'bg-emerald-50 border-emerald-200 text-emerald-950'
          }`}
        >
          <span className="font-medium leading-relaxed break-all min-w-0 flex-1">
            {pdfNotice.message}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            {pdfNotice.blobUrl && (
              <a
                href={pdfNotice.blobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-white border border-emerald-300 text-emerald-900 rounded-md hover:bg-emerald-100 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3 h-3" />
                Open PDF
              </a>
            )}
            {pdfNotice.isPrintFallback && (
              <a
                href={window.location.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-[#0F243E] text-white rounded-md hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3 h-3" />
                Open App in Full Tab
              </a>
            )}
            <button
              type="button"
              onClick={() => updateBlobNotice(null)}
              title="Dismiss"
              className="p-1 rounded hover:bg-black/5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Printable Official Paper Sheet */}
      <div className="max-w-[880px] mx-auto overflow-x-auto">
        <div className="print-only-container w-[880px] relative bg-gradient-to-b from-white via-[#f8fbff] to-white border border-slate-300 shadow-sm box-border overflow-hidden pt-12 pb-12">
          {/* Lightened Official Report Stationery Background — Top Plate (feathers cleanly out) */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[1140px] pointer-events-none select-none opacity-36"
            style={{
              backgroundImage:
                "url('/assets/aistudio/Blueprint_Sprinkler_System_Report_Background_06f4a2be.png')",
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'top center',
              backgroundSize: '880px 1140px',
              maskImage: 'linear-gradient(to bottom, black 0%, black 70%, transparent 91%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, black 0%, black 70%, transparent 91%)',
            }}
          />
          {/* Lightened Official Report Stationery Background — Bottom Plate (feathers cleanly in) */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-0 h-[1140px] pointer-events-none select-none opacity-36"
            style={{
              backgroundImage:
                "url('/assets/aistudio/Blueprint_Sprinkler_System_Report_Background_06f4a2be.png')",
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'bottom center',
              backgroundSize: '880px 1140px',
              maskImage: 'linear-gradient(to top, black 0%, black 16%, transparent 38%)',
              WebkitMaskImage:
                'linear-gradient(to top, black 0%, black 16%, transparent 38%)',
            }}
          />
          {/* Seamless horizontal feather so center text reads crisply with zero hard vertical seam */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to right, rgba(255,255,255,0) 0px, rgba(255,255,255,0.16) 82px, rgba(255,255,255,0.58) 142px, rgba(255,255,255,0.44) 360px, rgba(255,255,255,0.36) 100%)',
            }}
          />

          <div
            id="printable-report-sheet"
            ref={sheetRef}
            className="relative z-10 w-[880px] box-border pl-[118px] pr-9 py-2 text-slate-900 space-y-5"
          >
            {/* Official Header */}
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-300">
              <div className="flex items-center shrink-0">
                <img
                  src="/assets/aistudio/Building_SuppressionLink_Shield_Logo_38c6baa7.png"
                  alt="Building SuppressionLink ITM Logo"
                  referrerPolicy="no-referrer"
                  className="h-32 sm:h-40 w-auto object-contain"
                />
              </div>
              <div className="text-center flex-1 min-w-0 px-2">
                <h1 className="text-[14.5px] font-bold tracking-tight text-slate-950 uppercase leading-snug break-words">
                  {meta.printTitle}
                </h1>
                <div className="text-[11px] text-slate-600 mt-0.5 break-words">
                  Building SuppressionLink ITM · {meta.formCode} ({meta.standardBadge}) · Report #{' '}
                  <span className="font-mono font-semibold text-slate-800">{report.id.toUpperCase()}</span>
                </div>
              </div>
              {companyLogoData ? (
                <div className="relative group flex items-center justify-end shrink-0">
                  <img
                    src={companyLogoData}
                    alt={companyLogoText || report.contractorName || 'Company Logo'}
                    onClick={onUpdateCompanyLogo ? () => logoInputRef.current?.click() : undefined}
                    title={onUpdateCompanyLogo ? 'Click to change company logo' : undefined}
                    className={`h-24 sm:h-28 max-w-[190px] w-auto object-contain ${
                      onUpdateCompanyLogo ? 'cursor-pointer' : ''
                    }`}
                  />
                  {onUpdateCompanyLogo && (
                    <button
                      type="button"
                      onClick={() => onUpdateCompanyLogo('')}
                      title="Remove company logo"
                      className="no-print opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-white border border-slate-300 shadow-sm flex items-center justify-center text-slate-500 hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ) : companyLogoText ? (
                <button
                  type="button"
                  disabled={!onUpdateCompanyLogo}
                  onClick={() => logoInputRef.current?.click()}
                  title={
                    onUpdateCompanyLogo
                      ? 'Click to upload your company logo image on the right side of the header'
                      : undefined
                  }
                  className="px-3 py-2 border border-slate-300 bg-white/85 rounded text-[11px] font-bold text-slate-700 shrink-0 max-w-[160px] truncate hover:border-blue-400 transition-colors"
                >
                  {companyLogoText}
                </button>
              ) : onUpdateCompanyLogo ? (
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  title="Upload company logo for the right side of the report header"
                  className="no-print shrink-0 w-36 h-20 border border-dashed border-slate-300 hover:border-blue-500 bg-white/75 hover:bg-blue-50/70 rounded-lg flex flex-col items-center justify-center gap-1 px-2 text-center text-slate-500 hover:text-blue-700 transition-colors"
                >
                  <ImagePlus className="w-4 h-4" />
                  <span className="text-[10px] font-semibold leading-tight">
                    Add Company Logo
                  </span>
                </button>
              ) : null}
            </div>

          {/* Property & Inspector Info Grid */}
          <div className="grid grid-cols-12 gap-x-5 gap-y-2 text-[12px]">
            <div className="col-span-7 flex items-center gap-2 min-w-0">
              <span className="font-bold w-36 shrink-0">Property Name:</span>
              <span className="flex-1 min-w-0 break-words bg-indigo-50/80 px-2 py-1 min-h-[26px] text-slate-900">
                {report.propertyName}
              </span>
            </div>
            <div className="col-span-5 flex items-center gap-2 min-w-0">
              <span className="font-bold w-24 shrink-0">Inspector:</span>
              <span className="flex-1 min-w-0 break-words bg-indigo-50/80 px-2 py-1 min-h-[26px] text-slate-900">
                {report.inspectorName}
              </span>
            </div>

            <div className="col-span-7 flex items-center gap-2 min-w-0">
              <span className="font-bold w-36 shrink-0">Property Address:</span>
              <span className="flex-1 min-w-0 break-words bg-indigo-50/80 px-2 py-1 min-h-[26px] text-slate-900">
                {report.propertyAddress}
              </span>
            </div>
            <div className="col-span-5 flex items-center gap-2 min-w-0">
              <span className="font-bold w-24 shrink-0">Contract No.:</span>
              <span className="flex-1 min-w-0 break-words bg-indigo-50/80 px-2 py-1 min-h-[26px] font-mono text-slate-900">
                {report.contractNo}
              </span>
            </div>

            <div className="col-span-7 flex items-center gap-2 min-w-0">
              <span className="font-bold w-36 shrink-0">Property Phone:</span>
              <span className="flex-1 min-w-0 break-words bg-indigo-50/80 px-2 py-1 min-h-[26px] text-slate-900">
                {report.propertyPhone}
              </span>
            </div>
            <div className="col-span-5 flex items-center gap-2 min-w-0">
              <span className="font-bold w-24 shrink-0">Date:</span>
              <span className="flex-1 min-w-0 break-words bg-indigo-50/80 px-2 py-1 min-h-[26px] font-mono text-slate-900">
                {report.inspectionDate}
              </span>
            </div>
          </div>

          {/* Inspection Frequency Checkboxes */}
          {meta.showFrequencySelector !== false && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 py-1.5 text-[12px]">
              <span className="font-bold w-36 shrink-0">Inspection Frequency:</span>
              {freqOptions.map((freq) => (
                <span key={freq} className="inline-flex items-center gap-1.5 font-semibold whitespace-nowrap">
                  <ReportCheckbox checked={report.frequencies.includes(freq)} />
                  <span>{freq}</span>
                </span>
              ))}
            </div>
          )}

        {/* General Sheet for Water Mist / Foam-Water */}
        {meta.hasGeneralSheet && renderGeneralSheetPrint()}

        {/* Checklist Body OR Specialized Form Body */}
        {meta.layoutMode === 'checklist' ? (
          <div className="space-y-4">
            {sections.map((section) => (
              <div key={section.id} className="space-y-2">
                {section.subsections.map((sub, subIdx) => (
                  <div key={sub.id} className="print-avoid-break space-y-1">
                    {(subIdx === 0 || sub.title) && (
                      <div className="flex items-baseline gap-3 pt-1.5">
                        <div className="w-40 shrink-0 text-[12.5px] font-bold text-slate-950">
                          {subIdx === 0 ? section.title : ''}
                        </div>
                        {meta.hasActionColumn && (
                          <div className="w-20 shrink-0 text-[11px] font-bold text-slate-700 uppercase">
                            {subIdx === 0 ? 'Action' : ''}
                          </div>
                        )}
                        <div className="flex-1 text-[12.5px] font-bold text-slate-950">
                          {sub.title || ''}
                        </div>
                      </div>
                    )}

                    {sub.headerReadings && (
                      <div className="flex items-start gap-3 py-1 text-[12px]">
                        <div className="w-40 shrink-0" />
                        {meta.hasActionColumn && <div className="w-20 shrink-0" />}
                        <div
                          className={
                            sub.headerReadings.length > 2
                              ? 'flex-1 grid grid-cols-2 gap-x-6 gap-y-1.5'
                              : 'flex flex-wrap items-center gap-4'
                          }
                        >
                          {sub.headerReadings.map((r) => (
                            <span key={r.key} className="inline-flex items-center gap-2">
                              <span>{r.label}</span>
                              <span className="inline-block min-w-[56px] px-2 py-0.5 bg-indigo-50/80 border border-indigo-100 text-center font-mono text-[11px] tabular-nums">
                                {report.readings[r.key] || '\u00A0'}
                              </span>
                              {r.unitSuffix && (
                                <span className="text-[11px] text-slate-700">
                                  {r.unitSuffix}
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {sub.items.map((item) => (
                      <div key={item.id}>
                        {renderAnswerRow(
                          report.answers[item.id],
                          item.label,
                          item.actionLabel,
                          item.readings?.filter((r) => r.position === 'inline')
                        )}

                        {item.readings &&
                          item.readings.some((r) => r.position === 'below') && (
                            <div className="flex items-center gap-3 py-1 text-[12px]">
                              <div className="w-40 shrink-0" />
                              {meta.hasActionColumn && <div className="w-20 shrink-0" />}
                              <div className="flex flex-wrap items-center gap-4">
                                {item.readings
                                  .filter((r) => r.position === 'below')
                                  .map((r) => (
                                    <span
                                      key={r.key}
                                      className="inline-flex items-center gap-2"
                                    >
                                      <span>{r.label}</span>
                                      <span className="inline-block min-w-[56px] px-2 py-0.5 bg-indigo-50/80 border border-indigo-100 text-center font-mono text-[11px] tabular-nums">
                                        {report.readings[r.key] || '\u00A0'}
                                      </span>
                                    </span>
                                  ))}
                              </div>
                            </div>
                          )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          renderSpecializedPrintBody()
        )}

        {/* Comments Box */}
        <div className="print-avoid-break pt-3 space-y-1.5">
          <div className="text-[12.5px] font-bold text-slate-950">Comments</div>
          <div className="border border-slate-900 min-h-[100px] p-3 text-[12px] whitespace-pre-wrap leading-relaxed">
            {report.comments || 'No additional comments recorded.'}
          </div>
        </div>

        {/* Signature & Contractor Block */}
        <div className="print-avoid-break pt-2 space-y-2 text-[12px]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 flex-1">
              <span className="whitespace-nowrap w-40 shrink-0">Signature:</span>
              <div className="flex-1 bg-indigo-50/80 px-3 py-1 min-h-[36px] flex items-center">
                {report.signatureData.startsWith('data:image/') ? (
                  <img
                    src={report.signatureData}
                    alt="Inspector signature"
                    className="h-8 object-contain"
                  />
                ) : (
                  <span className="italic font-medium text-slate-900">
                    {report.signatureData}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 w-56">
              <span className="whitespace-nowrap">Date:</span>
              <span className="flex-1 bg-indigo-50/80 px-2 py-1.5 min-h-[30px] font-mono">
                {report.signatureDate}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 max-w-xl">
            <span className="whitespace-nowrap w-40 shrink-0">
              Contractor Name:
            </span>
            <span className="flex-1 bg-indigo-50/80 px-2 py-1 min-h-[26px]">
              {report.contractorName}
            </span>
          </div>

          <div className="flex items-center gap-2 max-w-xl">
            <span className="whitespace-nowrap w-40 shrink-0">
              Contractor Address:
            </span>
            <span className="flex-1 bg-indigo-50/80 px-2 py-1 min-h-[26px]">
              {report.contractorAddress}
            </span>
          </div>

          <div className="flex items-center gap-2 max-w-xl">
            <span className="whitespace-nowrap w-40 shrink-0">
              License/Certification No.:
            </span>
            <span className="flex-1 bg-indigo-50/80 px-2 py-1 min-h-[26px] font-mono">
              {report.licenseNo}
            </span>
          </div>
        </div>

        {meta.controllerNotice && (
          <div className="text-[10.5px] text-slate-700 border-t border-slate-300 pt-2">
            {meta.controllerNotice}
          </div>
        )}

        {/* Continuation Logs */}
        {renderContinuationSheet()}
          </div>
        </div>
      </div>
    </div>
  );
};
