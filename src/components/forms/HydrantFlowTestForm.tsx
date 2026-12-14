import React from 'react';
import { Calculator } from 'lucide-react';
import { CustomFormData } from '../../types/itm';

interface HydrantFlowTestFormProps {
  customData?: CustomFormData;
  inspectionDate: string;
  inspectorName: string;
  isLocked: boolean;
  onChange: (next: CustomFormData) => void;
}

export const HydrantFlowTestGraphSvg: React.FC<{
  staticPsi: number;
  residualPsi: number;
  flowGpm: number;
  scaleMult: number;
  location?: string;
  date?: string;
  time?: string;
  by?: string;
  elevation?: string;
  notes?: string;
}> = ({ staticPsi, residualPsi, flowGpm, scaleMult }) => {
  const mult = scaleMult > 0 ? scaleMult : 1;
  const maxFlow = 1000 * mult;
  const maxPsi = 130;

  // Map flow Q to x using Q^1.85 scaling (matching NFPA N^1.85 graph paper)
  const w = 680;
  const h = 320;
  const padL = 56;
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

  const flowTicks = [0, 200, 300, 400, 500, 600, 700, 800, 900, 1000].map((v) => v * mult);
  const psiTicks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130];

  const hasCurve = staticPsi > 0 && residualPsi >= 0 && flowGpm > 0 && staticPsi > residualPsi;
  const projected20Gpm =
    hasCurve && staticPsi > 20
      ? Math.round(flowGpm * Math.pow((staticPsi - 20) / (staticPsi - residualPsi), 0.54))
      : null;

  const x0 = qToX(0);
  const y0 = pToY(staticPsi);
  const x1 = qToX(flowGpm);
  const y1 = pToY(residualPsi);
  const x20 = projected20Gpm ? qToX(projected20Gpm) : null;
  const y20 = pToY(20);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto bg-white border border-slate-300 rounded-lg">
      {/* Horizontal PSI Gridlines */}
      {psiTicks.map((p) => (
        <g key={p}>
          <line
            x1={padL}
            y1={pToY(p)}
            x2={w - padR}
            y2={pToY(p)}
            stroke={p === 20 ? '#dc2626' : '#cbd5e1'}
            strokeWidth={p === 20 ? 1.2 : 0.7}
            strokeDasharray={p === 20 ? '4 3' : undefined}
          />
          <text x={padL - 8} y={pToY(p) + 3.5} textAnchor="end" fontSize="10" fill="#334155">
            {p}
          </text>
        </g>
      ))}

      {/* Vertical Flow^1.85 Gridlines */}
      {flowTicks.map((q) => (
        <g key={q}>
          <line
            x1={qToX(q)}
            y1={padT}
            x2={qToX(q)}
            y2={padT + plotH}
            stroke="#cbd5e1"
            strokeWidth={0.7}
          />
          <text x={qToX(q)} y={padT + plotH + 14} textAnchor="middle" fontSize="10" fill="#334155">
            {q}
          </text>
        </g>
      ))}

      {/* Axes */}
      <rect x={padL} y={padT} width={plotW} height={plotH} fill="none" stroke="#0f172a" strokeWidth="1.2" />
      <text
        x={16}
        y={padT + plotH / 2}
        transform={`rotate(-90 16 ${padT + plotH / 2})`}
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="#0f172a"
      >
        Pressure (psi)
      </text>
      <text x={padL + plotW / 2} y={h - 8} textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a">
        Flow — gallons per minute (Q^1.85 scale)
      </text>

      {/* Plotted Water Supply Line */}
      {hasCurve && (
        <g>
          <line
            x1={x0}
            y1={y0}
            x2={x20 !== null ? Math.min(w - padR, Math.max(x1, x20)) : x1}
            y2={x20 !== null ? y20 : y1}
            stroke="#2563eb"
            strokeWidth="2.4"
          />
          <circle cx={x0} cy={y0} r="4.5" fill="#0F243E" />
          <circle cx={x1} cy={y1} r="4.5" fill="#2563eb" />
          {x20 !== null && projected20Gpm !== null && (
            <>
              <circle cx={x20} cy={y20} r="4.5" fill="#dc2626" />
              <text x={Math.min(w - padR - 5, x20 + 6)} y={y20 - 6} fontSize="10" fontWeight="700" fill="#dc2626">
                {projected20Gpm} gpm @ 20 psi
              </text>
            </>
          )}
        </g>
      )}
    </svg>
  );
};

export const HydrantFlowTestForm: React.FC<HydrantFlowTestFormProps> = ({
  customData,
  inspectionDate,
  inspectorName,
  isLocked,
  onChange,
}) => {
  const fields = customData?.fields || {};
  const tables = customData?.tables || {};

  const setField = (k: string, v: string) => {
    if (isLocked) return;
    onChange({ fields: { ...fields, [k]: v }, tables });
  };

  const calculateFlow = () => {
    if (isLocked) return;
    const d = Number(fields.hf_nozzle_size) || 2.5;
    const c = Number(fields.hf_nozzle_coeff) || 0.9;
    const p = Number(fields.hf_pitot_psi) || 0;
    const s = Number(fields.hf_static_psi) || 0;
    const r = Number(fields.hf_residual_psi) || 0;

    if (p <= 0) return;
    const q = Math.round(29.83 * c * d * d * Math.sqrt(p));
    let projected = fields.hf_projected_gpm || '';
    if (s > r && s > 20) {
      projected = String(Math.round(q * Math.pow((s - 20) / (s - r), 0.54)));
    }
    onChange({
      fields: {
        ...fields,
        hf_graph_flow: String(q),
        hf_projected_gpm: projected,
      },
      tables,
    });
  };

  const staticNum = Number(fields.hf_static_psi) || 0;
  const residualNum = Number(fields.hf_residual_psi) || 0;
  const flowNum = Number(fields.hf_graph_flow) || Number(fields.hf_projected_gpm) || 0;
  const scaleMult = Number(fields.hf_graph_flow_mult) || 1;

  return (
    <div className="space-y-6">
      {/* Page 56: Field Readings */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-12 flex items-center justify-between gap-2">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            HYDRANT FLOW TEST MEASUREMENTS &amp; NFPA 291 PROJECTION
          </h2>
          {!isLocked && (
            <button
              type="button"
              onClick={calculateFlow}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors whitespace-nowrap"
            >
              <Calculator className="w-3.5 h-3.5" />
              Compute Q &amp; 20 psi Flow
            </button>
          )}
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            ['hf_tested_by', 'Tested by', inspectorName || ''],
            ['hf_time', 'Time', ''],
            ['hf_weather', 'Weather conditions', 'Clear, 68°F'],
            ['hf_location', 'Location of test', ''],
            ['hf_residual_loc', 'Residual hydrant location', ''],
            ['hf_residual_elev', 'Residual hydrant elevation', ''],
            ['hf_flow_loc', 'Flow hydrant(s) location', ''],
            ['hf_flow_elev', 'Flow hydrant(s) elevation', ''],
            ['hf_static_psi', 'Static pressure (residual hydrant, psi)', ''],
            ['hf_residual_psi', 'Residual pressure (residual hydrant, psi)', ''],
            ['hf_nozzle_size', 'Nozzle size (in. / mm)', '2.5'],
            ['hf_nozzle_coeff', 'Nozzle coefficient (c)', '0.9'],
            ['hf_pitot_psi', 'Pitot pressure(s) (psi)', ''],
            ['hf_graph_flow', 'Measured flow (gpm)', ''],
            ['hf_projected_gpm', 'Projected results (gpm @ 20 psi)', ''],
          ].map(([key, label, placeholder]) => (
            <div key={key}>
              <label className="block text-xs font-semibold text-slate-700 mb-1">{label}</label>
              <input
                type="text"
                disabled={isLocked}
                maxLength={120}
                value={fields[key] ?? ''}
                placeholder={placeholder}
                onChange={(e) => setField(key, e.target.value)}
                className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
          ))}
        </div>

        <div className="px-5 pb-5">
          <label className="block text-xs font-semibold text-slate-700 mb-1">Remarks</label>
          <textarea
            rows={3}
            disabled={isLocked}
            maxLength={600}
            value={fields.hf_remarks || ''}
            onChange={(e) => setField('hf_remarks', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
          />
        </div>
      </section>

      {/* Page 57: Location Map Schematic Notes */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            LOCATION MAP (N.T.S.) — LINE SIZES, DISTANCES, VALVES &amp; HYDRANT POSITIONS
          </h2>
        </div>
        <div className="p-5 space-y-3">
          <p className="text-xs text-slate-600">
            Show line sizes and distances, show valves and hydrant branch sizes, indicate north, show flow hydrants, and show location of static and residual hydrant.
          </p>
          <textarea
            rows={4}
            disabled={isLocked}
            maxLength={600}
            value={fields.hf_map_notes || ''}
            onChange={(e) => setField('hf_map_notes', e.target.value)}
            placeholder="Describe main loop diameter, north orientation, valve locations, distance between residual and flow hydrants..."
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
          />
        </div>
      </section>

      {/* Page 58: Hydraulic Graph Pressure vs Flow^1.85 */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between gap-2">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            HYDRAULIC GRAPH — PRESSURE VS. (FLOW)^1.85
          </h2>
          <div className="flex items-center gap-2 text-xs">
            <span>Flow Scale Multiplier:</span>
            <select
              disabled={isLocked}
              value={String(scaleMult)}
              onChange={(e) => setField('hf_graph_flow_mult', e.target.value)}
              className="bg-[#1b3557] text-white text-xs px-2 py-1 rounded border border-slate-500"
            >
              <option value="1">×1 (0–1,000 gpm)</option>
              <option value="2">×2 (0–2,000 gpm)</option>
              <option value="3">×3 (0–3,000 gpm)</option>
              <option value="5">×5 (0–5,000 gpm)</option>
            </select>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <HydrantFlowTestGraphSvg
            staticPsi={staticNum}
            residualPsi={residualNum}
            flowGpm={flowNum}
            scaleMult={scaleMult}
            location={fields.hf_location}
            date={inspectionDate}
            time={fields.hf_time}
            by={fields.hf_tested_by || inspectorName}
            elevation={fields.hf_residual_elev}
          />
        </div>
      </section>
    </div>
  );
};
