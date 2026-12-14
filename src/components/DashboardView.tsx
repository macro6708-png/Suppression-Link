import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  ClipboardCheck,
  FilePlus2,
  Printer,
  Search,
  Trash2,
} from 'lucide-react';
import {
  getReportMeta,
  REPORT_CATEGORIES,
  REPORT_METADATA,
} from '../data/reportRegistry';
import {
  DeficiencyRecord,
  InspectionReport,
  PropertyRecord,
  ReportType,
} from '../types/itm';

interface DashboardViewProps {
  inspections: InspectionReport[];
  properties: PropertyRecord[];
  deficiencies: DeficiencyRecord[];
  loading: boolean;
  isSignedIn: boolean;
  onNewInspection: (reportType?: ReportType) => void;
  onOpenInspection: (report: InspectionReport) => void;
  onPrintInspection: (report: InspectionReport) => void;
  onDeleteInspection: (report: InspectionReport) => void;
  onGoToDeficiencies: () => void;
  onGoToProperties: () => void;
  onOpenReportsLibrary: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  inspections,
  properties,
  deficiencies,
  loading,
  isSignedIn,
  onNewInspection,
  onOpenInspection,
  onPrintInspection,
  onDeleteInspection,
  onGoToDeficiencies,
  onGoToProperties,
  onOpenReportsLibrary,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'draft' | 'completed'>('all');
  const [newReportType, setNewReportType] = useState<ReportType>('wet');

  const openDeficiencies = useMemo(
    () => deficiencies.filter((d) => d.status === 'open'),
    [deficiencies]
  );

  const passRate = useMemo(() => {
    let totalYes = 0;
    let totalNo = 0;
    for (const r of inspections) {
      totalYes += r.yesCount;
      totalNo += r.noCount;
    }
    const denom = totalYes + totalNo;
    if (denom === 0) return '100%';
    return `${Math.round((totalYes / denom) * 100)}%`;
  }, [inspections]);

  const filteredInspections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inspections.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      const metaTitle = getReportMeta(item.reportType).title.toLowerCase();
      return (
        item.propertyName.toLowerCase().includes(q) ||
        item.inspectorName.toLowerCase().includes(q) ||
        item.contractNo.toLowerCase().includes(q) ||
        metaTitle.includes(q)
      );
    });
  }, [inspections, searchQuery, statusFilter]);

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-4 py-2 text-[11px] font-bold uppercase tracking-wide">
            Total ITM Reports
          </div>
          <div className="p-4">
            <div className="text-2xl font-bold text-slate-900 tabular-nums font-mono">
              {loading ? '—' : inspections.length}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {inspections.filter((i) => i.status === 'completed').length} finalized
              <span aria-hidden="true"> · </span>
              {inspections.filter((i) => i.status === 'draft').length} drafts
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onGoToDeficiencies}
          className="text-left bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden hover:border-slate-300 transition-colors"
        >
          <div className="bg-[#0F243E] text-white px-4 py-2 text-[11px] font-bold uppercase tracking-wide">
            Open Deficiencies
          </div>
          <div className="p-4">
            <div
              className={`text-2xl font-bold tabular-nums font-mono ${
                openDeficiencies.length > 0 ? 'text-red-600' : 'text-emerald-600'
              }`}
            >
              {loading ? '—' : openDeficiencies.length}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {openDeficiencies.filter((d) => d.severity === 'impairment').length} impairments
              <span aria-hidden="true"> · </span>
              {openDeficiencies.filter((d) => d.severity === 'critical').length} critical
            </div>
          </div>
        </button>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-4 py-2 text-[11px] font-bold uppercase tracking-wide">
            Checklist Pass Rate
          </div>
          <div className="p-4">
            <div className="text-2xl font-bold text-emerald-600 tabular-nums font-mono">
              {loading ? '—' : passRate}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Verified Yes vs. No responses
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onGoToProperties}
          className="text-left bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden hover:border-slate-300 transition-colors"
        >
          <div className="bg-[#0F243E] text-white px-4 py-2 text-[11px] font-bold uppercase tracking-wide">
            Directory Properties
          </div>
          <div className="p-4">
            <div className="text-2xl font-bold text-slate-900 tabular-nums font-mono">
              {loading ? '—' : properties.length}
            </div>
            <div className="mt-1 text-xs text-slate-500 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5" />
              All NFPA 25 systems &amp; contracts
            </div>
          </div>
        </button>
      </div>

      {/* Inspection History Ledger */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 py-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div>
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              INSPECTION REPORT HISTORY
            </h2>
            <p className="text-[11px] text-slate-300 mt-0.5">
              {isSignedIn
                ? 'Synced with your Building SuppressionLink cloud workspace'
                : 'Preview workspace — sign in with Google to persist reports across sessions'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 bg-[#1b3557] p-1 rounded-md border border-slate-600">
              <select
                aria-label="Choose NFPA 25 report form to start"
                value={newReportType}
                onChange={(e) => setNewReportType(e.target.value as ReportType)}
                className="bg-transparent text-white text-xs px-2 py-1 focus:outline-none max-w-[210px]"
              >
                {REPORT_CATEGORIES.map((cat) => (
                  <optgroup key={cat} label={cat} className="text-slate-900 bg-white">
                    {Object.values(REPORT_METADATA)
                      .filter((m) => m.category === cat)
                      .map((m) => (
                        <option key={m.id} value={m.id} className="text-slate-900 bg-white">
                          {m.shortTitle} ({m.formCode})
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
              <button
                type="button"
                onClick={() => onNewInspection(newReportType)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded whitespace-nowrap shrink-0"
              >
                <FilePlus2 className="w-3.5 h-3.5" />
                Start Form
              </button>
              <button
                type="button"
                onClick={onOpenReportsLibrary}
                className="px-2 py-1 text-[11px] font-medium text-blue-200 hover:text-white whitespace-nowrap shrink-0"
              >
                View All 21
              </button>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search property, form, contract..."
                className="pl-8 pr-3 py-1.5 text-xs border border-slate-600 rounded-md bg-[#1b3557] text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-400 w-56"
              />
            </div>

            <div className="flex items-center gap-1 p-0.5 bg-[#1b3557] rounded-md">
              {(['all', 'draft', 'completed'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    statusFilter === tab
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab === 'all' ? 'All' : tab === 'draft' ? 'Drafts' : 'Finalized'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="h-11 bg-slate-100 rounded-lg animate-pulse"
              />
            ))}
          </div>
        ) : filteredInspections.length === 0 ? (
          <div className="px-6 py-12 text-center space-y-3">
            <ClipboardCheck className="w-8 h-8 text-slate-400 mx-auto" />
            <div className="text-sm font-medium text-slate-900">
              No inspection reports match your view
            </div>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Select any of the 21 NFPA 25 2020 eForms above or start a new inspection report to record field data, deficiencies, and contractor sign-off.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNewInspection(newReportType)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FilePlus2 className="w-4 h-4" />
                New {getReportMeta(newReportType).shortTitle}
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-5">Property &amp; Report Form</th>
                  <th className="py-3 px-4">Inspector</th>
                  <th className="py-3 px-4">Contract / Date</th>
                  <th className="py-3 px-4 text-right">Yes / No / N/A</th>
                  <th className="py-3 px-4">State</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredInspections.map((report) => {
                  const meta = getReportMeta(report.reportType);
                  return (
                    <tr
                      key={report.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <button
                          type="button"
                          onClick={() => onOpenInspection(report)}
                          className="text-left group"
                        >
                          <div className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {report.propertyName}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            <span className="font-semibold text-slate-700">
                              {meta.shortTitle}
                            </span>
                            <span aria-hidden="true"> · </span>
                            <span className="font-mono text-slate-600">{report.id.toUpperCase()}</span>
                            {meta.showFrequencySelector && (
                              <>
                                <span aria-hidden="true"> · </span>
                                {report.frequencies.length > 0
                                  ? report.frequencies.join(' · ')
                                  : 'Full NFPA 25 Scope'}
                              </>
                            )}
                          </div>
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">
                        {report.inspectorName || 'Unassigned'}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600 tabular-nums">
                        <div>{report.contractNo || '—'}</div>
                        <div className="text-slate-400 mt-0.5">
                          {report.inspectionDate || '—'}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums">
                        {meta.layoutMode === 'checklist' ? (
                          <>
                            <span className="text-blue-700 font-semibold">
                              {report.yesCount}
                            </span>
                            <span className="text-slate-300 mx-1">/</span>
                            <span
                              className={
                                report.noCount > 0
                                  ? 'text-red-600 font-semibold'
                                  : 'text-slate-600'
                              }
                            >
                              {report.noCount}
                            </span>
                            <span className="text-slate-300 mx-1">/</span>
                            <span className="text-slate-500">{report.naCount}</span>
                          </>
                        ) : (
                          <span className="text-slate-500">Custom Form</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-semibold">
                        {report.status === 'completed' ? (
                          <span className="text-emerald-700">Finalized</span>
                        ) : (
                          <span className="text-amber-700">Draft</span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onOpenInspection(report)}
                            className="px-2.5 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors whitespace-nowrap shrink-0"
                          >
                            {report.status === 'completed' ? 'View' : 'Edit'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onPrintInspection(report)}
                            title="Open Official NFPA 25 Report"
                            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteInspection(report)}
                            title="Delete Report"
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Active Deficiencies Snapshot */}
      {openDeficiencies.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-5 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
                ACTIVE DEFICIENCY QUEUE
              </h2>
            </div>
            <button
              type="button"
              onClick={onGoToDeficiencies}
              className="text-xs font-medium text-blue-300 hover:text-white whitespace-nowrap shrink-0"
            >
              View All Deficiencies
            </button>
          </div>
          <div className="divide-y divide-slate-200">
            {openDeficiencies.slice(0, 4).map((def) => (
              <div
                key={def.id}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-0.5">
                  <div className="text-sm font-medium text-slate-900">
                    {def.itemLabel}
                  </div>
                  <div className="text-xs text-slate-500">
                    {def.propertyName}
                    <span aria-hidden="true"> · </span>
                    {def.sectionTitle}
                    {def.notes ? (
                      <>
                        <span aria-hidden="true"> · </span>
                        {def.notes}
                      </>
                    ) : null}
                  </div>
                </div>
                <div className="text-xs font-semibold shrink-0">
                  {def.severity === 'impairment' ? (
                    <span className="text-red-600">Impairment</span>
                  ) : def.severity === 'critical' ? (
                    <span className="text-amber-700">Critical Deficiency</span>
                  ) : (
                    <span className="text-slate-600">Non-Critical</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
