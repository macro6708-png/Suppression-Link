import React from 'react';
import { CustomFormData } from '../../types/itm';

interface HazardEvaluationFormProps {
  customData?: CustomFormData;
  isLocked: boolean;
  onChange: (next: CustomFormData) => void;
}

export const HAZARD_QUESTIONS: { key: string; text: string }[] = [
  { key: 'a', text: 'Are all sprinklers the correct type for their application?' },
  {
    key: 'b',
    text: 'Are the obstructions to sprinklers in all areas within acceptable limits for the specific types of sprinklers used?',
  },
  {
    key: 'c',
    text: 'Are hazards associated with all occupancy areas consistent with hazards typical for that occupancy hazard classification?',
  },
  {
    key: 'd',
    text: 'Are stockpiles of combustibles located within occupancy areas limited to appropriate heights?',
  },
  { key: 'e', text: 'Are miscellaneous and dedicated storage areas properly identified and managed?' },
  {
    key: 'f',
    text: 'Are all dedicated storage areas protected in accordance with the proper storage configuration and commodity classification?',
  },
  {
    key: 'g',
    text: 'Is the storage or use of flammable liquids, combustible liquids, or aerosol products in any area properly addressed?',
  },
  { key: 'h', text: 'Is all idle pallet storage properly protected?' },
  {
    key: 'i',
    text: 'Is there any presence of nitrate film, pyroxylin plastic, compressed or liquefied gas cylinders, liquid or solid oxidizers, or organic peroxide formulations except where specifically addressed by appropriate protection measures?',
  },
  { key: 'j', text: 'Are all sprinklers spaced appropriately for the hazard and the type of sprinkler?' },
  {
    key: 'k',
    text: 'Do the available sources of heat and cooling appear adequate for the type of system and temperature rating of sprinklers?',
  },
];

export const HazardEvaluationForm: React.FC<HazardEvaluationFormProps> = ({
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

  const getRows = (tableKey: string, count = 5): Record<string, string>[] => {
    const existing = tables[tableKey];
    if (existing && existing.length > 0) return existing;
    return Array.from({ length: count }, (): Record<string, string> => ({}));
  };

  const setCell = (tableKey: string, rowIdx: number, colKey: string, val: string) => {
    if (isLocked) return;
    const rows = getRows(tableKey, 5);
    const nextRows = rows.map((r, i) => (i === rowIdx ? { ...r, [colKey]: val } : r));
    onChange({ fields, tables: { ...tables, [tableKey]: nextRows } });
  };

  const sec1Rows = getRows('hazard_sec1', 5);
  const sec3Rows = getRows('hazard_sec3', 5);

  return (
    <div className="space-y-6">
      {/* Owner / Property Header */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            OWNER &amp; EVALUATED PROPERTY DETAILS
          </h2>
        </div>
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            ['he_owner', 'Owner'],
            ['he_owner_addr', "Owner's address"],
            ['he_prop', 'Property being evaluated'],
            ['he_prop_addr', 'Property address'],
          ].map(([k, label]) => (
            <div key={k}>
              <label className="block text-xs font-semibold text-slate-700 mb-1">{label}</label>
              <input
                type="text"
                disabled={isLocked}
                maxLength={160}
                value={fields[k] || ''}
                onChange={(e) => setField(k, e.target.value)}
                className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Section 1: Sprinklered Occupancy & Storage Hazards */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            SECTION 1. IDENTIFICATION OF SPRINKLERED OCCUPANCY AND STORAGE HAZARDS
          </h2>
        </div>
        <div className="p-4 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px] border border-slate-300">
            <thead>
              <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300">
                <th className="py-2 px-2 border-r border-slate-300 w-10 text-center">#</th>
                <th className="py-2 px-2 border-r border-slate-300">Area of Property</th>
                <th className="py-2 px-2 border-r border-slate-300">Type of System &amp; Sprinklers</th>
                <th className="py-2 px-2 border-r border-slate-300">Design Capability of System</th>
                <th className="py-2 px-2 border-r border-slate-300">Hazard Protected</th>
                <th className="py-2 px-2">Improvements Needed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {sec1Rows.map((row, idx) => (
                <tr key={idx}>
                  <td className="py-2 px-2 text-center font-mono font-bold text-slate-600 border-r border-slate-200">
                    {idx + 1}.
                  </td>
                  {['area', 'systemType', 'capability', 'hazard', 'improvements'].map((col) => (
                    <td key={col} className="p-1 border-r border-slate-200">
                      <input
                        type="text"
                        disabled={isLocked}
                        maxLength={120}
                        value={row[col] || ''}
                        onChange={(e) => setCell('hazard_sec1', idx, col, e.target.value)}
                        className="w-full h-8 px-2 text-xs bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Evaluation of Protection (a-k x Areas 1-5) */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            SECTION 2. EVALUATION OF PROTECTION (AREAS 1–5)
          </h2>
        </div>
        <div className="p-4 space-y-4 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px] border border-slate-300">
            <thead>
              <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300">
                <th className="py-2 px-3 border-r border-slate-300">Evaluation Criteria (yes / no / N/A / ?)</th>
                {[1, 2, 3, 4, 5].map((area) => (
                  <th key={area} className="py-2 px-2 border-r border-slate-300 text-center w-20">
                    Area {area}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {HAZARD_QUESTIONS.map((q) => (
                <tr key={q.key}>
                  <td className="py-2 px-3 border-r border-slate-200 text-slate-800">
                    <strong className="mr-1.5">{q.key}.</strong>
                    {q.text}
                  </td>
                  {[1, 2, 3, 4, 5].map((area) => {
                    const fKey = `he_q_${q.key}_${area}`;
                    return (
                      <td key={area} className="p-1 border-r border-slate-200 text-center">
                        <select
                          disabled={isLocked}
                          value={fields[fKey] || ''}
                          onChange={(e) => setField(fKey, e.target.value)}
                          className="w-full h-8 px-1 text-xs font-mono text-center bg-indigo-50/40 rounded border border-slate-200 focus:bg-white focus:border-blue-600 focus:outline-none"
                        >
                          <option value="">—</option>
                          <option value="yes">yes</option>
                          <option value="no">no</option>
                          <option value="N/A">N/A</option>
                          <option value="?">?</option>
                        </select>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Explanation of &ldquo;no&rdquo; and &ldquo;?&rdquo; answers (e.g. b2 — no — Obstructions...)
            </label>
            <textarea
              rows={3}
              disabled={isLocked}
              maxLength={600}
              value={fields.he_sec2_explanations || ''}
              onChange={(e) => setField('he_sec2_explanations', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>
      </section>

      {/* Section 3 & 4: Unsprinklered Areas & Water Supply Evaluation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              SECTION 3. EVALUATION OF UNSPRINKLERED AREAS
            </h2>
          </div>
          <div className="p-4 overflow-x-auto">
            <table className="w-full text-left border-collapse border border-slate-300">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300">
                  <th className="py-2 px-2 border-r border-slate-300 w-8 text-center">#</th>
                  <th className="py-2 px-2 border-r border-slate-300">Area Without Protection</th>
                  <th className="py-2 px-2 border-r border-slate-300">Basis of Lack of Protection</th>
                  <th className="py-2 px-2">Basis for Omission Under Codes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {sec3Rows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-2 px-2 text-center font-mono font-bold text-slate-600 border-r border-slate-200">
                      {idx + 1}.
                    </td>
                    {['area', 'lackBasis', 'codeBasis'].map((col) => (
                      <td key={col} className="p-1 border-r border-slate-200">
                        <input
                          type="text"
                          disabled={isLocked}
                          maxLength={120}
                          value={row[col] || ''}
                          onChange={(e) => setCell('hazard_sec3', idx, col, e.target.value)}
                          className="w-full h-8 px-2 text-xs bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              SECTION 4 &amp; 5. WATER SUPPLY &amp; EVALUATOR CERTIFICATION
            </h2>
          </div>
          <div className="p-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                If reduced residual pressure occurred, explain investigation results:
              </label>
              <textarea
                rows={2}
                disabled={isLocked}
                maxLength={600}
                value={fields.he_ws_investigation || ''}
                onChange={(e) => setField('he_ws_investigation', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Explain basis of continued acceptability of water supply or proposed improvements:
              </label>
              <textarea
                rows={2}
                disabled={isLocked}
                maxLength={600}
                value={fields.he_ws_acceptability || ''}
                onChange={(e) => setField('he_ws_acceptability', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Hazard evaluation completed? (All &ldquo;?&rdquo; resolved)
                </label>
                <select
                  disabled={isLocked}
                  value={fields.he_completed || ''}
                  onChange={(e) => setField('he_completed', e.target.value)}
                  className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
                >
                  <option value="">Select...</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Deficiencies in protection identified?
                </label>
                <select
                  disabled={isLocked}
                  value={fields.he_deficiencies_found || ''}
                  onChange={(e) => setField('he_deficiencies_found', e.target.value)}
                  className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
                >
                  <option value="">Select...</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
