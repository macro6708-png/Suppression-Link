import React, { useMemo, useState } from 'react';
import {
  FilePlus2,
  FileText,
  FolderOpen,
  Printer,
  Save,
  Search,
} from 'lucide-react';
import {
  REPORT_CATEGORIES,
  REPORT_METADATA,
} from '../data/reportRegistry';
import {
  InspectionReport,
  ReportCategory,
  ReportType,
} from '../types/itm';

interface ReportsLibraryViewProps {
  openReports: InspectionReport[];
  savedReports: InspectionReport[];
  activeReportId: string;
  savingReportId: string | null;
  onOpenReportType: (reportType: ReportType) => void;
  onNewReportOfType: (reportType: ReportType) => void;
  onSelectReport: (report: InspectionReport) => void;
  onSaveSpecificReport: (report: InspectionReport) => void;
  onPrintReportType: (reportType: ReportType) => void;
  onPrintSpecificReport: (report: InspectionReport) => void;
}

export const ReportsLibraryView: React.FC<ReportsLibraryViewProps> = ({
  openReports,
  savedReports,
  activeReportId,
  savingReportId,
  onOpenReportType,
  onNewReportOfType,
  onSelectReport,
  onSaveSpecificReport,
  onPrintReportType,
  onPrintSpecificReport,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ReportCategory>('All');
  const [search, setSearch] = useState('');

  const filteredCategories = useMemo(() => {
    if (selectedCategory === 'All') return REPORT_CATEGORIES;
    return REPORT_CATEGORIES.filter((c) => c === selectedCategory);
  }, [selectedCategory]);

  const q = search.trim().toLowerCase();

  return (
    <div className="space-y-6">
      {/* Top Library Header & Filter Strip */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h1 className="text-sm sm:text-base font-bold tracking-wide uppercase">
              STANDALONE NFPA 25 REPORTS (21 SEPARATE FORMS)
            </h1>
            <p className="text-xs text-slate-300 mt-0.5">
              Each report opens, saves, and prints as its own separate document with an independent Report #.
            </p>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter 21 separate reports..."
              className="pl-8 pr-3 py-1.5 text-xs border border-slate-600 rounded-lg bg-[#1b3557] text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-400 w-64"
            />
          </div>
        </div>

        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
              selectedCategory === 'All'
                ? 'bg-[#0F243E] text-white border-[#0F243E]'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
            }`}
          >
            All 21 Reports
          </button>
          {REPORT_CATEGORIES.map((cat) => {
            const count = Object.values(REPORT_METADATA).filter((m) => m.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Sections with Individual Report Cards */}
      {filteredCategories.map((category) => {
        const items = Object.values(REPORT_METADATA).filter((m) => {
          if (m.category !== category) return false;
          if (!q) return true;
          return (
            m.title.toLowerCase().includes(q) ||
            m.shortTitle.toLowerCase().includes(q) ||
            m.formCode.toLowerCase().includes(q) ||
            m.description.toLowerCase().includes(q)
          );
        });
        if (items.length === 0) return null;

        return (
          <section key={category} className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-300 pb-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F243E]">
                {category}
              </h2>
              <span className="text-[11px] font-mono text-slate-500">
                {items.length} standalone {items.length === 1 ? 'report' : 'reports'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {items.map((meta) => {
                const openForType = openReports.filter((r) => r.reportType === meta.id);
                const savedForType = savedReports.filter((r) => r.reportType === meta.id);
                const primaryOpen =
                  openForType.find((r) => r.id === activeReportId) || openForType[0] || null;
                const isActive = Boolean(primaryOpen && primaryOpen.id === activeReportId);
                const isSavingThis = Boolean(primaryOpen && savingReportId === primaryOpen.id);

                return (
                  <div
                    key={meta.id}
                    className={`bg-white border rounded-xl shadow-sm overflow-hidden flex flex-col justify-between transition-all ${
                      isActive ? 'border-blue-600 ring-2 ring-blue-600/15' : 'border-slate-200'
                    }`}
                  >
                    <div>
                      {/* Card Header */}
                      <div className="bg-[#0F243E] text-white px-4 py-2.5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="w-4 h-4 text-blue-300 shrink-0" />
                          <span className="text-xs font-bold truncate uppercase">
                            {meta.shortTitle}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono bg-[#1b3557] text-blue-100 px-2 py-0.5 rounded shrink-0">
                          {meta.formCode} · {meta.standardBadge}
                        </span>
                      </div>

                      {/* Card Body */}
                      <div className="p-4 space-y-2.5">
                        <div className="text-sm font-bold text-slate-900 leading-snug">
                          {meta.title}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {meta.description}
                        </p>

                        {/* Open / Saved Document Summary for this Report Type */}
                        <div className="pt-1 space-y-1.5">
                          {primaryOpen && (
                            <div className="px-2.5 py-1.5 bg-blue-50/70 border border-blue-200 rounded-lg text-[11px] flex items-center justify-between gap-2">
                              <span className="font-medium text-blue-900 truncate">
                                Open: <strong className="font-mono">{primaryOpen.id.toUpperCase()}</strong>
                                {primaryOpen.propertyName ? ` · ${primaryOpen.propertyName}` : ''}
                              </span>
                              <span className="text-[10px] font-semibold uppercase text-blue-700 shrink-0">
                                {primaryOpen.status === 'completed' ? 'Finalized' : 'Draft'}
                              </span>
                            </div>
                          )}

                          {savedForType.length > 0 && (
                            <div className="space-y-1">
                              <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                                Saved Reports ({savedForType.length})
                              </div>
                              <div className="space-y-1 max-h-24 overflow-y-auto">
                                {savedForType.slice(0, 3).map((sr) => (
                                  <div
                                    key={sr.id}
                                    className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded flex items-center justify-between gap-2 text-[11px]"
                                  >
                                    <button
                                      type="button"
                                      onClick={() => onSelectReport(sr)}
                                      className="truncate text-left font-medium text-slate-800 hover:text-blue-700"
                                    >
                                      {sr.propertyName || 'Untitled'} ·{' '}
                                      <span className="font-mono text-slate-500">{sr.inspectionDate}</span>
                                    </button>
                                    <div className="flex items-center gap-1 shrink-0">
                                      <button
                                        type="button"
                                        onClick={() => onSelectReport(sr)}
                                        className="px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 hover:bg-blue-50 rounded"
                                      >
                                        Open
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => onPrintSpecificReport(sr)}
                                        className="p-1 text-slate-600 hover:text-slate-900 hover:bg-slate-200 rounded"
                                        title="Print this saved report separately"
                                      >
                                        <Printer className="w-3 h-3" />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Individual Report Action Footer */}
                    <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenReportType(meta.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-[#0F243E] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
                        >
                          <FolderOpen className="w-3.5 h-3.5" />
                          {primaryOpen ? 'Open' : 'Open Form'}
                        </button>

                        <button
                          type="button"
                          onClick={() => onNewReportOfType(meta.id)}
                          title="Create another standalone report of this type"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                        >
                          <FilePlus2 className="w-3.5 h-3.5" />
                          New
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {primaryOpen && (
                          <button
                            type="button"
                            disabled={isSavingThis || primaryOpen.status === 'completed'}
                            onClick={() => onSaveSpecificReport(primaryOpen)}
                            title="Save this report separately"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap"
                          >
                            <Save className="w-3.5 h-3.5" />
                            {isSavingThis ? 'Saving...' : 'Save'}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onPrintReportType(meta.id)}
                          title="Print or Save PDF for this report separately"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          Print / PDF
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
