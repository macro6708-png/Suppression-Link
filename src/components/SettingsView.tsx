import React, { useEffect, useRef, useState } from 'react';
import { Check, ImagePlus, Save, Trash2 } from 'lucide-react';
import { processCompanyLogoFile } from '../lib/logoUpload';
import { UserProfile } from '../types/itm';

interface SettingsViewProps {
  profile: UserProfile | null;
  isSignedIn: boolean;
  userEmail?: string | null;
  companyLogoData?: string;
  onSaveProfile: (
    data: Omit<UserProfile, 'uid' | 'updatedAt'>
  ) => Promise<void>;
  onUpdateCompanyLogo?: (logoData: string) => Promise<void>;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  profile,
  isSignedIn,
  userEmail,
  companyLogoData,
  onSaveProfile,
  onUpdateCompanyLogo,
}) => {
  const [form, setForm] = useState({
    inspectorName: profile?.inspectorName || '',
    contractorName: profile?.contractorName || '',
    contractorAddress: profile?.contractorAddress || '',
    licenseNo: profile?.licenseNo || '',
    companyLogoText: profile?.companyLogoText || '',
    companyLogoData: profile?.companyLogoData || companyLogoData || '',
  });
  const [saving, setSaving] = useState(false);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [savedBanner, setSavedBanner] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      inspectorName: profile?.inspectorName ?? prev.inspectorName,
      contractorName: profile?.contractorName ?? prev.contractorName,
      contractorAddress: profile?.contractorAddress ?? prev.contractorAddress,
      licenseNo: profile?.licenseNo ?? prev.licenseNo,
      companyLogoText: profile?.companyLogoText ?? prev.companyLogoText,
      companyLogoData: profile?.companyLogoData ?? companyLogoData ?? prev.companyLogoData,
    }));
  }, [profile, companyLogoData]);

  const handleLogoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setLogoError(null);
    try {
      const processed = await processCompanyLogoFile(file);
      setForm((prev) => ({ ...prev, companyLogoData: processed }));
      if (onUpdateCompanyLogo) {
        await onUpdateCompanyLogo(processed);
      }
    } catch (err) {
      setLogoError(err instanceof Error ? err.message : 'Unable to process logo image.');
    }
  };

  const handleRemoveLogo = async () => {
    setLogoError(null);
    setForm((prev) => ({ ...prev, companyLogoData: '' }));
    if (onUpdateCompanyLogo) {
      await onUpdateCompanyLogo('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignedIn) return;
    setSaving(true);
    setSavedBanner(false);
    try {
      await onSaveProfile(form);
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden"
      >
        <div className="bg-[#0F243E] text-white px-5 py-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              ADMIN &amp; CONTRACTOR DEFAULTS
            </h2>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Pre-populate contractor credentials, license numbers, and right-side company logo on all reports
            </p>
          </div>
          {userEmail && (
            <span className="text-xs font-medium text-blue-200 truncate max-w-[220px]">
              {userEmail}
            </span>
          )}
        </div>

        <div className="p-6 space-y-4">
          {/* Right-Side Company Header Logo Upload */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-[#0F243E]">
                  Company Logo (Right Side of Report Header)
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Displayed on the right side of every report &amp; PDF header opposite the SuppressionLink shield
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  {form.companyLogoData ? 'Change Logo' : 'Upload Logo'}
                </button>
                {form.companyLogoData && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                )}
              </div>
            </div>

            {form.companyLogoData ? (
              <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-center justify-between gap-4">
                <img
                  src={form.companyLogoData}
                  alt="Uploaded Company Header Logo"
                  className="max-h-20 max-w-[220px] w-auto object-contain"
                />
                <span className="text-[11px] text-emerald-700 font-medium">
                  Active on right side of report header
                </span>
              </div>
            ) : (
              <div className="p-3 bg-white border border-dashed border-slate-300 rounded-lg text-xs text-slate-500 text-center">
                No company logo uploaded yet — click Upload Logo to add your company mark.
              </div>
            )}

            {logoError && (
              <p className="text-xs font-medium text-red-600">{logoError}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Default Inspector Name &amp; Credential
            </label>
            <input
              type="text"
              disabled={!isSignedIn}
              maxLength={120}
              value={form.inspectorName}
              onChange={(e) => setForm({ ...form, inspectorName: e.target.value })}
              placeholder="e.g. Jordan Vance, NICET III"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Fire Protection Company Name
            </label>
            <input
              type="text"
              disabled={!isSignedIn}
              maxLength={160}
              value={form.contractorName}
              onChange={(e) => setForm({ ...form, contractorName: e.target.value })}
              placeholder="e.g. Apex Suppression & Life Safety Co."
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Contractor Business Address
            </label>
            <input
              type="text"
              disabled={!isSignedIn}
              maxLength={240}
              value={form.contractorAddress}
              onChange={(e) =>
                setForm({ ...form, contractorAddress: e.target.value })
              }
              placeholder="1240 Meridian Industrial Blvd, Suite 400"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                License / Certification No.
              </label>
              <input
                type="text"
                disabled={!isSignedIn}
                maxLength={80}
                value={form.licenseNo}
                onChange={(e) => setForm({ ...form, licenseNo: e.target.value })}
                placeholder="FPC-88412-ITM"
                className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Fallback Header Emblem Text (if no logo image)
              </label>
              <input
                type="text"
                disabled={!isSignedIn}
                maxLength={40}
                value={form.companyLogoText}
                onChange={(e) =>
                  setForm({ ...form, companyLogoText: e.target.value })
                }
                placeholder="e.g. APEX FIRE"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 disabled:bg-slate-50"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-4">
            <div className="text-xs text-emerald-700 font-medium">
              {savedBanner && (
                <span className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  Contractor defaults saved
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={!isSignedIn || saving}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : isSignedIn ? 'Save Defaults' : 'Sign In to Save'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
