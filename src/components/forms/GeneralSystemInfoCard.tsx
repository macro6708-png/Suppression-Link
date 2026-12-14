import React from 'react';
import { CustomFormData, ReportType } from '../../types/itm';

interface GeneralSystemInfoCardProps {
  reportType: ReportType;
  customData?: CustomFormData;
  isLocked: boolean;
  onChange: (next: CustomFormData) => void;
}

export const GeneralSystemInfoCard: React.FC<GeneralSystemInfoCardProps> = ({
  reportType,
  customData,
  isLocked,
  onChange,
}) => {
  const fields = customData?.fields || {};
  const tables = customData?.tables || {};

  const setField = (key: string, val: string) => {
    if (isLocked) return;
    onChange({
      fields: { ...fields, [key]: val },
      tables,
    });
  };

  const renderYesNo = (key: string, label: string) => (
    <div className="flex flex-wrap items-center justify-between gap-2 py-1.5 border-b border-slate-100">
      <span className="text-xs font-medium text-slate-800">{label}</span>
      <div className="inline-flex items-center gap-2">
        {(['Yes', 'No'] as const).map((opt) => (
          <button
            key={opt}
            type="button"
            disabled={isLocked}
            onClick={() => setField(key, opt)}
            className={`px-3 py-1 text-xs font-semibold rounded border transition-colors ${
              fields[key] === opt
                ? opt === 'Yes'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-red-600 text-white border-red-600'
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
    <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="bg-[#0F243E] text-white px-5 h-11 flex items-center justify-between">
        <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
          GENERAL SYSTEM INFORMATION ({reportType === 'foam_water' ? 'FOAM-WATER' : 'WATER MIST'})
        </h2>
      </div>

      <div className="p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">System</label>
            <input
              type="text"
              disabled={isLocked}
              maxLength={120}
              value={fields.gen_system || ''}
              onChange={(e) => setField('gen_system', e.target.value)}
              placeholder="System ID / Zone"
              className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
            <input
              type="text"
              disabled={isLocked}
              maxLength={120}
              value={fields.gen_location || ''}
              onChange={(e) => setField('gen_location', e.target.value)}
              placeholder="Room / Area"
              className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              System Designation
            </label>
            <input
              type="text"
              disabled={isLocked}
              maxLength={120}
              value={fields.gen_designation || ''}
              onChange={(e) => setField('gen_designation', e.target.value)}
              placeholder="Designation"
              className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Building</label>
            <input
              type="text"
              disabled={isLocked}
              maxLength={120}
              value={fields.gen_building || ''}
              onChange={(e) => setField('gen_building', e.target.value)}
              placeholder="Building name"
              className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Location of Control Valve
            </label>
            <input
              type="text"
              disabled={isLocked}
              maxLength={160}
              value={fields.gen_control_valve_loc || ''}
              onChange={(e) => setField('gen_control_valve_loc', e.target.value)}
              className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              What is hazard protected?
            </label>
            <input
              type="text"
              disabled={isLocked}
              maxLength={160}
              value={fields.gen_hazard || ''}
              onChange={(e) => setField('gen_hazard', e.target.value)}
              className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
          <div className="space-y-2">
            {renderYesNo('gen_modified', 'Has system been modified since last inspection?')}

            <div className="flex flex-wrap items-center justify-between gap-2 py-1.5 border-b border-slate-100">
              <span className="text-xs font-medium text-slate-800">How are valves supervised?</span>
              <div className="inline-flex items-center gap-1.5">
                {(['Sealed', 'Locked', 'Tamper switch'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={isLocked}
                    onClick={() => setField('gen_valve_supervision', opt)}
                    className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors ${
                      fields.gen_valve_supervision === opt
                        ? 'bg-[#0F243E] text-white border-[#0F243E]'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {renderYesNo('gen_valves_signs', 'Are valves identified with signs?')}
            {renderYesNo('gen_operating_inst', 'Are operating instructions present?')}
          </div>

          <div className="space-y-3">
            {reportType === 'water_mist' ? (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Detection System — When was the detection system last inspected?
                </label>
                <input
                  type="text"
                  disabled={isLocked}
                  maxLength={80}
                  value={fields.gen_detection_date || ''}
                  onChange={(e) => setField('gen_detection_date', e.target.value)}
                  placeholder="Date / Reference"
                  className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Fire Department Connections Location
                  </label>
                  <input
                    type="text"
                    disabled={isLocked}
                    maxLength={160}
                    value={fields.gen_fdc_location || ''}
                    onChange={(e) => setField('gen_fdc_location', e.target.value)}
                    className="w-full h-9 px-3 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
                  />
                </div>
                {renderYesNo('gen_fdc_signs', 'Are FDC identification signs provided?')}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                General Cover Sheet Notes
              </label>
              <textarea
                rows={2}
                disabled={isLocked}
                maxLength={600}
                value={fields.gen_notes || ''}
                onChange={(e) => setField('gen_notes', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
