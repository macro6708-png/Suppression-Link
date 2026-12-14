import React from 'react';
import { Calculator } from 'lucide-react';
import { CustomFormData } from '../../types/itm';

interface FirePumpPerformanceFormProps {
  customData?: CustomFormData;
  propertyName: string;
  propertyAddress: string;
  inspectionDate: string;
  contractorName: string;
  isLocked: boolean;
  onChange: (next: CustomFormData) => void;
}

export const PUMP_LOAD_STEPS = ['0%', '25%', '50%', '75%', '100%', '125%', '150%', '0% (2)', '100% (2)', '150% (2)'];

export const PumpPerformanceGraphSvg: React.FC<{
  rows: Record<string, string>[];
  ratedCapacity: number;
  ratedPressure: number;
}> = ({ rows, ratedCapacity, ratedPressure }) => {
  const maxFlow = Math.max(ratedCapacity > 0 ? Math.ceil(ratedCapacity * 1.65) : 1500, 1000);
  const maxPsi = 150;
  const w = 680;
  const h = 320;
  const padL = 54;
  const padR = 24;
  const padT = 20;
  const padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const qToX = (q: number) => {
    const clamped = Math.max(0, Math.min(q, maxFlow));
    return padL + (Math.pow(clamped, 1.85) / Math.pow(maxFlow, 1.85)) * plotW;
  };
  const pToY = (p: number) => {
    const clamped = Math.max(0, Math.min(p, maxPsi));
    return padT + plotH - (clamped / maxPsi) * plotH;
  };

  const points = rows
    .slice(0, 7)
    .map((r) => ({
      flow: Number(r.flowGpm) || 0,
      netPsi: Number(r.netPsi) || (Number(r.dischPsi) > 0 ? Number(r.dischPsi) - (Number(r.suctionPsi) || 0) : 0),
    }))
    .filter((pt) => pt.netPsi > 0 || pt.flow > 0)
    .sort((a, b) => a.flow - b.flow);

  const polyline = points.map((pt) => `${qToX(pt.flow).toFixed(1)},${pToY(pt.netPsi).toFixed(1)}`).join(' ');
  const psiTicks = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140];
  const flowTicks = [0, 0.25, 0.5, 0.75, 1.0, 1.25, 1.5].map((m) => Math.round((ratedCapacity > 0 ? ratedCapacity : 1000) * m));

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto bg-white border border-slate-300 rounded-lg">
      {psiTicks.map((p) => (
        <g key={p}>
          <line x1={padL} y1={pToY(p)} x2={w - padR} y2={pToY(p)} stroke="#cbd5e1" strokeWidth="0.7" />
          <text x={padL - 8} y={pToY(p) + 3.5} textAnchor="end" fontSize="9.5" fill="#334155">
            {p}
          </text>
        </g>
      ))}
      {flowTicks.map((q) => (
        <g key={q}>
          <line x1={qToX(q)} y1={padT} x2={qToX(q)} y2={padT + plotH} stroke="#cbd5e1" strokeWidth="0.7" />
          <text x={qToX(q)} y={padT + plotH + 14} textAnchor="middle" fontSize="9.5" fill="#334155">
            {q}
          </text>
        </g>
      ))}
      <rect x={padL} y={padT} width={plotW} height={plotH} fill="none" stroke="#0f172a" strokeWidth="1.2" />
      <text
        x={15}
        y={padT + plotH / 2}
        transform={`rotate(-90 15 ${padT + plotH / 2})`}
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="600"
        fill="#0f172a"
      >
        Net Pressure (psi)
      </text>
      <text x={padL + plotW / 2} y={h - 8} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0f172a">
        Flow — gal. per min (gpm) [N^1.85]
      </text>

      {/* Rated Operating Point Marker */}
      {ratedCapacity > 0 && ratedPressure > 0 && (
        <g>
          <circle cx={qToX(ratedCapacity)} cy={pToY(ratedPressure)} r="5" fill="none" stroke="#dc2626" strokeWidth="2" />
          <circle cx={qToX(ratedCapacity * 1.5)} cy={pToY(ratedPressure * 0.65)} r="4" fill="none" stroke="#d97706" strokeWidth="1.8" />
        </g>
      )}

      {points.length >= 2 && (
        <polyline fill="none" stroke="#2563eb" strokeWidth="2.4" points={polyline} />
      )}
      {points.map((pt, i) => (
        <circle key={i} cx={qToX(pt.flow)} cy={pToY(pt.netPsi)} r="4" fill="#0F243E" />
      ))}
    </svg>
  );
};

export const FirePumpPerformanceForm: React.FC<FirePumpPerformanceFormProps> = ({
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

  const setField = (k: string, v: string) => {
    if (isLocked) return;
    onChange({ fields: { ...fields, [k]: v }, tables });
  };

  const getRows = (tableKey: string, count: number): Record<string, string>[] => {
    const existing = tables[tableKey];
    if (existing && existing.length >= count) return existing.slice(0, count);
    return Array.from({ length: count }, (_, idx) => existing?.[idx] || {});
  };

  const setCell = (tableKey: string, count: number, rowIdx: number, colKey: string, val: string) => {
    if (isLocked) return;
    const base = getRows(tableKey, count);
    const nextRows = base.map((r, i) => (i === rowIdx ? { ...r, [colKey]: val } : r));
    onChange({ fields, tables: { ...tables, [tableKey]: nextRows } });
  };

  const singleRows = getRows('pump_single_load', 10);
  const elecRows = getRows('pump_elec_load', 10);
  const multiRows = getRows('pump_multi_load', 10);

  const computeFlowsAndNet = () => {
    if (isLocked) return;
    const d = Number(fields.pp_nozzle_size) || 2.5;
    const c = Number(fields.pp_nozzle_coeff) || 0.9;
    const nextRows = singleRows.map((row) => {
      const suc = Number(row.suctionPsi);
      const dis = Number(row.dischPsi);
      const netPsi =
        Number.isFinite(dis) && row.dischPsi !== ''
          ? String(Math.round((dis - (Number.isFinite(suc) ? suc : 0)) * 10) / 10)
          : row.netPsi || '';

      let totalFlow = 0;
      let anyPitot = false;
      for (const pk of ['p1', 'p2', 'p3', 'p4', 'p5', 'p6']) {
        const pv = Number(row[pk]);
        if (Number.isFinite(pv) && pv > 0) {
          anyPitot = true;
          totalFlow += 29.83 * c * d * d * Math.sqrt(pv);
        }
      }
      return {
        ...row,
        netPsi,
        flowGpm: anyPitot ? String(Math.round(totalFlow)) : row.flowGpm || '',
      };
    });
    onChange({ fields, tables: { ...tables, pump_single_load: nextRows } });
  };

  const renderField = (key: string, label: string, placeholder = '', maxLength = 100) => (
    <div>
      <label className="block text-[11px] font-semibold text-slate-700 mb-1">{label}</label>
      <input
        type="text"
        disabled={isLocked}
        maxLength={maxLength}
        value={fields[key] || ''}
        placeholder={placeholder}
        onChange={(e) => setField(key, e.target.value)}
        className="w-full h-8 px-2.5 text-xs border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
      />
    </div>
  );

  const renderCheckRow = (key: string, label: string, options: readonly string[] = ['Yes', 'No', 'N/A']) => (
    <div className="flex flex-wrap items-center justify-between gap-2 py-2 border-b border-slate-100">
      <span className="text-xs text-slate-800 flex-1 min-w-[240px]">{label}</span>
      <div className="inline-flex items-center gap-1.5 shrink-0">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            disabled={isLocked}
            onClick={() => setField(key, opt)}
            className={`px-2.5 py-0.5 text-[11px] font-semibold rounded border ${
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

  return (
    <div className="space-y-6">
      {/* Page 83: Contractor, Job & Nameplate Information */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            CONTRACTOR, JOB &amp; TEST METHOD (P. 1 OF 6)
          </h2>
          <span className="text-[11px] text-slate-300">NFPA 25 Chapter 8 / 14 (pp. 83–88)</span>
        </div>
        <div className="p-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {renderField('pp_contractor_name', 'Contractor Name', contractorName)}
            {renderField('pp_contractor_phone', 'Contractor Phone / Fax')}
            {renderField('pp_test_for', 'Test Performed For', propertyName)}
            {renderField('pp_test_location', 'Test Location', propertyAddress)}
            {renderField('pp_job_name', 'Job Name')}
            {renderField('pp_job_no', 'Job No.')}
            {renderField('pp_test_date', 'Test Date', inspectionDate, 32)}
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Test Method</label>
              <select
                disabled={isLocked}
                value={fields.pp_test_method || ''}
                onChange={(e) => setField('pp_test_method', e.target.value)}
                className="w-full h-8 px-2 text-xs border border-slate-300 rounded-md bg-white focus:outline-none focus:border-blue-600"
              >
                <option value="">Select method...</option>
                <option value="Test header">Test header</option>
                <option value="Flow meter to drain or suction reservoir">Flow meter to drain or suction reservoir</option>
                <option value="Flowmeter back to suction (closed-loop metering)">Flowmeter back to suction (closed-loop metering)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
              <div className="text-xs font-bold text-slate-900 uppercase">Pump Nameplate</div>
              <div className="grid grid-cols-2 gap-2">
                {renderField('pp_pump_make', 'Make')}
                {renderField('pp_pump_model', 'Model')}
                {renderField('pp_pump_stages', 'Stages')}
                {renderField('pp_pump_coupling', 'Coupling')}
                {renderField('pp_pump_sn', 'Serial No.')}
                {renderField('pp_pump_imp_diam', 'Imp. Diam.')}
                {renderField('pp_pump_speed', 'Speed (RPM)')}
                {renderField('pp_pump_rated_cap', 'Rated Capacity (gpm)', '1000')}
                {renderField('pp_pump_rated_psi', 'Rated Pressure (psi)', '100')}
                {renderField('pp_water_supply', 'Water Supply Type')}
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
              <div className="text-xs font-bold text-slate-900 uppercase">Motor / Driver Nameplate</div>
              <div className="grid grid-cols-2 gap-2">
                {renderField('pp_motor_make', 'Make')}
                {renderField('pp_motor_sn', 'Serial No.')}
                {renderField('pp_motor_volts', 'Volts')}
                {renderField('pp_motor_amps', 'Amps')}
                {renderField('pp_motor_frame', 'Frame')}
                {renderField('pp_motor_speed', 'Speed (RPM)')}
                {renderField('pp_motor_hp', 'HP')}
              </div>
              <div className="pt-2 text-xs font-bold text-slate-900 uppercase border-t border-slate-200">
                Pump Controller Nameplate
              </div>
              <div className="grid grid-cols-2 gap-2">
                {renderField('pp_ctrl_make', 'Make')}
                {renderField('pp_ctrl_model', 'Model')}
                {renderField('pp_ctrl_sn', 'Serial No.')}
                {renderField('pp_ctrl_time_min', 'Time set (min)')}
                {renderField('pp_ctrl_on_psi', 'Turns on at (psi)')}
                {renderField('pp_ctrl_off_psi', 'Turns off at (psi)')}
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
              <div className="text-xs font-bold text-slate-900 uppercase">Pressure Maintenance (Jockey) Pump</div>
              <div className="grid grid-cols-2 gap-2">
                {renderField('pp_jock_make', 'Make')}
                {renderField('pp_jock_model', 'Model')}
                {renderField('pp_jock_sn', 'Serial No.')}
                {renderField('pp_jock_speed', 'Speed')}
                {renderField('pp_jock_hp', 'HP')}
                {renderField('pp_jock_volts', 'Volts')}
              </div>
              <div className="pt-2 text-xs font-bold text-slate-900 uppercase border-t border-slate-200">
                Jockey Pump Controller
              </div>
              <div className="grid grid-cols-2 gap-2">
                {renderField('pp_jctrl_make', 'Make')}
                {renderField('pp_jctrl_model', 'Model')}
                {renderField('pp_jctrl_sn', 'Serial No.')}
                {renderField('pp_jctrl_on_psi', 'Turns on at (psi)')}
                {renderField('pp_jctrl_off_psi', 'Turns off at (psi)')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Page 84 & 85: Flow Test A-E & Single Pump Load Table */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between gap-2">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            FLOW TEST CHECKS (A–E) &amp; SINGLE PUMP LOAD READINGS (PP. 2–3)
          </h2>
          {!isLocked && (
            <button
              type="button"
              onClick={computeFlowsAndNet}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-md"
            >
              <Calculator className="w-3.5 h-3.5" />
              Compute Net PSI &amp; GPM
            </button>
          )}
        </div>
        <div className="p-5 space-y-4">
          <div className="space-y-1">
            {renderCheckRow('pp_q_a', 'A. Is a copy of the manufacturer’s certified pump test curve attached?', ['Yes', 'No'])}
            {renderCheckRow('pp_q_b', 'B. Test results compared to the manufacturer’s certified pump test curve?', ['Yes', 'No'])}
            {renderCheckRow('pp_q_c', 'C. Gauges and other test equipment calibrated?', ['Yes', 'No'])}
            {renderCheckRow('pp_q_d', 'D. No vibrations that could potentially damage any fire pump component?', ['Yes', 'No'])}
            {renderCheckRow('pp_q_e', 'E. The fire pump performed at all conditions without objectionable overheating of any component?', ['Yes', 'No'])}
          </div>

          <div className="flex flex-wrap items-end gap-4 p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <div className="w-40">{renderField('pp_nozzle_size', 'Nozzle size (in.)', '2.5', 20)}</div>
            <div className="w-40">{renderField('pp_nozzle_coeff', 'Nozzle coefficient (c)', '0.9', 20)}</div>
            <div className="flex items-center gap-2 pb-1">
              <span className="text-xs font-semibold text-slate-700">Pump is:</span>
              {['constant speed', 'variable speed'].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  disabled={isLocked}
                  onClick={() => setField('pp_speed_type', sp)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded border ${
                    fields.pp_speed_type === sp
                      ? 'bg-[#0F243E] text-white border-[#0F243E]'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-300 rounded-lg">
            <table className="w-full text-left border-collapse min-w-[1060px]">
              <thead>
                <tr className="bg-slate-100 text-[10.5px] font-bold text-slate-800 border-b border-slate-300 text-center">
                  <th className="py-2 px-2 border-r border-slate-300">Load</th>
                  <th className="py-2 px-1 border-r border-slate-300">RPM</th>
                  <th className="py-2 px-1 border-r border-slate-300">Suct. psi</th>
                  <th className="py-2 px-1 border-r border-slate-300">Disch. psi</th>
                  <th className="py-2 px-1 border-r border-slate-300">Net psi</th>
                  <th className="py-2 px-1 border-r border-slate-300">Vel. Adj Net</th>
                  <th className="py-2 px-1 border-r border-slate-300">RPM Adj Flow</th>
                  <th className="py-2 px-1 border-r border-slate-300">P1</th>
                  <th className="py-2 px-1 border-r border-slate-300">P2</th>
                  <th className="py-2 px-1 border-r border-slate-300">P3</th>
                  <th className="py-2 px-1 border-r border-slate-300">P4</th>
                  <th className="py-2 px-1 border-r border-slate-300">P5</th>
                  <th className="py-2 px-1 border-r border-slate-300">P6</th>
                  <th className="py-2 px-1 border-r border-slate-300">Flow (gpm)</th>
                  <th className="py-2 px-1 border-r border-slate-300">Oil psi</th>
                  <th className="py-2 px-1">Water °F</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {singleRows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-2 py-1 font-mono font-bold text-slate-700 border-r border-slate-200 whitespace-nowrap">
                      {PUMP_LOAD_STEPS[idx]}
                    </td>
                    {[
                      'rpm',
                      'suctionPsi',
                      'dischPsi',
                      'netPsi',
                      'velAdjNet',
                      'rpmAdjFlow',
                      'p1',
                      'p2',
                      'p3',
                      'p4',
                      'p5',
                      'p6',
                      'flowGpm',
                      'dieselOilPsi',
                      'dieselWaterTemp',
                    ].map((col) => (
                      <td key={col} className="p-0.5 border-r border-slate-200">
                        <input
                          type="text"
                          disabled={isLocked}
                          maxLength={12}
                          value={row[col] || ''}
                          onChange={(e) => setCell('pump_single_load', 10, idx, col, e.target.value)}
                          className="w-full h-7 px-1 text-[11px] font-mono text-center bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Page 86: Electric Motor Voltage/Amps & Questions G-O */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            ELECTRIC MOTOR READINGS &amp; DRIVER COMPLIANCE (G–O) (P. 4 OF 6)
          </h2>
        </div>
        <div className="p-5 space-y-5">
          <div className="overflow-x-auto border border-slate-300 rounded-lg">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                  <th rowSpan={2} className="py-1.5 px-2 border-r border-slate-300">Load</th>
                  <th colSpan={3} className="py-1 px-2 border-r border-b border-slate-300">Test Voltage</th>
                  <th colSpan={3} className="py-1 px-2 border-b border-slate-300">Amperes</th>
                </tr>
                <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                  <th className="py-1 px-2 border-r border-slate-300">L1-L2</th>
                  <th className="py-1 px-2 border-r border-slate-300">L2-L3</th>
                  <th className="py-1 px-2 border-r border-slate-300">L1-L3</th>
                  <th className="py-1 px-2 border-r border-slate-300">L1</th>
                  <th className="py-1 px-2 border-r border-slate-300">L2</th>
                  <th className="py-1 px-2">L3</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {elecRows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-2 py-1 font-mono font-bold text-slate-700 border-r border-slate-200">
                      {PUMP_LOAD_STEPS[idx]}
                    </td>
                    {['v12', 'v23', 'v13', 'a1', 'a2', 'a3'].map((col) => (
                      <td key={col} className="p-1 border-r border-slate-200">
                        <input
                          type="text"
                          disabled={isLocked}
                          maxLength={14}
                          value={row[col] || ''}
                          onChange={(e) => setCell('pump_elec_load', 10, idx, col, e.target.value)}
                          className="w-full h-7 px-1.5 text-xs font-mono text-center bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-1">
            {renderCheckRow('pp_q_g', 'G. Electric motors at rated V/Hz: ampere demand ≤ FLA × allowable service factor?')}
            {renderCheckRow('pp_q_h1', 'H1. Varying voltage: actual V × A ≤ rated FLA × rated V × service factor?')}
            {renderCheckRow('pp_q_h2', 'H2. Voltage always < 5% above rated voltage during test?')}
            {renderCheckRow('pp_q_h3', 'H3. Voltage always < 10% above rated voltage during test?')}
            {renderCheckRow('pp_q_i', 'I. Engine-driven units operated without signs of overload or stress?')}
            {renderCheckRow('pp_q_j', 'J. Engine overspeed emergency shutdown tested?')}
            {renderCheckRow('pp_q_k', 'K. Governor set to properly regulate engine speed at rated pump speed?')}
            {renderCheckRow('pp_q_l', 'L. Gear drive assembly operated without excessive noise, vibration, or heating?')}
            {renderCheckRow('pp_q_m', 'M. Fire pump started and brought up to rated speed under peak load without interruption?')}
            {renderCheckRow('pp_q_n', 'N. Fire pump performance equaled manufacturer’s factory curve within test accuracy limits?')}
            {renderCheckRow('pp_q_o', 'O. Electric motor pumps passed phase reversal test on normal and alternate power?')}
          </div>
        </div>
      </section>

      {/* Page 87 & 88: Multiple Pump, Transfer Switch, Final Checks & N^1.85 Curve */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            MULTIPLE PUMP, TRANSFER SWITCH, FINAL EVALUATION &amp; N^1.85 CURVE (PP. 5–6)
          </h2>
        </div>
        <div className="p-5 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-slate-700">
              Multiple Pump Operation (pumps required to operate):
            </span>
            {['in series', 'in parallel', 'N/A'].map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={isLocked}
                onClick={() => setField('pp_multi_mode', opt)}
                className={`px-3 py-1 text-xs font-semibold rounded border ${
                  fields.pp_multi_mode === opt
                    ? 'bg-[#0F243E] text-white border-[#0F243E]'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {fields.pp_multi_mode && fields.pp_multi_mode !== 'N/A' && (
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-slate-100 text-[10.5px] font-bold text-slate-800 border-b border-slate-300 text-center">
                    <th className="py-1.5 px-2 border-r border-slate-300">Load</th>
                    <th className="py-1.5 px-1 border-r border-slate-300">RPM</th>
                    <th className="py-1.5 px-1 border-r border-slate-300">Suction psi</th>
                    <th className="py-1.5 px-1 border-r border-slate-300">Disch. psi</th>
                    <th className="py-1.5 px-1 border-r border-slate-300">Net psi</th>
                    <th className="py-1.5 px-1 border-r border-slate-300">Pump Flow (gpm)</th>
                    <th className="py-1.5 px-1">Total Flow (gpm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {multiRows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="px-2 py-1 font-mono font-bold border-r border-slate-200">
                        {PUMP_LOAD_STEPS[idx]}
                      </td>
                      {['rpm', 'suctionPsi', 'dischPsi', 'netPsi', 'pumpFlowGpm', 'totalFlowGpm'].map((col) => (
                        <td key={col} className="p-0.5 border-r border-slate-200">
                          <input
                            type="text"
                            disabled={isLocked}
                            maxLength={14}
                            value={row[col] || ''}
                            onChange={(e) => setCell('pump_multi_load', 10, idx, col, e.target.value)}
                            className="w-full h-7 px-1.5 text-xs font-mono text-center bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="space-y-1">
            {renderCheckRow('pp_multi_curve_ok', 'Multiple Pump C. Did fire pump performance equal manufacturer’s factory curve during multiple test?')}
            {renderCheckRow('pp_ts_sim_fail', 'Transfer Switch: Simulate power failure while pump operating at peak load')}
            {renderCheckRow('pp_ts_xfer_alt', 'Transfer Switch: Power transferred to alternate power source')}
            {renderCheckRow('pp_ts_run_2min', 'Transfer Switch: Pump performed for 2 minutes on alternate power')}
            {renderCheckRow('pp_ts_reconnect', 'Transfer Switch: Pump reconnects to normal power source')}
            {renderCheckRow('pp_ts_alarms', 'Alarm indicating (visual and audible) functions correctly')}
            {renderCheckRow('pp_ts_screens', 'Suction screens inspected and cleared of any debris')}
            {renderCheckRow('pp_ts_ecm', 'ECM sensors (primary and redundant) function correctly')}
            {renderCheckRow('pp_final_room_temp', 'Pump room temperature control is functioning and maintained at appropriate temperatures')}
            {renderCheckRow('pp_final_alignment', 'Parallel and angular alignment of the pump verified')}
            {renderCheckRow('pp_final_100_flow', 'Fire pump supplies 100 percent of the rated flow')}
            {renderCheckRow('pp_final_95_curve', 'Net pressure at each flow point is at least 95% of manufacturer/original field curve')}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
            {renderField('pp_alt_voltage', 'Alt Power Voltage')}
            {renderField('pp_alt_amperage', 'Alt Power Amperage')}
            {renderField('pp_alt_rpm', 'Alt Power RPM')}
            {renderField('pp_alt_suction', 'Alt Power Suction (psi)')}
            {renderField('pp_alt_disch', 'Alt Power Discharge (psi)')}
          </div>

          <div className="space-y-2 pt-2">
            <div className="text-xs font-bold text-slate-900 uppercase">
              Hydraulic Performance Curve (N^1.85) — Plotted from Single Pump Load Readings
            </div>
            <PumpPerformanceGraphSvg
              rows={singleRows}
              ratedCapacity={Number(fields.pp_pump_rated_cap) || 1000}
              ratedPressure={Number(fields.pp_pump_rated_psi) || 100}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
