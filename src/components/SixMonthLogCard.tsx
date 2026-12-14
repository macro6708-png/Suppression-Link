import React from 'react';
import { Copy, Plus, Trash2 } from 'lucide-react';
import { createDefaultSixMonthLog, createEmptyValveLogRow } from '../data/nfpa25Catalog';
import { SixMonthLogData, ValveLogRow } from '../types/itm';

interface SixMonthLogCardProps {
  log: SixMonthLogData | undefined;
  propertyName: string;
  propertyAddress: string;
  inspectionDate: string;
  isLocked: boolean;
  onChange: (next: SixMonthLogData) => void;
}

const PRESSURE_KEYS: (keyof ValveLogRow)[] = [
  'dryAirStatic',
  'dryWaterStatic',
  'preactionAirStatic',
  'preactionWaterStatic',
  'delugeWaterPressure',
];

export const SixMonthLogCard: React.FC<SixMonthLogCardProps> = ({
  log,
  propertyName,
  propertyAddress,
  inspectionDate,
  isLocked,
  onChange,
}) => {
  const current: SixMonthLogData =
    log || createDefaultSixMonthLog(inspectionDate?.slice(0, 4) || '2026');

  const updateField = (
    field: 'period' | 'year' | 'system' | 'location' | 'notes',
    value: string
  ) => {
    if (isLocked) return;
    onChange({ ...current, [field]: value });
  };

  const updateRow = (idx: number, field: keyof ValveLogRow, value: string) => {
    if (isLocked) return;
    const nextRows = current.rows.map((r, i) =>
      i === idx ? { ...r, [field]: value } : r
    );
    onChange({ ...current, rows: nextRows });
  };

  const addRow = () => {
    if (isLocked || current.rows.length >= 32) return;
    onChange({
      ...current,
      rows: [...current.rows, createEmptyValveLogRow()],
    });
  };

  const removeRow = (idx: number) => {
    if (isLocked || current.rows.length <= 1) return;
    onChange({
      ...current,
      rows: current.rows.filter((_, i) => i !== idx),
    });
  };

  const prefillFromHeader = () => {
    if (isLocked) return;
    onChange({
      ...current,
      year: current.year || inspectionDate?.slice(0, 4) || '2026',
      system: current.system || `${propertyName || 'Wet Pipe System'} — Riser #1`,
      location: current.location || propertyAddress || '',
    });
  };

  // Detect >10% pressure loss vs previous non-empty numeric reading in the same column
  const hasTenPercentDrop = (rowIdx: number, col: keyof ValveLogRow): boolean => {
    const val = Number(current.rows[rowIdx]?.[col]);
    if (!Number.isFinite(val) || val <= 0) return false;
    for (let i = rowIdx - 1; i >= 0; i -= 1) {
      const prevVal = Number(current.rows[i]?.[col]);
      if (Number.isFinite(prevVal) && prevVal > 0) {
        return (prevVal - val) / prevVal > 0.1;
      }
    }
    return false;
  };

  return (
    <section
      id="six-month-log"
      className="scroll-mt-36 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden"
    >
      <div className="bg-[#0F243E] text-white px-5 h-12 flex items-center justify-between gap-3">
        <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase truncate">
          6-MONTH VALVE, GAUGE &amp; PRESSURE LOG (CONTINUED)
        </h2>

        {!isLocked && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={prefillFromHeader}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium bg-[#1b3557] hover:bg-blue-600 text-slate-200 hover:text-white rounded transition-colors whitespace-nowrap"
            >
              <Copy className="w-3 h-3" />
              Fill System Info
            </button>
            <button
              type="button"
              disabled={current.rows.length >= 32}
              onClick={addRow}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              <Plus className="w-3 h-3" />
              Add Row
            </button>
          </div>
        )}
      </div>

      <div className="p-5 space-y-4">
        {/* Top Metadata Fields */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              This form covers a 6-month period
            </label>
            <input
              type="text"
              disabled={isLocked}
              maxLength={80}
              value={current.period}
              onChange={(e) => updateField('period', e.target.value)}
              placeholder="e.g. Jan – Jun 2026"
              className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Year
            </label>
            <input
              type="text"
              disabled={isLocked}
              maxLength={16}
              value={current.year}
              onChange={(e) => updateField('year', e.target.value)}
              placeholder="2026"
              className="w-full h-9 px-3 text-sm font-mono border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
            />
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              System
            </label>
            <input
              type="text"
              disabled={isLocked}
              maxLength={120}
              value={current.system}
              onChange={(e) => updateField('system', e.target.value)}
              placeholder="e.g. Wet Pipe Riser #1"
              className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
            />
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Location
            </label>
            <input
              type="text"
              disabled={isLocked}
              maxLength={160}
              value={current.location}
              onChange={(e) => updateField('location', e.target.value)}
              placeholder="e.g. Main Riser Room"
              className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
            />
          </div>
        </div>

        {/* General Instructions */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700 space-y-1 leading-relaxed">
          <div className="font-bold text-slate-900">General</div>
          <div>
            1. If valves are sealed, note &ldquo;yes&rdquo; in this block. If any are not sealed, reseal and note &ldquo;resealed&rdquo; in this block.
          </div>
          <div>
            2. Gauges for dry, preaction, and deluge systems must be inspected for normal air and water pressures.
          </div>
          <div>
            3–6. Record pressure readings in psi (bar). A loss of more than 10% should be investigated.
          </div>
          <div>
            7. Record any notes about the system that the inspector believes to be significant. Place a number in the box and corresponding note in space provided below.
          </div>
        </div>

        {/* 11-Column Valve & Pressure Table */}
        <div className="overflow-x-auto border border-slate-300 rounded-lg">
          <table className="w-full text-left border-collapse min-w-[980px]">
            <thead>
              <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                <th rowSpan={2} className="py-2 px-2 border-r border-slate-300 align-bottom w-28">
                  Date
                </th>
                <th rowSpan={2} className="py-2 px-2 border-r border-slate-300 align-bottom w-28">
                  Inspector
                </th>
                <th rowSpan={2} className="py-2 px-2 border-r border-slate-300 align-bottom w-24">
                  Valves Sealed (1)
                </th>
                <th rowSpan={2} className="py-2 px-2 border-r border-slate-300 align-bottom w-20">
                  Gauges (2)
                </th>
                <th rowSpan={2} className="py-2 px-2 border-r border-slate-300 align-bottom w-24">
                  Alarm Valve OK (3)
                </th>
                <th colSpan={2} className="py-1.5 px-2 border-r border-b border-slate-300">
                  Dry Pipe Valve (4)
                </th>
                <th colSpan={2} className="py-1.5 px-2 border-r border-b border-slate-300">
                  Preaction Valve (5)
                </th>
                <th rowSpan={2} className="py-2 px-2 border-r border-slate-300 align-bottom w-28">
                  Deluge Valve Water Pressure (6)
                </th>
                <th rowSpan={2} className="py-2 px-2 border-r border-slate-300 align-bottom w-20">
                  Notes (7)
                </th>
                {!isLocked && (
                  <th rowSpan={2} className="py-2 px-1.5 align-bottom w-10">
                    <span className="sr-only">Delete</span>
                  </th>
                )}
              </tr>
              <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                <th className="py-1.5 px-2 border-r border-slate-300 w-24">
                  Air Static Press.
                </th>
                <th className="py-1.5 px-2 border-r border-slate-300 w-24">
                  Water Static Press.
                </th>
                <th className="py-1.5 px-2 border-r border-slate-300 w-24">
                  Air Static Press.
                </th>
                <th className="py-1.5 px-2 border-r border-slate-300 w-24">
                  Water Static Press.
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {current.rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70">
                  <td className="p-1 border-r border-slate-200">
                    <input
                      type="text"
                      disabled={isLocked}
                      maxLength={24}
                      value={row.date}
                      onChange={(e) => updateRow(idx, 'date', e.target.value)}
                      placeholder="MM/DD/YY"
                      className="w-full h-8 px-2 font-mono text-xs bg-indigo-50/50 rounded border border-transparent focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </td>
                  <td className="p-1 border-r border-slate-200">
                    <input
                      type="text"
                      disabled={isLocked}
                      maxLength={60}
                      value={row.inspector}
                      onChange={(e) => updateRow(idx, 'inspector', e.target.value)}
                      className="w-full h-8 px-2 text-xs bg-indigo-50/50 rounded border border-transparent focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </td>
                  <td className="p-1 border-r border-slate-200">
                    <input
                      type="text"
                      disabled={isLocked}
                      maxLength={24}
                      list="valves-sealed-options"
                      value={row.valvesSealed}
                      onChange={(e) => updateRow(idx, 'valvesSealed', e.target.value)}
                      placeholder="yes/resealed"
                      className="w-full h-8 px-2 text-xs bg-indigo-50/50 rounded border border-transparent focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </td>
                  <td className="p-1 border-r border-slate-200">
                    <input
                      type="text"
                      disabled={isLocked}
                      maxLength={24}
                      value={row.gauges}
                      onChange={(e) => updateRow(idx, 'gauges', e.target.value)}
                      className="w-full h-8 px-2 text-xs bg-indigo-50/50 rounded border border-transparent focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </td>
                  <td className="p-1 border-r border-slate-200">
                    <input
                      type="text"
                      disabled={isLocked}
                      maxLength={24}
                      value={row.alarmValveOk}
                      onChange={(e) => updateRow(idx, 'alarmValveOk', e.target.value)}
                      className="w-full h-8 px-2 text-xs bg-indigo-50/50 rounded border border-transparent focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </td>
                  {PRESSURE_KEYS.map((pKey) => {
                    const dropWarn = hasTenPercentDrop(idx, pKey);
                    return (
                      <td key={pKey} className="p-1 border-r border-slate-200">
                        <input
                          type="text"
                          disabled={isLocked}
                          maxLength={24}
                          value={row[pKey]}
                          onChange={(e) => updateRow(idx, pKey, e.target.value)}
                          title={
                            dropWarn
                              ? 'Pressure drop exceeds 10% compared to previous entry — investigate per NFPA 25'
                              : undefined
                          }
                          className={`w-full h-8 px-2 font-mono tabular-nums text-xs rounded border focus:bg-white focus:outline-none ${
                            dropWarn
                              ? 'bg-red-50 border-red-400 text-red-800 focus:border-red-600'
                              : 'bg-indigo-50/50 border-transparent focus:border-blue-600'
                          }`}
                        />
                      </td>
                    );
                  })}
                  <td className="p-1 border-r border-slate-200">
                    <input
                      type="text"
                      disabled={isLocked}
                      maxLength={24}
                      value={row.noteRef}
                      onChange={(e) => updateRow(idx, 'noteRef', e.target.value)}
                      className="w-full h-8 px-2 font-mono text-xs text-center bg-indigo-50/50 rounded border border-transparent focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </td>
                  {!isLocked && (
                    <td className="p-1 text-center">
                      <button
                        type="button"
                        disabled={current.rows.length <= 1}
                        onClick={() => removeRow(idx)}
                        className="p-1 text-slate-400 hover:text-red-600 disabled:opacity-30"
                        title="Remove row"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          <datalist id="valves-sealed-options">
            <option value="yes" />
            <option value="resealed" />
            <option value="no" />
            <option value="N/A" />
          </datalist>
        </div>

        {/* Notes Textarea */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Notes:
          </label>
          <textarea
            rows={3}
            disabled={isLocked}
            maxLength={2000}
            value={current.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            placeholder="Enter numbered notes matching column (7) references..."
            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-indigo-50/30 text-slate-900 focus:bg-white focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
          />
        </div>
      </div>
    </section>
  );
};
