import React, { useState } from 'react';
import { Building2, FilePlus2, Pencil, Plus, Trash2 } from 'lucide-react';
import { generateDocId } from '../lib/firebase';
import { PropertyRecord } from '../types/itm';

interface PropertiesViewProps {
  properties: PropertyRecord[];
  isSignedIn: boolean;
  onSaveProperty: (
    prop: Omit<PropertyRecord, 'ownerId' | 'createdAt' | 'updatedAt'>,
    isExisting: boolean
  ) => Promise<void>;
  onDeleteProperty: (id: string) => Promise<void>;
  onStartInspectionForProperty: (prop: PropertyRecord) => void;
}

export const PropertiesView: React.FC<PropertiesViewProps> = ({
  properties,
  isSignedIn,
  onSaveProperty,
  onDeleteProperty,
  onStartInspectionForProperty,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: '',
    address: '',
    phone: '',
    contractNo: '',
    riserLabel: 'Wet Pipe Riser #1',
    baselineStaticPsi: '85',
    baselineResidualPsi: '72',
  });

  const openNew = () => {
    setEditingId(null);
    setForm({
      name: '',
      address: '',
      phone: '',
      contractNo: '',
      riserLabel: 'Wet Pipe Riser #1',
      baselineStaticPsi: '85',
      baselineResidualPsi: '72',
    });
    setShowForm(true);
  };

  const openEdit = (prop: PropertyRecord) => {
    setEditingId(prop.id);
    setForm({
      name: prop.name,
      address: prop.address,
      phone: prop.phone,
      contractNo: prop.contractNo,
      riserLabel: prop.riserLabel,
      baselineStaticPsi: String(prop.baselineStaticPsi || 0),
      baselineResidualPsi: String(prop.baselineResidualPsi || 0),
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !isSignedIn) return;
    setSaving(true);
    try {
      await onSaveProperty(
        {
          id: editingId || generateDocId('prop'),
          name: form.name.trim(),
          address: form.address.trim(),
          phone: form.phone.trim(),
          contractNo: form.contractNo.trim(),
          riserLabel: form.riserLabel.trim(),
          baselineStaticPsi: Number(form.baselineStaticPsi) || 0,
          baselineResidualPsi: Number(form.baselineResidualPsi) || 0,
        },
        Boolean(editingId)
      );
      setShowForm(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden"
        >
          <div className="bg-[#0F243E] text-white px-5 py-3 flex items-center justify-between">
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              {editingId ? 'EDIT PROPERTY RECORD' : 'ADD NEW PROPERTY & RISER'}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs font-medium text-slate-300 hover:text-white"
            >
              Cancel
            </button>
          </div>

          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Property Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={160}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Oakridge Logistics Hub"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Riser / System Label
                </label>
                <input
                  type="text"
                  maxLength={100}
                  value={form.riserLabel}
                  onChange={(e) => setForm({ ...form, riserLabel: e.target.value })}
                  placeholder="e.g. Wet Pipe Riser #1 - Main Lobby"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Property Address
                </label>
                <input
                  type="text"
                  maxLength={240}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Street, city, state, zip"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="(555) 000-0000"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contract No.
                  </label>
                  <input
                    type="text"
                    maxLength={64}
                    value={form.contractNo}
                    onChange={(e) =>
                      setForm({ ...form, contractNo: e.target.value })
                    }
                    placeholder="SL-2026-..."
                    className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Previous Main Drain Static (psi)
                </label>
                <input
                  type="number"
                  min={0}
                  max={500}
                  value={form.baselineStaticPsi}
                  onChange={(e) =>
                    setForm({ ...form, baselineStaticPsi: e.target.value })
                  }
                  className="w-full px-3.5 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Previous Main Drain Residual (psi)
                </label>
                <input
                  type="number"
                  min={0}
                  max={500}
                  value={form.baselineResidualPsi}
                  onChange={(e) =>
                    setForm({ ...form, baselineResidualPsi: e.target.value })
                  }
                  className="w-full px-3.5 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Property'}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[#0F243E] text-white px-5 py-3 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              CLIENT &amp; PROPERTY DIRECTORY
            </h2>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Store facility contacts, contract numbers, and baseline main drain PSI values
            </p>
          </div>
          <button
            type="button"
            disabled={!isSignedIn}
            onClick={openNew}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Property
          </button>
        </div>

        {properties.length === 0 ? (
          <div className="px-6 py-12 text-center space-y-3">
            <Building2 className="w-8 h-8 text-slate-400 mx-auto" />
            <div className="text-sm font-medium text-slate-900">
              No saved properties yet
            </div>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {isSignedIn
                ? 'Add buildings you inspect regularly to pre-fill property info and automatically detect >10% main drain residual pressure drops.'
                : 'Sign in with Google to save properties and sync baseline hydraulic test values across your team.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-5">Property &amp; Riser</th>
                  <th className="py-3 px-4">Address &amp; Phone</th>
                  <th className="py-3 px-4">Contract No.</th>
                  <th className="py-3 px-4 text-right">Baseline Static / Residual</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {properties.map((prop) => (
                  <tr key={prop.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-slate-900">{prop.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {prop.riserLabel || 'Wet Pipe Sprinkler System'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600">
                      <div>{prop.address || '—'}</div>
                      <div className="text-slate-400 mt-0.5">{prop.phone || '—'}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-700 tabular-nums">
                      {prop.contractNo || '—'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-700 tabular-nums">
                      {prop.baselineStaticPsi} / {prop.baselineResidualPsi} psi
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onStartInspectionForProperty(prop)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors whitespace-nowrap shrink-0"
                        >
                          <FilePlus2 className="w-3.5 h-3.5" />
                          Start ITM
                        </button>
                        {isSignedIn && (
                          <>
                            <button
                              type="button"
                              onClick={() => openEdit(prop)}
                              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                              title="Edit Property"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteProperty(prop.id)}
                              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                              title="Delete Property"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
