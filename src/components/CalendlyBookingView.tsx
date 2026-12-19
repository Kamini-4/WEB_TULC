import React, { useState, useEffect } from 'react';
import {
  Calendar,
  ExternalLink,
  Copy,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Edit3,
  Save,
  Loader2,
  ArrowLeft,
  UserCheck,
} from 'lucide-react';
import { getCalendlyUrl, setCalendlyUrl } from '../utils/calendlyConfig';

interface CalendlyBookingViewProps {
  onBackToHome: () => void;
  onNavigateToContact: () => void;
}

export const CalendlyBookingView: React.FC<CalendlyBookingViewProps> = ({
  onBackToHome,
  onNavigateToContact,
}) => {
  const [calendlyUrl, setUrlState] = useState<string>(getCalendlyUrl());
  const [isEditingUrl, setIsEditingUrl] = useState(false);
  const [urlInput, setUrlInput] = useState(calendlyUrl);
  const [copied, setCopied] = useState(false);
  const [iframeLoading, setIframeLoading] = useState(true);
  const [urlError, setUrlError] = useState<string | null>(null);

  useEffect(() => {
    const current = getCalendlyUrl();
    setUrlState(current);
    setUrlInput(current);
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(calendlyUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = urlInput.trim();
    if (!clean) return;
    const saved = setCalendlyUrl(clean);
    if (!saved) {
      setUrlError('Only verified https://calendly.com/ scheduling URLs are permitted.');
      return;
    }
    const safeUrl = getCalendlyUrl();
    setUrlError(null);
    setUrlState(safeUrl);
    setUrlInput(safeUrl);
    setIsEditingUrl(false);
    setIframeLoading(true);
  };

  const embedUrl = calendlyUrl.includes('?')
    ? `${calendlyUrl}&hide_gdpr_banner=1&background_color=f8f6f0&text_color=17181c&primary_color=9d7b38`
    : `${calendlyUrl}?hide_gdpr_banner=1&background_color=f8f6f0&text_color=17181c&primary_color=9d7b38`;

  return (
    <div className="min-h-screen bg-[#efe8d8] text-[#17181c]">
      {/* Sovereign Deep Midnight-Navy Hero Band */}
      <div className="bg-gradient-to-br from-[#0b1322] via-[#101e33] to-[#0d1526] text-[#f8f6f0] border-b border-[#d4af37]/30 py-8 sm:py-10 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 hero-ambient-beam pointer-events-none opacity-60" />
        <div className="max-w-5xl mx-auto space-y-5 relative z-10">
          {/* Top Breadcrumb & Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-white hover:text-[#ebd071] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#ebd071]" />
              <span>Back to Home</span>
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0e221d] border border-emerald-400/35 rounded-xs text-[11px] text-emerald-200 font-mono font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Mutual NDA Confidentiality · 1-on-1 with Suchita Sancheti</span>
            </div>

            <button
              onClick={onNavigateToContact}
              className="text-xs font-mono font-bold uppercase text-[#ebd071] hover:text-white transition-colors cursor-pointer flex items-center gap-1"
            >
              <span>Written Inquiry Form →</span>
            </button>
          </div>

          {/* Header Hero Area */}
          <div className="text-center space-y-2.5 max-w-2xl mx-auto pt-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#172844] border border-[#d4af37]/40 text-[#ebd071] text-[10px] font-mono uppercase font-bold rounded-xs">
              <Calendar className="w-3 h-3 text-[#ebd071]" />
              <span>Direct Calendar Booking</span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold font-serif text-white tracking-tight leading-tight">
              Schedule a Private <span className="editorial-highlight-dark text-[#ebd071]">20-Min Executive Briefing</span>
            </h1>

            <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
              Select a live date and time directly on Suchita Sancheti's official calendar. An automatic calendar invite with private video conference credentials will be dispatched to your inbox.
            </p>
          </div>

          {/* 3 Color-Varied Pillar Value Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs pt-2">
            <div className="p-4 bg-[#141416] border border-[#d4af37]/40 rounded-md shadow-md space-y-1.5 metric-hover-card">
              <div className="flex items-center gap-2 font-bold text-[#ebd071] font-mono uppercase text-[11px]">
                <Clock className="w-4 h-4 text-[#ebd071]" />
                <span>20-Minute Direct Sparring</span>
              </div>
              <p className="text-[#cbd5e1] text-[11.5px] leading-relaxed">
                Laser-focused session diagnosing founder bottlenecks, committee drift, and 90-day decoupling runway.
              </p>
            </div>

            <div className="p-4 bg-[#0e221d] border border-emerald-400/35 rounded-md shadow-md space-y-1.5 metric-hover-card">
              <div className="flex items-center gap-2 font-bold text-emerald-300 font-mono uppercase text-[11px]">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Chatham House Confidentiality</span>
              </div>
              <p className="text-[#d1fae5]/90 text-[11.5px] leading-relaxed">
                Strict non-disclosure enforced. Disclosures are never logged or shared with external parties.
              </p>
            </div>

            <div className="p-4 bg-[#162740] border border-blue-400/35 rounded-md shadow-md space-y-1.5 metric-hover-card">
              <div className="flex items-center gap-2 font-bold text-[#93c5fd] font-mono uppercase text-[11px]">
                <UserCheck className="w-4 h-4 text-[#93c5fd]" />
                <span>Zero Intermediary Triage</span>
              </div>
              <p className="text-[#e2e8f0] text-[11.5px] leading-relaxed">
                You speak directly with Suchita Sancheti — not junior analysts, sales reps, or account coordinators.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Surface */}
      <div className="max-w-5xl mx-auto py-7 sm:py-9 px-3 sm:px-6 space-y-5">
        {/* Direct Link Controls Bar */}
        <div className="p-3.5 bg-white border border-[#d8cebe] border-l-4 border-l-[#0f1c2e] rounded-md flex flex-col md:flex-row md:flex-wrap md:items-center justify-between gap-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="text-[11px] font-mono font-bold text-[#0f1c2e] uppercase shrink-0">
              Direct Link:
            </span>
            <code className="px-2 py-1 bg-[#f8f7f3] border border-[#cbd5e1] rounded text-xs text-[#0f1c2e] font-mono select-all break-all max-w-full">
              {calendlyUrl}
            </code>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 bg-[#0f1c2e] hover:bg-[#172844] text-[#ebd071] font-mono font-bold text-xs uppercase tracking-wider rounded-xs transition-colors flex items-center gap-1.5 shadow-xs border border-[#d4af37]/40"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#ebd071]" />
              <span>Open in New Tab</span>
            </a>

            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 bg-white hover:bg-[#f1f5f9] text-[#0f1c2e] border border-[#cbd5e1] font-mono font-bold text-xs uppercase rounded-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#475569]" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsEditingUrl(!isEditingUrl)}
              className="text-[11px] font-mono text-[#475569] hover:text-[#0f1c2e] flex items-center gap-1 underline cursor-pointer ml-1"
            >
              <Edit3 className="w-3 h-3 text-[#9d7b38]" />
              <span>{isEditingUrl ? 'Cancel' : 'Change URL'}</span>
            </button>
          </div>
        </div>

        {/* Change URL Input Form */}
        {isEditingUrl && (
          <form onSubmit={handleSaveUrl} className="p-4 bg-white border-2 border-[#0f1c2e] rounded-md space-y-2 shadow-sm">
            <label className="block text-xs font-mono uppercase font-bold text-[#0f1c2e]">
              Specify Custom Calendly URL:
            </label>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input
                type="url"
                required
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://calendly.com/your-username/meeting"
                className="flex-1 min-w-0 bg-[#f8f7f3] border border-[#cbd5e1] rounded px-3 py-2 text-xs text-[#17181c] font-mono focus:outline-none focus:border-[#0f1c2e]"
              />
              <button
                type="submit"
                className="px-4 py-2 min-h-[42px] bg-[#0f1c2e] text-[#ebd071] rounded-xs font-mono font-bold text-xs flex items-center justify-center gap-1 cursor-pointer shrink-0"
              >
                <Save className="w-3 h-3 text-[#ebd071]" />
                <span>Save URL</span>
              </button>
            </div>
            <p className="text-[10px] text-zinc-500 font-mono">
              The updated Calendly booking link will be saved in your browser and used across all booking buttons.
            </p>
            {urlError && (
              <p className="text-[11px] text-rose-700 font-semibold">{urlError}</p>
            )}
          </form>
        )}

        {/* Responsive Interactive Calendar Embed */}
        <div className="relative w-full h-[min(74dvh,640px)] sm:h-[720px] bg-white border-2 border-[#0f1c2e] rounded-lg shadow-lg overflow-hidden">
          {iframeLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#f8f7f3] text-[#334155] space-y-2 z-10">
              <Loader2 className="w-7 h-7 animate-spin text-[#9d7b38]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0f1c2e]">
                Loading Secure Calendly Interface...
              </span>
              <p className="text-xs text-[#64748b] max-w-sm text-center">
                Fetching real-time executive calendar slots with Suchita Sancheti.
              </p>
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-xs font-bold text-[#9d7b38] underline flex items-center gap-1"
              >
                <span>If calendar doesn't appear, click here to open directly</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}

          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            frameBorder="0"
            title="Calendly Executive Booking"
            onLoad={() => setIframeLoading(false)}
            className="w-full h-full"
          />
        </div>

        {/* Footer Alternative Options — Sovereign Dark Midnight Navy */}
        <div className="p-5 bg-gradient-to-r from-[#0d1526] via-[#101e33] to-[#0e221d] border border-[#d4af37]/50 rounded-md flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#f8f6f0] shadow-md">
          <div>
            <strong className="block text-[#ebd071] font-serif text-sm">Need Mutual NDA Clearance First?</strong>
            <span className="text-[#cbd5e1]">
              If your board requires formal mutual NDAs prior to scheduling, submit a confidential dossier.
            </span>
          </div>

          <button
            onClick={onNavigateToContact}
            className="px-4 py-2.5 bg-[#d4af37] hover:bg-[#ebd071] text-[#0d1526] font-mono font-bold text-xs uppercase tracking-wider rounded-xs transition-colors shrink-0 cursor-pointer"
          >
            <span>Open Confidential Dossier Form</span>
          </button>
        </div>
      </div>
    </div>
  );
};
