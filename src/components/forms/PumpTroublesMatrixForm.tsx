import React from 'react';
import { CustomFormData } from '../../types/itm';

interface PumpTroublesMatrixFormProps {
  customData?: CustomFormData;
  isLocked: boolean;
  onChange: (next: CustomFormData) => void;
}

export const PUMP_TROUBLE_SYMPTOMS: { id: string; label: string }[] = [
  { id: 't1', label: 'Excessive leakage at stuffing box' },
  { id: 't2', label: 'Pump or driver overheats' },
  { id: 't3', label: 'Pump unit will not start' },
  { id: 't4', label: 'No water discharge' },
  { id: 't5', label: 'Pump is noisy or vibrates' },
  { id: 't6', label: 'Too much power required' },
  { id: 't7', label: 'Discharge pressure not constant for same gpm' },
  { id: 't8', label: 'Pump loses suction after starting' },
  { id: 't9', label: 'Insufficient water discharge' },
  { id: 't10', label: 'Discharge pressure too low for gpm discharge' },
];

export const PUMP_TROUBLE_CAUSES: {
  num: number;
  group: 'Suction' | 'Pump' | 'Driver and/or Pump' | 'Driver';
  label: string;
}[] = [
  { num: 1, group: 'Suction', label: 'Air drawn into suction connection through leak(s)' },
  { num: 2, group: 'Suction', label: 'Suction connection obstructed' },
  { num: 3, group: 'Suction', label: 'Air pocket in suction pipe' },
  { num: 4, group: 'Suction', label: 'Well collapsed or serious misalignment' },
  { num: 5, group: 'Pump', label: 'Stuffing box too tight or packing improperly installed, worn, defective, too tight, or incorrect type' },
  { num: 6, group: 'Pump', label: 'Water seal or pipe to seal obstructed' },
  { num: 7, group: 'Pump', label: 'Air leak into pump through stuffing boxes' },
  { num: 8, group: 'Pump', label: 'Impeller obstructed' },
  { num: 9, group: 'Pump', label: 'Wearing rings worn' },
  { num: 10, group: 'Pump', label: 'Impeller damaged' },
  { num: 11, group: 'Pump', label: 'Wrong diameter impeller' },
  { num: 12, group: 'Pump', label: 'Actual net head lower than rated' },
  { num: 13, group: 'Pump', label: 'Casing gasket defective, permitting internal leakage (single-stage and multistage pumps)' },
  { num: 14, group: 'Pump', label: 'Pressure gauge is on top of pump casing' },
  { num: 15, group: 'Pump', label: 'Incorrect impeller adjustment (vertical shaft turbine-type pump only)' },
  { num: 16, group: 'Pump', label: 'Impellers locked' },
  { num: 17, group: 'Pump', label: 'Pump is frozen' },
  { num: 18, group: 'Pump', label: 'Pump shaft or shaft sleeve scored, bent, or worn' },
  { num: 19, group: 'Pump', label: 'Pump not primed' },
  { num: 20, group: 'Pump', label: 'Seal ring improperly located in stuffing box, preventing water from entering space to form seal' },
  { num: 21, group: 'Driver and/or Pump', label: 'Excess bearing friction due to lack of lubrication, wear, dirt, rusting, failure, or improper installation' },
  { num: 22, group: 'Driver and/or Pump', label: 'Rotating element binds against stationary element' },
  { num: 23, group: 'Driver and/or Pump', label: 'Pump and driver misaligned' },
  { num: 24, group: 'Driver', label: 'Foundation not rigid' },
  { num: 25, group: 'Driver', label: 'Engine-cooling system obstructed' },
  { num: 26, group: 'Driver', label: 'Faulty driver' },
  { num: 27, group: 'Driver', label: 'Lack of lubrication' },
  { num: 28, group: 'Driver', label: 'Speed too low' },
  { num: 29, group: 'Driver', label: 'Wrong direction of rotation' },
  { num: 30, group: 'Driver', label: 'Speed too high' },
  { num: 31, group: 'Driver', label: 'Rated motor voltage different from line voltage' },
  { num: 32, group: 'Driver', label: 'Faulty electrical circuit, obstructed fuel system, obstructed steam pipe, or dead battery' },
];

export const PumpTroublesMatrixForm: React.FC<PumpTroublesMatrixFormProps> = ({
  customData,
  isLocked,
  onChange,
}) => {
  const fields = customData?.fields || {};
  const tables = customData?.tables || {};

  const setField = (k: string, v: string) => {
    if (isLocked) return;
    onChange({ fields: { ...fields, [k]: v }, tables });
  };

  const toggleCause = (symptomId: string, causeNum: number) => {
    if (isLocked) return;
    const key = `pt_${symptomId}`;
    const existing = (fields[key] || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const numStr = String(causeNum);
    const next = existing.includes(numStr)
      ? existing.filter((x) => x !== numStr)
      : [...existing, numStr].sort((a, b) => Number(a) - Number(b));
    setField(key, next.join(','));
  };

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            POSSIBLE CAUSES OF FIRE PUMP TROUBLES — DIAGNOSTIC MATRIX (P. 89)
          </h2>
          <span className="text-[11px] text-slate-300">Click cells to mark identified causes</span>
        </div>

        <div className="p-4 space-y-4">
          <div className="overflow-x-auto border border-slate-300 rounded-lg">
            <table className="w-full border-collapse text-[10.5px] min-w-[980px]">
              <thead>
                <tr className="bg-slate-100 text-slate-900 font-bold border-b border-slate-300 text-center">
                  <th className="py-2 px-3 text-left border-r border-slate-300 w-52">Fire Pump Troubles</th>
                  <th colSpan={4} className="py-1.5 border-r-2 border-slate-500">Suction (1–4)</th>
                  <th colSpan={16} className="py-1.5 border-r-2 border-slate-500">Pump (5–20)</th>
                  <th colSpan={3} className="py-1.5 border-r-2 border-slate-500">Driver/Pump (21–23)</th>
                  <th colSpan={9} className="py-1.5">Driver (24–32)</th>
                </tr>
                <tr className="bg-slate-50 text-slate-800 font-mono font-bold border-b border-slate-300 text-center">
                  <th className="py-1.5 px-3 text-left border-r border-slate-300 font-sans text-[10px] text-slate-500">
                    Symptom \ Cause #
                  </th>
                  {PUMP_TROUBLE_CAUSES.map((c) => (
                    <th
                      key={c.num}
                      title={`${c.group} #${c.num}: ${c.label}`}
                      className={`py-1 px-0.5 min-w-[24px] ${
                        c.num === 4 || c.num === 20 || c.num === 23
                          ? 'border-r-2 border-slate-500'
                          : 'border-r border-slate-200'
                      }`}
                    >
                      {c.num}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PUMP_TROUBLE_SYMPTOMS.map((sym) => {
                  const selectedSet = new Set(
                    (fields[`pt_${sym.id}`] || '')
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean)
                  );
                  return (
                    <tr key={sym.id} className="hover:bg-slate-50/70">
                      <td className="py-2 px-3 font-medium text-slate-900 border-r border-slate-300 text-xs">
                        {sym.label}
                      </td>
                      {PUMP_TROUBLE_CAUSES.map((c) => {
                        const active = selectedSet.has(String(c.num));
                        return (
                          <td
                            key={c.num}
                            className={`p-0 text-center ${
                              c.num === 4 || c.num === 20 || c.num === 23
                                ? 'border-r-2 border-slate-500'
                                : 'border-r border-slate-200'
                            }`}
                          >
                            <button
                              type="button"
                              disabled={isLocked}
                              title={`${sym.label} → #${c.num}: ${c.label}`}
                              onClick={() => toggleCause(sym.id, c.num)}
                              className={`w-full h-8 flex items-center justify-center text-xs font-bold transition-colors ${
                                active
                                  ? 'bg-[#0F243E] text-white'
                                  : 'bg-white text-transparent hover:bg-blue-50'
                              }`}
                            >
                              {active ? '✕' : '·'}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Numbered Cause Legend */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {(['Suction', 'Pump', 'Driver and/or Pump', 'Driver'] as const).map((grp) => (
              <div key={grp} className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                <div className="text-xs font-bold text-[#0F243E] uppercase border-b border-slate-200 pb-1">
                  {grp}
                </div>
                <ul className="space-y-1 text-[11px] text-slate-700 leading-snug">
                  {PUMP_TROUBLE_CAUSES.filter((c) => c.group === grp).map((c) => (
                    <li key={c.num}>
                      <strong className="font-mono text-slate-900 mr-1">{c.num}.</strong>
                      {c.label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Diagnostic Findings &amp; Corrective Action Notes
            </label>
            <textarea
              rows={3}
              disabled={isLocked}
              maxLength={600}
              value={fields.pt_diagnosis_notes || ''}
              onChange={(e) => setField('pt_diagnosis_notes', e.target.value)}
              placeholder="Summarize identified root causes and corrective repairs..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
