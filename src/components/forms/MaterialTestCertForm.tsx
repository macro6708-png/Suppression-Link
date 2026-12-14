import React from 'react';
import { Calculator, Plus, Trash2 } from 'lucide-react';
import { CustomFormData } from '../../types/itm';

interface MaterialTestCertFormProps {
  mode: 'cert_aboveground' | 'cert_underground';
  customData?: CustomFormData;
  propertyName: string;
  propertyAddress: string;
  inspectionDate: string;
  contractorName: string;
  isLocked: boolean;
  onChange: (next: CustomFormData) => void;
}

type RowRecord = Record<string, string>;

export const MaterialTestCertForm: React.FC<MaterialTestCertFormProps> = ({
  mode,
  customData,
  propertyName,
  propertyAddress,
  inspectionDate,
  contractorName,
  isLocked,
  onChange,
}) => {
  const fields = customData?.fields || {};
  const tables = customData?.tables || {};

  const setField = (key: string, val: string) => {
    if (isLocked) return;
    onChange({ fields: { ...fields, [key]: val }, tables });
  };

  const getRows = (tableKey: string, defaultRows: RowRecord[]): RowRecord[] => {
    const existing = tables[tableKey];
    if (existing && existing.length > 0) return existing;
    return defaultRows;
  };

  const updateCell = (
    tableKey: string,
    defaultRows: RowRecord[],
    rowIdx: number,
    colKey: string,
    val: string
  ) => {
    if (isLocked) return;
    const base = getRows(tableKey, defaultRows);
    const nextRows = base.map((r, i) => (i === rowIdx ? { ...r, [colKey]: val } : r));
    onChange({ fields, tables: { ...tables, [tableKey]: nextRows } });
  };

  const addRow = (tableKey: string, defaultRows: RowRecord[]) => {
    if (isLocked) return;
    const base = getRows(tableKey, defaultRows);
    if (base.length >= 16) return;
    onChange({ fields, tables: { ...tables, [tableKey]: [...base, {}] } });
  };

  const removeRow = (tableKey: string, defaultRows: RowRecord[], rowIdx: number) => {
    if (isLocked) return;
    const base = getRows(tableKey, defaultRows);
    if (base.length <= 1) return;
    onChange({
      fields,
      tables: { ...tables, [tableKey]: base.filter((_, i) => i !== rowIdx) },
    });
  };

  const renderYesNo = (key: string, label: string, options: readonly string[] = ['Yes', 'No']) => (
    <div className="flex flex-wrap items-center justify-between gap-2 py-2 border-b border-slate-100">
      <span className="text-xs font-medium text-slate-800 flex-1 min-w-[200px]">{label}</span>
      <div className="inline-flex items-center gap-1.5 shrink-0">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            disabled={isLocked}
            onClick={() => setField(key, opt)}
            className={`px-2.5 py-1 text-xs font-semibold rounded border transition-colors ${
              fields[key] === opt
                ? opt === 'No'
                  ? 'bg-red-600 text-white border-red-600'
                  : 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  const renderInput = (key: string, label: string, placeholder = '', maxLength = 120) => (
    <div>
      <label className="block text-xs font-semibold text-slate-700 mb-1">{label}</label>
      <input
        type="text"
        disabled={isLocked}
        maxLength={maxLength}
        value={fields[key] || ''}
        placeholder={placeholder}
        onChange={(e) => setField(key, e.target.value)}
        className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
      />
    </div>
  );

  if (mode === 'cert_underground') {
    const computeAllowableLeakage = () => {
      if (isLocked) return;
      const S = Number(fields.ug_pipe_length_ft) || 0;
      const D = Number(fields.ug_pipe_diam_in) || 0;
      const P = Number(fields.ug_avg_test_psi) || 0;
      if (S <= 0 || D <= 0 || P <= 0) return;
      const gph = (S * D * Math.sqrt(P)) / 148000;
      setField('ug_allowable_leakage_gph', gph.toFixed(3));
    };

    const toggleMulti = (key: string, item: string) => {
      if (isLocked) return;
      const curr = (fields[key] || '').split(',').map((s) => s.trim()).filter(Boolean);
      const next = curr.includes(item) ? curr.filter((x) => x !== item) : [...curr, item];
      setField(key, next.join(', '));
    };

    return (
      <div className="space-y-6">
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              UNDERGROUND PIPING PROCEDURE, PLANS &amp; INSTRUCTIONS
            </h2>
            <span className="text-[11px] text-slate-300">NFPA 24 / NFPA 25 (pp. 70–71)</span>
          </div>
          <div className="p-5 space-y-4">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600 leading-relaxed">
              Upon completion of work, inspection and tests shall be made by the contractor&apos;s representative and witnessed by an owner&apos;s representative. All defects shall be corrected and system left in service before contractor&apos;s personnel finally leave the job.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderInput('ug_plans_accepted_by', 'Plans accepted by approving authorities (names)')}
              {renderInput('ug_plans_address', 'Approving authority address')}
              {renderInput('ug_location', 'Location', propertyAddress)}
              {renderInput('ug_supplies_buildings', 'Supplies buildings', propertyName)}
            </div>
            <div className="space-y-1">
              {renderYesNo('ug_conforms_plans', 'Installation conforms to accepted plans')}
              {renderYesNo('ug_equipment_approved', 'Equipment used is approved')}
              {renderInput('ug_deviations', 'If no, state deviations')}
              {renderYesNo(
                'ug_person_instructed',
                'Has person in charge of fire equipment been instructed as to location of control valves and care and maintenance?'
              )}
              {renderYesNo(
                'ug_instructions_left',
                'Have copies of appropriate instructions and care and maintenance charts been left on premises?'
              )}
              {renderInput('ug_instructions_explain', 'If no, explain')}
            </div>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              UNDERGROUND PIPES, JOINTS &amp; HYDROSTATIC ALLOWANCE CALCULATOR
            </h2>
          </div>
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderInput('ug_pipe_types_class', 'Pipe types and class', 'e.g., Class 52 Ductile Iron / C900 PVC')}
              {renderInput('ug_joint_type', 'Type joint', 'e.g., Mechanical / Push-on')}
            </div>
            <div className="space-y-1">
              {renderYesNo('ug_pipe_conforms', 'Pipe conforms to standard')}
              {renderYesNo('ug_fittings_conform', 'Fittings conform to standard')}
              {renderYesNo(
                'ug_joints_anchored',
                'Joints needing anchorage clamped, strapped, or blocked in accordance with standard'
              )}
              {renderInput('ug_joints_explain', 'If no, explain')}
            </div>

            <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-lg space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold text-blue-950 uppercase">
                  Hydrostatic Testing Allowance Formula: L = (S × D × √P) / 148,000
                </div>
                {!isLocked && (
                  <button
                    type="button"
                    onClick={computeAllowableLeakage}
                    className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-md"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    Compute Allowable Leakage (gph)
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {renderInput('ug_pipe_length_ft', 'S: Pipe length (ft)', '500', 20)}
                {renderInput('ug_pipe_diam_in', 'D: Nominal diameter (in.)', '8', 20)}
                {renderInput('ug_avg_test_psi', 'P: Avg test pressure (psi)', '200', 20)}
                {renderInput('ug_allowable_leakage_gph', 'L: Allowable makeup (gal/hr)', '0.382', 20)}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              FLUSHING, HYDROSTATIC, LEAKAGE, BACKFLOW, HYDRANTS &amp; CONTROL VALVES
            </h2>
          </div>
          <div className="p-5 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-4 border border-slate-200 rounded-lg space-y-3">
                <h3 className="text-xs font-bold text-slate-900 uppercase">
                  New Underground Piping Flushing
                </h3>
                {renderYesNo('ug_flush_ug_ok', 'New underground piping flushed according to standard?')}
                {renderInput('ug_flush_ug_by', 'Flushed by (company)', contractorName)}
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-1">How flushing flow was obtained</div>
                  <div className="flex flex-wrap gap-2">
                    {['Public water', 'Tank or reservoir', 'Fire pump'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={isLocked}
                        onClick={() => toggleMulti('ug_flush_ug_source', opt)}
                        className={`px-2.5 py-1 text-xs font-medium rounded border ${
                          (fields.ug_flush_ug_source || '').includes(opt)
                            ? 'bg-[#0F243E] text-white border-[#0F243E]'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-1">Through what type opening</div>
                  <div className="flex flex-wrap gap-2">
                    {['Hydrant butt', 'Open pipe'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={isLocked}
                        onClick={() => toggleMulti('ug_flush_ug_opening', opt)}
                        className={`px-2.5 py-1 text-xs font-medium rounded border ${
                          (fields.ug_flush_ug_opening || '').includes(opt)
                            ? 'bg-[#0F243E] text-white border-[#0F243E]'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                {renderInput('ug_flush_ug_explain', 'If no, explain')}
              </div>

              <div className="p-4 border border-slate-200 rounded-lg space-y-3">
                <h3 className="text-xs font-bold text-slate-900 uppercase">
                  Lead-Ins Flushing
                </h3>
                {renderYesNo('ug_flush_lead_ok', 'Lead-ins flushed according to standard?')}
                {renderInput('ug_flush_lead_by', 'Flushed by (company)', contractorName)}
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-1">How flushing flow was obtained</div>
                  <div className="flex flex-wrap gap-2">
                    {['Public water', 'Tank or reservoir', 'Fire pump'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={isLocked}
                        onClick={() => toggleMulti('ug_flush_lead_source', opt)}
                        className={`px-2.5 py-1 text-xs font-medium rounded border ${
                          (fields.ug_flush_lead_source || '').includes(opt)
                            ? 'bg-[#0F243E] text-white border-[#0F243E]'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-1">Through what type opening</div>
                  <div className="flex flex-wrap gap-2">
                    {['Y connection to flange and spigot', 'Open pipe'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={isLocked}
                        onClick={() => toggleMulti('ug_flush_lead_opening', opt)}
                        className={`px-2.5 py-1 text-xs font-medium rounded border ${
                          (fields.ug_flush_lead_opening || '').includes(opt)
                            ? 'bg-[#0F243E] text-white border-[#0F243E]'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                {renderInput('ug_flush_lead_explain', 'If no, explain')}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {renderInput('ug_hydro_psi', 'Hydrostatic tested at (psi)', '200', 20)}
              {renderInput('ug_hydro_hours', 'Hydrostatic duration (hours)', '2', 20)}
              {renderInput('ug_leak_measured_psi', 'Leakage measured (psi / gal)', '', 32)}
              {renderInput('ug_leak_measured_hrs', 'Leakage test duration (hours)', '2', 20)}
            </div>

            <div className="space-y-1">
              {renderYesNo('ug_joints_covered', 'Joints covered during hydrostatic test?')}
              {renderYesNo('ug_backflow_forward_flow', 'Forward flow test of backflow preventer performed per 6.10.2.5.2?')}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {renderInput('ug_hydrants_qty', 'Hydrants: Number installed', '', 20)}
              {renderInput('ug_hydrants_type', 'Hydrants: Type and make', '')}
              {renderInput('ug_date_in_service', 'Date left in service', inspectionDate, 32)}
            </div>

            <div className="space-y-1">
              {renderYesNo('ug_hydrants_ok', 'Hydrants: All operate satisfactorily?')}
              {renderYesNo('ug_valves_wide_open', 'Water control valves left wide open?')}
              {renderInput('ug_valves_reason', 'If no, state reason')}
              {renderYesNo(
                'ug_hose_threads_ok',
                'Hose threads of FDC and hydrants interchangeable with local fire department?'
              )}
            </div>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              CERTIFICATE SIGNATURES &amp; ADDITIONAL EXPLANATION
            </h2>
          </div>
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderInput('cert_installing_contractor', 'Name of installing contractor', contractorName)}
            {renderInput('cert_witnessed_by', 'Tests witnessed by')}
            {renderInput('cert_owner_sig', 'For property owner (signed / name)')}
            {renderInput('cert_owner_title_date', 'Property owner title & date', inspectionDate)}
            {renderInput('cert_contractor_sig', 'For installing contractor (signed / name)')}
            {renderInput('cert_contractor_title_date', 'Contractor title & date', inspectionDate)}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Additional explanation and notes
              </label>
              <textarea
                rows={3}
                disabled={isLocked}
                maxLength={600}
                value={fields.cert_extra_notes || ''}
                onChange={(e) => setField('cert_extra_notes', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Aboveground Material & Test Certificate (pp. 67-69)
  const defaultSprinklers: RowRecord[] = [{}, {}, {}];
  const defaultAlarms: RowRecord[] = [{}, {}];
  const defaultDryOp: RowRecord[] = [
    { mode: 'Without Q.O.D.' },
    { mode: 'With Q.O.D.' },
  ];
  const defaultDelugeValves: RowRecord[] = [{}, {}];
  const defaultPrv: RowRecord[] = [{}, {}];

  const sprinklerRows = getRows('ag_sprinklers', defaultSprinklers);
  const alarmRows = getRows('ag_alarms', defaultAlarms);
  const dryOpRows = getRows('ag_dry_op', defaultDryOp);
  const delugeRows = getRows('ag_deluge_valves', defaultDelugeValves);
  const prvRows = getRows('ag_prv_test', defaultPrv);

  return (
    <div className="space-y-6">
      {/* Page 67 Part 1: Scope, Plans, Instructions */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            ABOVEGROUND PIPING — SCOPE, PLANS &amp; INSTRUCTIONS (P. 1 OF 3)
          </h2>
          <span className="text-[11px] text-slate-300">NFPA 13 / NFPA 25 (pp. 67–69)</span>
        </div>
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderYesNo('ag_new_install', 'New installation?')}
            {renderYesNo('ag_modification', 'Modification?')}
          </div>
          {renderInput('ag_scope_desc', 'Description of scope of work')}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderInput('ag_plans_accepted_by', 'Plans accepted by approving authorities (names)')}
            {renderInput('ag_plans_address', 'Approving authority address')}
            {renderInput('ag_location', 'Location of system', propertyAddress)}
            {renderInput('ag_supplies_buildings', 'Supplies buildings', propertyName)}
          </div>
          <div className="space-y-1">
            {renderYesNo('ag_conforms_plans', 'Installation conforms to accepted plans')}
            {renderYesNo('ag_equipment_approved', 'Equipment used is approved')}
            {renderInput('ag_deviations', 'If no, explain deviations')}
            {renderYesNo(
              'ag_person_instructed',
              'Has person in charge of fire equipment been instructed as to location of control valves and care & maintenance?'
            )}
            {renderYesNo('ag_inst_components', 'Instructions left: 1. System components instructions')}
            {renderYesNo('ag_inst_care', 'Instructions left: 2. Care and maintenance instructions')}
            {renderYesNo('ag_inst_nfpa25', 'Instructions left: 3. NFPA 25')}
          </div>
        </div>
      </section>

      {/* Page 67 Part 2: Sprinklers, Pipe & Fittings, Alarms, Dry Valve Test */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            SPRINKLERS, PIPE &amp; FITTINGS, ALARMS &amp; DRY PIPE OPERATING TEST
          </h2>
          {!isLocked && (
            <button
              type="button"
              onClick={() => addRow('ag_sprinklers', defaultSprinklers)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded"
            >
              <Plus className="w-3 h-3" />
              Add Sprinkler Row
            </button>
          )}
        </div>
        <div className="p-5 space-y-5">
          <div className="overflow-x-auto border border-slate-300 rounded-lg">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                  <th className="py-2 px-2 border-r border-slate-300">Make</th>
                  <th className="py-2 px-2 border-r border-slate-300">Model</th>
                  <th className="py-2 px-2 border-r border-slate-300">Year</th>
                  <th className="py-2 px-2 border-r border-slate-300">Orifice Size</th>
                  <th className="py-2 px-2 border-r border-slate-300">Quantity</th>
                  <th className="py-2 px-2 border-r border-slate-300">Temp. Rating</th>
                  {!isLocked && <th className="w-8" />}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {sprinklerRows.map((row, idx) => (
                  <tr key={idx}>
                    {['make', 'model', 'year', 'orifice', 'qty', 'temp'].map((col) => (
                      <td key={col} className="p-1 border-r border-slate-200">
                        <input
                          type="text"
                          disabled={isLocked}
                          maxLength={40}
                          value={row[col] || ''}
                          onChange={(e) => updateCell('ag_sprinklers', defaultSprinklers, idx, col, e.target.value)}
                          className="w-full h-8 px-2 text-xs bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                      </td>
                    ))}
                    {!isLocked && (
                      <td className="p-1 text-center">
                        <button
                          type="button"
                          onClick={() => removeRow('ag_sprinklers', defaultSprinklers, idx)}
                          className="p-1 text-slate-400 hover:text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderInput('ag_pipe_type', 'Type of pipe', 'e.g., Schedule 40 / 10 Black Steel, CPVC')}
            {renderInput('ag_fittings_type', 'Type of fittings', 'e.g., Grooved, Threaded, Welded')}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-slate-900 uppercase">Alarm Valve or Flow Indicator</h3>
              {!isLocked && (
                <button
                  type="button"
                  onClick={() => addRow('ag_alarms', defaultAlarms)}
                  className="text-xs font-semibold text-blue-700 hover:underline"
                >
                  + Add Alarm Device
                </button>
              )}
            </div>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                    <th className="py-2 px-2 border-r border-slate-300">Type</th>
                    <th className="py-2 px-2 border-r border-slate-300">Make</th>
                    <th className="py-2 px-2 border-r border-slate-300">Model</th>
                    <th className="py-2 px-2 border-r border-slate-300">Max Time (Min)</th>
                    <th className="py-2 px-2">Max Time (Sec)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {alarmRows.map((row, idx) => (
                    <tr key={idx}>
                      {['type', 'make', 'model', 'min', 'sec'].map((col) => (
                        <td key={col} className="p-1 border-r border-slate-200">
                          <input
                            type="text"
                            disabled={isLocked}
                            maxLength={40}
                            value={row[col] || ''}
                            onChange={(e) => updateCell('ag_alarms', defaultAlarms, idx, col, e.target.value)}
                            className="w-full h-8 px-2 text-xs bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase">Dry Pipe Operating Test</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {renderInput('ag_dry_make', 'Dry Valve Make')}
              {renderInput('ag_dry_model', 'Dry Valve Model')}
              {renderInput('ag_dry_serial', 'Dry Valve Serial No.')}
              {renderInput('ag_qod_make', 'Q.O.D. Make')}
              {renderInput('ag_qod_model', 'Q.O.D. Model')}
              {renderInput('ag_qod_serial', 'Q.O.D. Serial No.')}
            </div>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                    <th className="py-2 px-2 border-r border-slate-300">Test Condition</th>
                    <th className="py-2 px-1 border-r border-slate-300">Trip Min</th>
                    <th className="py-2 px-1 border-r border-slate-300">Trip Sec</th>
                    <th className="py-2 px-1 border-r border-slate-300">Water psi</th>
                    <th className="py-2 px-1 border-r border-slate-300">Air psi</th>
                    <th className="py-2 px-1 border-r border-slate-300">Trip Air psi</th>
                    <th className="py-2 px-1 border-r border-slate-300">Water Min</th>
                    <th className="py-2 px-1 border-r border-slate-300">Water Sec</th>
                    <th className="py-2 px-2">Alarm OK?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {dryOpRows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-2 px-2 font-semibold text-slate-800 border-r border-slate-200 whitespace-nowrap">
                        {row.mode || (idx === 0 ? 'Without Q.O.D.' : 'With Q.O.D.')}
                      </td>
                      {['tripMin', 'tripSec', 'waterPsi', 'airPsi', 'tripAirPsi', 'waterMin', 'waterSec', 'alarmOk'].map(
                        (col) => (
                          <td key={col} className="p-1 border-r border-slate-200">
                            <input
                              type="text"
                              disabled={isLocked}
                              maxLength={20}
                              value={row[col] || ''}
                              onChange={(e) => updateCell('ag_dry_op', defaultDryOp, idx, col, e.target.value)}
                              className="w-full h-8 px-1.5 text-xs font-mono text-center bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                            />
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Page 68: Deluge/Preaction, PRV, Backflow, Hydro/Pneumatic, Drain, Welding */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            DELUGE/PREACTION, PRV, HYDROSTATIC/PNEUMATIC, DRAIN &amp; WELDING TESTS (P. 2 OF 3)
          </h2>
        </div>
        <div className="p-5 space-y-5">
          <div className="flex flex-wrap items-center gap-3 pb-2 border-b border-slate-200">
            <span className="text-xs font-bold text-slate-800 uppercase">Deluge / Preaction Operation:</span>
            {['Pneumatic', 'Electric', 'Hydraulic'].map((op) => (
              <button
                key={op}
                type="button"
                disabled={isLocked}
                onClick={() => setField('ag_deluge_op_type', op)}
                className={`px-3 py-1 text-xs font-semibold rounded border ${
                  fields.ag_deluge_op_type === op
                    ? 'bg-[#0F243E] text-white border-[#0F243E]'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                {op}
              </button>
            ))}
          </div>

          <div className="space-y-1">
            {renderYesNo('ag_deluge_piping_sup', 'Piping supervised?')}
            {renderYesNo('ag_deluge_detect_sup', 'Detecting media supervised?')}
            {renderYesNo('ag_deluge_manual_trip', 'Does valve operate from manual trip, remote, or both?')}
            {renderYesNo('ag_deluge_accessible_test', 'Is there an accessible facility in each circuit for testing?')}
          </div>

          <div className="overflow-x-auto border border-slate-300 rounded-lg">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                  <th className="py-2 px-2 border-r border-slate-300">Make</th>
                  <th className="py-2 px-2 border-r border-slate-300">Model</th>
                  <th className="py-2 px-2 border-r border-slate-300">Supervision Loss Alarm (Yes/No)</th>
                  <th className="py-2 px-2 border-r border-slate-300">Operates Release (Yes/No)</th>
                  <th className="py-2 px-2 border-r border-slate-300">Max Time (Min)</th>
                  <th className="py-2 px-2">Max Time (Sec)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {delugeRows.map((row, idx) => (
                  <tr key={idx}>
                    {['make', 'model', 'supAlarm', 'opRelease', 'min', 'sec'].map((col) => (
                      <td key={col} className="p-1 border-r border-slate-200">
                        <input
                          type="text"
                          disabled={isLocked}
                          maxLength={40}
                          value={row[col] || ''}
                          onChange={(e) => updateCell('ag_deluge_valves', defaultDelugeValves, idx, col, e.target.value)}
                          className="w-full h-8 px-2 text-xs bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-slate-900 uppercase">Pressure-Reducing Valve Test</h3>
              {!isLocked && (
                <button
                  type="button"
                  onClick={() => addRow('ag_prv_test', defaultPrv)}
                  className="text-xs font-semibold text-blue-700 hover:underline"
                >
                  + Add PRV Row
                </button>
              )}
            </div>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-left border-collapse min-w-[740px]">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                    <th className="py-2 px-2 border-r border-slate-300">Location &amp; Floor</th>
                    <th className="py-2 px-2 border-r border-slate-300">Make &amp; Model</th>
                    <th className="py-2 px-2 border-r border-slate-300">Setting</th>
                    <th className="py-2 px-2 border-r border-slate-300">Static Inlet</th>
                    <th className="py-2 px-2 border-r border-slate-300">Static Outlet</th>
                    <th className="py-2 px-2 border-r border-slate-300">Resid. Inlet</th>
                    <th className="py-2 px-2 border-r border-slate-300">Resid. Outlet</th>
                    <th className="py-2 px-2">Flow (gpm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {prvRows.map((row, idx) => (
                    <tr key={idx}>
                      {['location', 'makeModel', 'setting', 'statIn', 'statOut', 'resIn', 'resOut', 'flowGpm'].map((col) => (
                        <td key={col} className="p-1 border-r border-slate-200">
                          <input
                            type="text"
                            disabled={isLocked}
                            maxLength={40}
                            value={row[col] || ''}
                            onChange={(e) => updateCell('ag_prv_test', defaultPrv, idx, col, e.target.value)}
                            className="w-full h-8 px-1.5 text-xs bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderInput('ag_backflow_means', 'Backflow forward flow test means used')}
            {renderInput('ag_hydro_psi', 'All piping hydrostatically tested at (psi)')}
            {renderInput('ag_hydro_hours', 'Hydrostatic duration (hours)', '2')}
            {renderInput('ag_hydro_reason', 'If hydrostatic not performed, state reason')}
            {renderInput('ag_drain_supply_psi', 'Drain test: Supply gauge reading (psi)')}
            {renderInput('ag_drain_residual_psi', 'Drain test: Residual pressure wide open (psi)')}
          </div>

          <div className="space-y-1">
            {renderYesNo('ag_backflow_demand', 'When means to test backflow opened, was system flow demand created?', ['Yes', 'N/A'])}
            {renderYesNo('ag_dry_pneumatic', 'Dry piping pneumatically tested (40 psi, ≤1.5 psi drop in 24 hrs)?')}
            {renderYesNo('ag_equip_operates', 'Equipment operates properly?')}
            {renderYesNo('ag_no_additives', 'Contractor certifies NO additives/corrosive chemicals/sodium silicate/brine used?')}
            {renderYesNo('ag_ug_flushed_cert', 'Underground mains flushed — verified by copy of Underground Certificate?')}
            {renderYesNo('ag_powder_fasteners', 'If powder-driven fasteners used in concrete, representative sample testing completed?')}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {renderInput('ag_blank_used', 'Blank testing gaskets: Number used', '', 20)}
            {renderInput('ag_blank_locations', 'Blank testing gaskets: Locations')}
            {renderInput('ag_blank_removed', 'Blank testing gaskets: Number removed', '', 20)}
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-200">
            {renderYesNo('ag_welding_piping', 'Welding piping performed?')}
            {renderYesNo('ag_welding_proc_cert', 'Certify welding procedures complied with AWS B2.1 / ASME Section IX?')}
            {renderYesNo('ag_welders_qual_cert', 'Certify all welding performed by qualified welders per AWS B2.1 / ASME IX?')}
            {renderYesNo('ag_welding_qc_cert', 'Certify welding conducted per documented QC procedure (discs retrieved, smooth openings, no cracks)?')}
          </div>
        </div>
      </section>

      {/* Page 69: Cutouts, Nameplate, Caps/Straps, Signatures */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            COMPLETION CHECKS &amp; DUAL SIGNATURES (P. 3 OF 3)
          </h2>
        </div>
        <div className="p-5 space-y-4">
          <div className="space-y-1">
            {renderYesNo('ag_cutouts_retrieved', 'Do you certify that you have a control feature to ensure all cutouts (discs) are retrieved?')}
            {renderYesNo('ag_hydraulic_nameplate', 'Hydraulic data nameplate provided?')}
            {renderYesNo('ag_caps_removed', 'Sprinkler contractor removed all caps and straps?')}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderInput('ag_date_in_service', 'Date left in service with all control valves open', inspectionDate, 32)}
            {renderInput('cert_installing_contractor', 'Name of sprinkler contractor', contractorName)}
            {renderInput('cert_witnessed_by', 'Tests witnessed by (contractor rep)')}
            {renderInput('cert_contractor_title_date', 'Witness Title & Date', inspectionDate)}
            {renderInput('cert_owner_sig', 'Property owner or authorized agent (signed / name)')}
            {renderInput('cert_owner_title_date', 'Owner / Agent Title & Date', inspectionDate)}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Additional explanations and notes
            </label>
            <textarea
              rows={3}
              disabled={isLocked}
              maxLength={600}
              value={fields.cert_extra_notes || ''}
              onChange={(e) => setField('cert_extra_notes', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
