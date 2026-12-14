import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { DeficiencyRecord } from '../types/itm';

interface DeficienciesViewProps {
  deficiencies: DeficiencyRecord[];
  isSignedIn: boolean;
  onResolveDeficiency: (id: string, resolutionNotes: string) => Promise<void>;
}

export const DeficienciesView: React.FC<DeficienciesViewProps> = ({
  deficiencies,
  isSignedIn,
  onResolveDeficiency,
}) => {
  const [filter, setFilter] = useState<'open' | 'resolved' | 'all'>('open');
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [resolutionText, setResolutionText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const filtered = useMemo(() => {
    if (filter === 'all') return deficiencies;
    return deficiencies.filter((d) => d.status === filter);
  }, [deficiencies, filter]);

  const handleResolveSubmit = async (id: string) => {
    if (!isSignedIn) return;
    setSubmitting(true);
    try {
      await onResolveDeficiency(
        id,
        resolutionText.trim() || 'Corrective maintenance verified and closed.'
      );
      setResolvingId(null);
      setResolutionText('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              DEFICIENCY &amp; IMPAIRMENT TRACKER
            </h2>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Logged from any failed NFPA 25 checklist item or &gt;10% main drain pressure drop
            </p>
          </div>

          <div className="flex items-center gap-1 p-0.5 bg-[#1b3557] rounded-md self-start sm:self-auto">
            {(
              [
                ['open', 'Open'],
                ['resolved', 'Resolved'],
                ['all', 'All'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setFilter(val)}
                className={`px-3 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  filter === val
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="px-6 py-12 text-center space-y-2.5">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <div className="text-sm font-medium text-slate-900">
              No {filter === 'all' ? '' : filter} deficiencies found
            </div>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              When an inspector selects N on a checklist item or records a &gt;10% main drain variance, it appears here for remediation tracking.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filtered.map((def) => (
              <div key={def.id} className="p-5 space-y-3">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      {def.status === 'resolved' ? (
                        <span className="text-emerald-700">Resolved</span>
                      ) : def.severity === 'impairment' ? (
                        <span className="inline-flex items-center gap-1 text-red-600">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          Impairment
                        </span>
                      ) : def.severity === 'critical' ? (
                        <span className="inline-flex items-center gap-1 text-amber-700">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Critical Deficiency
                        </span>
                      ) : (
                        <span className="text-slate-600">Non-Critical Deficiency</span>
                      )}
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-700">{def.propertyName}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-500">{def.sectionTitle}</span>
                    </div>

                    <div className="text-sm font-semibold text-slate-900">
                      {def.itemLabel}
                    </div>
                    {def.notes && (
                      <p className="text-xs text-slate-600">{def.notes}</p>
                    )}
                    {def.status === 'resolved' && def.resolutionNotes && (
                      <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md px-3 py-2 mt-2">
                        Resolution: {def.resolutionNotes}
                      </p>
                    )}
                  </div>

                  {def.status === 'open' && isSignedIn && resolvingId !== def.id && (
                    <button
                      type="button"
                      onClick={() => {
                        setResolvingId(def.id);
                        setResolutionText('');
                      }}
                      className="px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start"
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>

                {resolvingId === def.id && (
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      Corrective Action &amp; Retest Notes
                    </label>
                    <input
                      type="text"
                      maxLength={1000}
                      value={resolutionText}
                      onChange={(e) => setResolutionText(e.target.value)}
                      placeholder="e.g. Installed new 2.5 in. breakable FDC cap and verified clear waterway."
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setResolvingId(null)}
                        className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => handleResolveSubmit(def.id)}
                        className="px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-600 rounded-md hover:bg-emerald-700 transition-colors disabled:opacity-50"
                      >
                        {submitting ? 'Updating...' : 'Confirm Resolution'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
