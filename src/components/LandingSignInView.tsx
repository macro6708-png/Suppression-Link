import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

interface LandingSignInViewProps {
  onSignIn: () => Promise<void>;
  onEnterPreview: () => void;
  signingIn: boolean;
  authError: string | null;
}

export const LandingSignInView: React.FC<LandingSignInViewProps> = ({
  onSignIn,
  onEnterPreview,
  signingIn,
  authError,
}) => {
  const [logoLoadError, setLogoLoadError] = useState(false);

  const isEmbeddedIframe = (() => {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  })();

  return (
    <div className="min-h-screen landing-backdrop text-slate-900 flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-[960px] rounded-2xl overflow-hidden shadow-2xl border border-white/20 grid grid-cols-1 lg:grid-cols-12">
        {/* Left Navy Architectural Brand Anchor */}
        <div className="lg:col-span-5 bg-[#0F243E]/95 backdrop-blur-md text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle top engineering accent hairline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-blue-600"
          />

          <div className="space-y-6 text-center lg:text-left">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-sky-300">
              NFPA 25 Compliance Portal
            </div>

            <div className="py-2 flex justify-center">
              {!logoLoadError ? (
                <img
                  src="/assets/aistudio/Building_SuppressionLink_Shield_Logo_38c6baa7.png"
                  alt="Building SuppressionLink ITM Logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoLoadError(true)}
                  className="h-44 sm:h-48 w-auto object-contain drop-shadow-[0_14px_28px_rgba(37,99,235,0.35)]"
                />
              ) : (
                <div className="w-32 h-32 rounded-2xl bg-[#163459] border border-sky-400/30 flex flex-col items-center justify-center gap-1.5">
                  <ShieldCheck className="w-12 h-12 text-sky-300" />
                  <span className="text-xs font-bold tracking-wider uppercase">
                    ITM
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2 text-center">
              <h1 className="font-display text-2xl font-bold tracking-tight text-white">
                Building SuppressionLink ITM
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Inspection, Testing &amp; Maintenance
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/15 space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-3 text-slate-300">
              <span className="font-mono text-[11px] text-sky-300">FORMS</span>
              <span className="text-right font-medium text-white">
                21 Standalone NFPA 25 Reports
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 text-slate-300">
              <span className="font-mono text-[11px] text-sky-300">SYNC</span>
              <span className="text-right font-medium text-white">
                Cloud Properties &amp; Deficiencies
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 text-slate-300">
              <span className="font-mono text-[11px] text-sky-300">EXPORT</span>
              <span className="text-right font-medium text-white">
                Dual-Logo Print &amp; US Letter PDF
              </span>
            </div>
          </div>
        </div>

        {/* Right Sign-In Panel */}
        <div className="lg:col-span-7 bg-white/95 backdrop-blur-md p-8 sm:p-11 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700">
                Contractor Sign In
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F243E]">
                Sign in to your workspace
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Authenticate with your Google account to sync saved reports, property directories, deficiency logs, and your company header logo across sessions.
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="button"
                disabled={signingIn}
                onClick={onSignIn}
                className="w-full min-h-[50px] py-3 px-5 bg-gradient-to-r from-[#0F243E] to-[#173760] hover:from-[#163459] hover:to-[#1e467a] text-white font-semibold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-3 disabled:opacity-60 whitespace-nowrap cursor-pointer"
              >
                <span className="w-6 h-6 rounded-md bg-white flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#EA4335"
                      d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.8-5.4 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.3 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
                    />
                    <path
                      fill="#34A853"
                      d="M3.5 7.4l3.2 2.3C7.6 7.6 9.6 6 12 6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.3 14.6 2.4 12 2.4 8.2 2.4 5 4.5 3.5 7.4z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M12 21.6c2.5 0 4.7-.8 6.3-2.3l-2.9-2.4c-.8.6-1.9 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1l-3.2 2.5c1.5 3 4.7 5.3 8.8 5.3z"
                    />
                    <path
                      fill="#4285F4"
                      d="M21.2 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.4-1.1 2.5-2 3.2l2.9 2.4c1.7-1.6 2.9-4 2.9-7.9z"
                    />
                  </svg>
                </span>
                <span>{signingIn ? 'Signing In...' : 'Sign In with Google'}</span>
              </button>

              {authError && (
                <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-900 space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{authError}</span>
                  </div>
                  {isEmbeddedIframe && (
                    <a
                      href={window.location.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-red-800 underline underline-offset-2"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open App in Full Browser Tab to Sign In
                    </a>
                  )}
                </div>
              )}

              <div className="relative py-2 flex items-center">
                <div className="flex-1 border-t border-slate-200" />
                <span className="px-3 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  or
                </span>
                <div className="flex-1 border-t border-slate-200" />
              </div>

              <button
                type="button"
                onClick={onEnterPreview}
                className="w-full px-4 py-3 bg-slate-50 hover:bg-blue-50/60 border border-slate-200 hover:border-blue-300 rounded-xl transition-colors flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div>
                  <div className="text-xs font-semibold text-[#0F243E]">
                    Continue in Local Preview
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Fill out reports and export PDFs locally without cloud sync
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
              </button>
            </div>

            <div className="pt-2 space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Saved clients, riser baselines, and inspector defaults</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Individual save, print, and PDF export per report</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Custom company logo placement on every report header</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span>Building SuppressionLink ITM</span>
            <span>Google Authentication · Cloud Sync</span>
          </div>
        </div>
      </div>
    </div>
  );
};
