import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { LogVariant } from '../../data/reportRegistry';
import { CustomFormData } from '../../types/itm';

interface VariantLogCardsProps {
  variant: LogVariant;
  customData?: CustomFormData;
  yearFallback: string;
  isLocked: boolean;
  onChange: (next: CustomFormData) => void;
}

type RowRecord = Record<string, string>;

export const VariantLogCards: React.FC<VariantLogCardsProps> = ({
  variant,
  customData,
  yearFallback,
  isLocked,
  onChange,
}) => {
  const fields = customData?.fields || {};
  const tables = customData?.tables || {};

  const setField = (k: string, v: string) => {
    if (isLocked) return;
    onChange({ fields: { ...fields, [k]: v }, tables });
  };

  const getRows = (tableKey: string, defaultCount = 6): RowRecord[] => {
    const existing = tables[tableKey];
    if (existing && existing.length > 0) return existing;
    return Array.from({ length: defaultCount }, () => ({}));
  };

  const updateCell = (
    tableKey: string,
    rowIdx: number,
    colKey: string,
    val: string,
    defaultCount = 6
  ) => {
    if (isLocked) return;
    const base = getRows(tableKey, defaultCount);
    const nextRows = base.map((r, i) => (i === rowIdx ? { ...r, [colKey]: val } : r));
    onChange({
      fields,
      tables: { ...tables, [tableKey]: nextRows },
    });
  };

  const addRow = (tableKey: string, defaultCount = 6) => {
    if (isLocked) return;
    const base = getRows(tableKey, defaultCount);
    if (base.length >= 32) return;
    onChange({
      fields,
      tables: { ...tables, [tableKey]: [...base, {}] },
    });
  };

  const removeRow = (tableKey: string, idx: number, defaultCount = 6) => {
    if (isLocked) return;
    const base = getRows(tableKey, defaultCount);
    if (base.length <= 1) return;
    onChange({
      fields,
      tables: { ...tables, [tableKey]: base.filter((_, i) => i !== idx) },
    });
  };

  const renderLogHeaderInputs = (prefix: string) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Year</label>
        <input
          type="text"
          disabled={isLocked}
          maxLength={16}
          value={fields[`${prefix}_year`] ?? yearFallback}
          onChange={(e) => setField(`${prefix}_year`, e.target.value)}
          className="w-full h-9 px-3 text-sm font-mono border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">System</label>
        <input
          type="text"
          disabled={isLocked}
          maxLength={120}
          value={fields[`${prefix}_system`] || ''}
          onChange={(e) => setField(`${prefix}_system`, e.target.value)}
          className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
        <input
          type="text"
          disabled={isLocked}
          maxLength={120}
          value={fields[`${prefix}_location`] || ''}
          onChange={(e) => setField(`${prefix}_location`, e.target.value)}
          className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
        />
      </div>
    </div>
  );

  if (variant === 'standpipe_prv_and_weekly') {
    const prvRows = getRows('standpipe_prv_flow', 6);
    const weeklyRows = getRows('standpipe_weekly_log', 6);

    return (
      <div className="space-y-6">
        {/* Page 28: Hose Connection Reducing/Restricting Valves Flow Test */}
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between gap-2">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase truncate">
              HOSE CONNECTION REDUCING / RESTRICTING VALVES — FLOW TEST (CONTINUED)
            </h2>
            {!isLocked && (
              <button
                type="button"
                onClick={() => addRow('standpipe_prv_flow', 6)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded whitespace-nowrap"
              >
                <Plus className="w-3 h-3" />
                Add Row
              </button>
            )}
          </div>
          <div className="p-4 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px] border border-slate-300">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                  <th rowSpan={2} className="py-2 px-2 border-r border-slate-300">Location/Floor</th>
                  <th rowSpan={2} className="py-2 px-2 border-r border-slate-300">Model #</th>
                  <th colSpan={2} className="py-1.5 px-2 border-r border-b border-slate-300">Static Pressure</th>
                  <th colSpan={2} className="py-1.5 px-2 border-r border-b border-slate-300">Flowing Pressure</th>
                  <th rowSpan={2} className="py-2 px-2 border-r border-slate-300">Flow (gpm)</th>
                  {!isLocked && <th rowSpan={2} className="w-10" />}
                </tr>
                <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                  <th className="py-1.5 px-2 border-r border-slate-300">Inlet</th>
                  <th className="py-1.5 px-2 border-r border-slate-300">Outlet</th>
                  <th className="py-1.5 px-2 border-r border-slate-300">Inlet</th>
                  <th className="py-1.5 px-2 border-r border-slate-300">Outlet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {prvRows.map((row, idx) => (
                  <tr key={idx}>
                    {['location', 'model', 'staticInlet', 'staticOutlet', 'flowInlet', 'flowOutlet', 'flowGpm'].map((col) => (
                      <td key={col} className="p-1 border-r border-slate-200">
                        <input
                          type="text"
                          disabled={isLocked}
                          maxLength={40}
                          value={row[col] || ''}
                          onChange={(e) => updateCell('standpipe_prv_flow', idx, col, e.target.value, 6)}
                          className={`w-full h-8 px-2 text-xs bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 ${
                            col === 'location' || col === 'model' ? '' : 'font-mono text-center tabular-nums'
                          }`}
                        />
                      </td>
                    ))}
                    {!isLocked && (
                      <td className="p-1 text-center">
                        <button
                          type="button"
                          onClick={() => removeRow('standpipe_prv_flow', idx, 6)}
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
        </section>

        {/* Page 29: 6-month weekly valve log */}
        <section id="six-month-log" className="scroll-mt-36 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between gap-2">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase truncate">
              WEEKLY 6-MONTH VALVE SEAL LOG (CONTINUED)
            </h2>
            {!isLocked && (
              <button
                type="button"
                onClick={() => addRow('standpipe_weekly_log', 6)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded whitespace-nowrap"
              >
                <Plus className="w-3 h-3" />
                Add Row
              </button>
            )}
          </div>
          <div className="p-5 space-y-4">
            {renderLogHeaderInputs('shlog')}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 space-y-1">
              <div className="font-bold text-slate-900">General</div>
              <div>1. If valves are sealed, note &ldquo;yes&rdquo; in this block. If any are not sealed, reseal and note &ldquo;resealed&rdquo; in this block.</div>
              <div>2. Record any notes about the system that the inspector believes to be significant.</div>
            </div>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                    <th className="py-2 px-2 border-r border-slate-300 w-32">Date</th>
                    <th className="py-2 px-2 border-r border-slate-300 w-40">Inspector</th>
                    <th className="py-2 px-2 border-r border-slate-300 w-36">Valves Sealed (1)</th>
                    <th className="py-2 px-2 border-r border-slate-300">Notes (2)</th>
                    {!isLocked && <th className="w-10" />}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {weeklyRows.map((row, idx) => (
                    <tr key={idx}>
                      {['date', 'inspector', 'valvesSealed', 'notes'].map((col) => (
                        <td key={col} className="p-1 border-r border-slate-200">
                          <input
                            type="text"
                            disabled={isLocked}
                            maxLength={120}
                            value={row[col] || ''}
                            onChange={(e) => updateCell('standpipe_weekly_log', idx, col, e.target.value, 6)}
                            className="w-full h-8 px-2 text-xs bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                        </td>
                      ))}
                      {!isLocked && (
                        <td className="p-1 text-center">
                          <button
                            type="button"
                            onClick={() => removeRow('standpipe_weekly_log', idx, 6)}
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
          </div>
        </section>
      </div>
    );
  }

  if (variant === 'water_spray_weekly') {
    const rows = getRows('water_spray_weekly_log', 6);
    return (
      <section id="six-month-log" className="scroll-mt-36 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between gap-2">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase truncate">
            WATER SPRAY 6-MONTH WEEKLY INSPECTION LOG (CONTINUED)
          </h2>
          {!isLocked && (
            <button
              type="button"
              onClick={() => addRow('water_spray_weekly_log', 6)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded whitespace-nowrap"
            >
              <Plus className="w-3 h-3" />
              Add Row
            </button>
          )}
        </div>
        <div className="p-5 space-y-4">
          {renderLogHeaderInputs('wslog')}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 space-y-0.5">
            <div className="font-bold text-slate-900">General</div>
            <div>1. If valves are sealed, note &ldquo;yes&rdquo; in this block. If any are not sealed, reseal and note &ldquo;resealed&rdquo; in this block.</div>
            <div>2. If all nozzles are in good condition and not blocked, note &ldquo;yes&rdquo; in block.</div>
            <div>3. Assure valve enclosure is maintained above 40°F (4°C).</div>
            <div>4. Assure deluge or preaction valve is free of damage, trim valves are in proper position, and electrical components are operational.</div>
            <div>5. Record any notes about the system that the inspector believes to be significant.</div>
          </div>
          <div className="overflow-x-auto border border-slate-300 rounded-lg">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                  <th className="py-2 px-2 border-r border-slate-300">Date</th>
                  <th className="py-2 px-2 border-r border-slate-300">Inspector</th>
                  <th className="py-2 px-2 border-r border-slate-300">Valves Sealed (1)</th>
                  <th className="py-2 px-2 border-r border-slate-300">Nozzles OK (2)</th>
                  <th className="py-2 px-2 border-r border-slate-300">Alarm Valve OK (3)</th>
                  <th className="py-2 px-2 border-r border-slate-300">Deluge Valve OK (4)</th>
                  <th className="py-2 px-2 border-r border-slate-300">Notes (5)</th>
                  {!isLocked && <th className="w-10" />}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {rows.map((row, idx) => (
                  <tr key={idx}>
                    {['date', 'inspector', 'valvesSealed', 'nozzlesOk', 'alarmValveOk', 'delugeValveOk', 'notes'].map((col) => (
                      <td key={col} className="p-1 border-r border-slate-200">
                        <input
                          type="text"
                          disabled={isLocked}
                          maxLength={100}
                          value={row[col] || ''}
                          onChange={(e) => updateCell('water_spray_weekly_log', idx, col, e.target.value, 6)}
                          className="w-full h-8 px-2 text-xs bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                      </td>
                    ))}
                    {!isLocked && (
                      <td className="p-1 text-center">
                        <button
                          type="button"
                          onClick={() => removeRow('water_spray_weekly_log', idx, 6)}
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
        </div>
      </section>
    );
  }

  if (variant === 'water_mist_weekly') {
    const rows = getRows('water_mist_weekly_log', 6);
    return (
      <section id="six-month-log" className="scroll-mt-36 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between gap-2">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase truncate">
            WATER MIST 6-MONTH WEEKLY TANK &amp; AIR LOG (CONTINUED)
          </h2>
          {!isLocked && (
            <button
              type="button"
              onClick={() => addRow('water_mist_weekly_log', 6)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded whitespace-nowrap"
            >
              <Plus className="w-3 h-3" />
              Add Row
            </button>
          )}
        </div>
        <div className="p-5 space-y-4">
          {renderLogHeaderInputs('wmlog')}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 space-y-0.5">
            <div className="font-bold text-slate-900">General (Y = Satisfactory, N = Unsatisfactory)</div>
            <div>1. Check that water tank is full if water level not supervised.</div>
            <div>2. Check air pressure gauge to confirm that adequate air pressure is being maintained.</div>
            <div>3. Check air pressure gauge to confirm that adequate air pressure is being maintained by the compressor.</div>
            <div>4. Record any notes about the system that the inspector believes to be significant.</div>
          </div>
          <div className="overflow-x-auto border border-slate-300 rounded-lg">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                  <th className="py-2 px-2 border-r border-slate-300">Date</th>
                  <th className="py-2 px-2 border-r border-slate-300">Inspector</th>
                  <th className="py-2 px-2 border-r border-slate-300">Water Level (1)</th>
                  <th className="py-2 px-2 border-r border-slate-300">Air Tank Pressure (2)</th>
                  <th className="py-2 px-2 border-r border-slate-300">Air Compressor (3)</th>
                  <th className="py-2 px-2 border-r border-slate-300">Notes (4)</th>
                  {!isLocked && <th className="w-10" />}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {rows.map((row, idx) => (
                  <tr key={idx}>
                    {['date', 'inspector', 'waterLevel', 'airTankPressure', 'airCompressor', 'notes'].map((col) => (
                      <td key={col} className="p-1 border-r border-slate-200">
                        <input
                          type="text"
                          disabled={isLocked}
                          maxLength={100}
                          value={row[col] || ''}
                          onChange={(e) => updateCell('water_mist_weekly_log', idx, col, e.target.value, 6)}
                          className="w-full h-8 px-2 text-xs bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                      </td>
                    ))}
                    {!isLocked && (
                      <td className="p-1 text-center">
                        <button
                          type="button"
                          onClick={() => removeRow('water_mist_weekly_log', idx, 6)}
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
        </div>
      </section>
    );
  }

  if (variant === 'foam_water_monthly') {
    const rows = getRows('foam_water_monthly_log', 12);
    return (
      <section id="six-month-log" className="scroll-mt-36 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between gap-2">
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase truncate">
            FOAM-WATER 1-YEAR MONTHLY INSPECTION LOG (CONTINUED)
          </h2>
          {!isLocked && (
            <button
              type="button"
              onClick={() => addRow('foam_water_monthly_log', 12)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded whitespace-nowrap"
            >
              <Plus className="w-3 h-3" />
              Add Row
            </button>
          )}
        </div>
        <div className="p-5 space-y-4">
          {renderLogHeaderInputs('fwlog')}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 space-y-0.5">
            <div className="font-bold text-slate-900">General (Y = Satisfactory, N = Unsatisfactory)</div>
            <div>1. FDC unobstructed &amp; good condition (&ldquo;OK&rdquo;). 2. Valves locked (&ldquo;yes&rdquo;/&ldquo;relocked&rdquo;). 3. Alarm devices secure (&ldquo;OK&rdquo;). 4. Record water pressure (investigate &ge;10% change).</div>
            <div>5. Operating instructions posted (&ldquo;OK&rdquo;). 6. Nozzles orientation/caps. 7. Proportioning system valves. 8. Foam concentrate tank full &amp; no corrosion.</div>
          </div>
          <div className="overflow-x-auto border border-slate-300 rounded-lg">
            <table className="w-full text-left border-collapse min-w-[960px]">
              <thead>
                <tr className="bg-slate-100 text-[11px] font-bold text-slate-800 border-b border-slate-300 text-center">
                  <th className="py-2 px-1.5 border-r border-slate-300">Date</th>
                  <th className="py-2 px-1.5 border-r border-slate-300">Inspector</th>
                  <th className="py-2 px-1.5 border-r border-slate-300">FDC (1)</th>
                  <th className="py-2 px-1.5 border-r border-slate-300">Valves Locked (2)</th>
                  <th className="py-2 px-1.5 border-r border-slate-300">Alarm Devices (3)</th>
                  <th className="py-2 px-1.5 border-r border-slate-300">Water Press. (4)</th>
                  <th className="py-2 px-1.5 border-r border-slate-300">Instr. Posted (5)</th>
                  <th className="py-2 px-1.5 border-r border-slate-300">Nozzles (6)</th>
                  <th className="py-2 px-1.5 border-r border-slate-300">Valves (7)</th>
                  <th className="py-2 px-1.5 border-r border-slate-300">Conc. Tank (8)</th>
                  {!isLocked && <th className="w-8" />}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {rows.map((row, idx) => (
                  <tr key={idx}>
                    {['date', 'inspector', 'fdc', 'valvesLocked', 'alarmDevices', 'waterPressure', 'instructions', 'nozzles', 'valves', 'concTank'].map((col) => (
                      <td key={col} className="p-1 border-r border-slate-200">
                        <input
                          type="text"
                          disabled={isLocked}
                          maxLength={40}
                          value={row[col] || ''}
                          onChange={(e) => updateCell('foam_water_monthly_log', idx, col, e.target.value, 12)}
                          className="w-full h-8 px-1.5 text-xs bg-indigo-50/40 rounded focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                      </td>
                    ))}
                    {!isLocked && (
                      <td className="p-1 text-center">
                        <button
                          type="button"
                          onClick={() => removeRow('foam_water_monthly_log', idx, 12)}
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
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Notes (9):</label>
            <textarea
              rows={3}
              disabled={isLocked}
              maxLength={600}
              value={fields.fwlog_notes || ''}
              onChange={(e) => setField('fwlog_notes', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>
      </section>
    );
  }

  return null;
};
