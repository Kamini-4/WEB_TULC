import React, { useState, useEffect, useMemo } from 'react';
import { CaseStudy, PartnershipModelId } from '../types';
import { ANONYMOUS_CASE_STUDIES } from '../data/caseStudiesData';
import {
  Shield,
  Lock,
  CheckCircle2,
  ArrowRight,
  EyeOff,
  FileText,
  X,
  Compass,
  Layers,
  Filter,
} from 'lucide-react';

interface InstitutionalCaseStudiesProps {
  previewMode?: boolean;
  onViewAllCaseStudies?: () => void;
  onLaunchAssessment?: () => void;
  onRequestReferenceBriefing?: (studyTitle?: string) => void;
}

const CASE_CARD_STYLES = [
  {
    surface: 'bg-gradient-to-b from-[#0b1322] to-[#111a2d] border-[#263654] hover:border-[#d4af37]',
    statBg: 'bg-[#152238] border-[#d4af37]/30',
    badgeColor: 'text-[#ebd071]',
    checkColor: 'text-[#ebd071]',
    pillBg: 'bg-[#1a2a45] text-[#f3e5ab] border-[#d4af37]/30',
  },
  {
    surface: 'bg-gradient-to-b from-[#0e221d] to-[#0a1714] border-[#1f4238] hover:border-[#d4af37]',
    statBg: 'bg-[#133029] border-emerald-400/25',
    badgeColor: 'text-emerald-300',
    checkColor: 'text-emerald-300',
    pillBg: 'bg-[#15362e] text-emerald-200 border-emerald-400/25',
  },
  {
    surface: 'bg-gradient-to-b from-[#16171d] to-[#101116] border-[#333642] hover:border-[#d4af37]',
    statBg: 'bg-[#1f222b] border-[#d4af37]/25',
    badgeColor: 'text-[#ebd071]',
    checkColor: 'text-[#ebd071]',
    pillBg: 'bg-[#252834] text-[#f3e5ab] border-[#d4af37]/25',
  },
];

const TRACK_FILTERS: Array<{ id: 'all' | PartnershipModelId; label: string }> = [
  { id: 'all', label: 'All Tracks (6)' },
  { id: 'diagnostic', label: 'Track 01 · Diagnostic' },
  { id: 'embedding', label: 'Track 02 · 90-Day Build' },
  { id: 'retainer', label: 'Track 03 · Fractional COO' },
];

const REALITY_FILTERS = [
  'All Realities',
  'Quiet Burnout',
  'AI Judgment',
  'Regenerative Speed',
  'Influence Without Rank',
  'Fragile Trust',
  'Stalled Pipelines',
];

export const InstitutionalCaseStudies: React.FC<InstitutionalCaseStudiesProps> = ({
  previewMode = false,
  onViewAllCaseStudies,
  onLaunchAssessment,
  onRequestReferenceBriefing,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<'all' | PartnershipModelId>('all');
  const [selectedReality, setSelectedReality] = useState<string>('All Realities');
  const [activeDossier, setActiveDossier] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (!activeDossier) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDossier(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDossier]);

  const visibleStudies = useMemo(() => {
    if (previewMode) {
      return ANONYMOUS_CASE_STUDIES.slice(0, 3);
    }
    return ANONYMOUS_CASE_STUDIES.filter((study) => {
      const trackOk = selectedTrack === 'all' || study.trackId === selectedTrack;
      const realityOk =
        selectedReality === 'All Realities' ||
        study.leadershipRealities.includes(selectedReality);
      return trackOk && realityOk;
    });
  }, [previewMode, selectedTrack, selectedReality]);

  return (
    <section
      id="proof"
      className="py-10 sm:py-12 lg:py-14 border-b border-[#dfd5c3] bg-[#efe8d8]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sovereign Midnight Navy & Champagne Gold Masthead */}
        <div className="p-5 sm:p-8 rounded-md bg-gradient-to-r from-[#0b1322] via-[#101e33] to-[#0e221d] text-[#f8f6f0] border border-[#d4af37]/45 shadow-lg mb-6 sm:mb-8 relative overflow-hidden">
          <div className="absolute inset-0 hero-ambient-beam pointer-events-none opacity-40" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-3xl">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 bg-[#0b1322]/90 text-[#ebd071] text-[10.5px] uppercase font-mono font-bold mb-3 rounded-xs border border-[#d4af37]/45">
                <EyeOff className="w-3.5 h-3.5 text-[#ebd071] shrink-0" />
                <span>Strictly Anonymous</span>
                <span aria-hidden="true" className="text-[#64748b]">·</span>
                <span className="text-white">Chatham House Protocol</span>
                <span aria-hidden="true" className="text-[#64748b]">·</span>
                <span>Redacted Boardroom Dossiers</span>
              </div>

              <h2 className="fluid-h2 font-bold font-serif text-[#f8f6f0]">
                Anonymous Case Studies.{' '}
                <span className="text-[#ebd071]">Measurable Architectural Shifts.</span>
              </h2>

              <p className="mt-2.5 text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                Every mandate we undertake operates under strict non-disclosure and in-camera
                privilege. Client names, executive identities, and private financial figures are
                permanently redacted—leaving only the verified operating shifts across our 5 domains
                and today&apos;s 6 leadership realities.
              </p>
            </div>

            {previewMode && onViewAllCaseStudies ? (
              <button
                type="button"
                onClick={onViewAllCaseStudies}
                className="w-full sm:w-auto px-5 py-3 min-h-[44px] bg-gradient-to-r from-[#d4af37] via-[#f0d878] to-[#d4af37] hover:brightness-105 text-[#0b1322] text-xs font-mono font-black uppercase tracking-wider rounded-xs inline-flex items-center justify-center gap-2 cursor-pointer shrink-0 shadow-md"
              >
                <span>View All 6 Anonymous Dossiers</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0 w-full lg:w-auto">
                <div className="px-3 py-2.5 rounded-xs bg-[#0b1322]/85 border border-[#d4af37]/35 text-center">
                  <div className="text-base sm:text-lg font-mono font-black text-[#ebd071] tabular-nums">
                    6
                  </div>
                  <div className="text-[9.5px] font-mono uppercase text-[#cbd5e1]">
                    Redacted Dossiers
                  </div>
                </div>
                <div className="px-3 py-2.5 rounded-xs bg-[#0b1322]/85 border border-[#d4af37]/35 text-center">
                  <div className="text-base sm:text-lg font-mono font-black text-[#ebd071] tabular-nums">
                    100%
                  </div>
                  <div className="text-[9.5px] font-mono uppercase text-[#cbd5e1]">
                    Identity Protected
                  </div>
                </div>
                <div className="px-3 py-2.5 rounded-xs bg-[#0b1322]/85 border border-[#d4af37]/35 text-center">
                  <div className="text-base sm:text-lg font-mono font-black text-[#ebd071] tabular-nums">
                    90d
                  </div>
                  <div className="text-[9.5px] font-mono uppercase text-[#cbd5e1]">
                    Fixed Horizon
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Filter Bar (Full Archive View Only) */}
        {!previewMode && (
          <div className="mb-6 p-3.5 sm:p-4 rounded-md bg-[#fcfbf8] border border-[#d8cebe] shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase font-bold text-[#0f1c2e]">
                <Filter className="w-3.5 h-3.5 text-[#9d7b38] shrink-0" />
                <span>Filter by Mandate Track</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TRACK_FILTERS.map((f) => {
                  const active = selectedTrack === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedTrack(f.id)}
                      className={`px-3 py-1.5 min-h-[36px] text-[11px] font-mono font-bold rounded-xs border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0f1c2e] text-[#ebd071] border-[#d4af37]'
                          : 'bg-white text-[#3f424a] border-[#d8cebe] hover:border-[#9d7b38] hover:text-[#17181c]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#ece4d4] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase font-bold text-[#0f1c2e]">
                <Compass className="w-3.5 h-3.5 text-[#9d7b38] shrink-0" />
                <span>Today&apos;s Leadership Reality</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {REALITY_FILTERS.map((reality) => {
                  const active = selectedReality === reality;
                  return (
                    <button
                      key={reality}
                      type="button"
                      onClick={() => setSelectedReality(reality)}
                      className={`px-2.5 py-1 min-h-[32px] text-[11px] font-mono font-semibold rounded-xs border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#9d7b38] text-white border-[#8a6723]'
                          : 'bg-[#faf7f0] text-[#484b54] border-[#dfd5c3] hover:border-[#9d7b38] hover:text-[#17181c]'
                      }`}
                    >
                      {reality}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Empty Filter State */}
        {visibleStudies.length === 0 ? (
          <div className="p-8 rounded-md bg-white border border-[#d8cebe] text-center space-y-3">
            <p className="text-sm text-[#444852]">
              No redacted dossier matches that exact track and leadership reality combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTrack('all');
                setSelectedReality('All Realities');
              }}
              className="px-4 py-2 min-h-[40px] bg-[#0f1c2e] text-[#ebd071] text-xs font-mono font-bold uppercase rounded-xs cursor-pointer"
            >
              Show All 6 Anonymous Dossiers
            </button>
          </div>
        ) : (
          /* Case Studies Fluid Grid: 1-Col Phone, 2-Col Tablet, 3-Col Desktop */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {visibleStudies.map((study, index) => {
              const palette = CASE_CARD_STYLES[index % CASE_CARD_STYLES.length];
              const isSpanTablet =
                previewMode && visibleStudies.length === 3 && index === 2;
              return (
                <article
                  key={study.id}
                  className={`p-4 sm:p-5 rounded-md border flex flex-col justify-between shadow-lg transition-all duration-300 relative group metric-hover-card ${palette.surface} ${
                    isSpanTablet ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div>
                    {/* Redacted Dossier Stamp Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded-xs bg-black/35 border border-[#d4af37]/40 text-[#ebd071]">
                        <Lock className="w-3 h-3 shrink-0" />
                        <span>{study.dossierCode} · Redacted</span>
                      </span>
                      <span className="text-[11px] font-mono text-[#cbd5e1] truncate max-w-full">
                        {study.geography}
                      </span>
                    </div>

                    {/* Organization Profile & Sector */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                      <span className={`text-[10.5px] uppercase font-mono font-bold ${palette.badgeColor}`}>
                        {study.organizationType}
                      </span>
                      <span aria-hidden="true" className="text-[#64748b] text-xs">·</span>
                      <span className="text-[11px] text-[#cbd5e1] font-medium">
                        {study.scale}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold font-serif text-white leading-snug mb-1.5">
                      {study.sector}
                    </h3>

                    <div className="text-[10.5px] uppercase text-[#ebd071] font-mono font-semibold mb-3">
                      {study.modelApplied}
                    </div>

                    {/* Leadership Reality Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3.5">
                      {study.leadershipRealities.map((reality) => (
                        <span
                          key={reality}
                          className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-xs border ${palette.pillBg}`}
                        >
                          {reality}
                        </span>
                      ))}
                    </div>

                    {/* Inflection Point Summary */}
                    <p className="text-xs text-[#d6dde8] leading-relaxed mb-4">
                      {study.challenge}
                    </p>

                    {/* Key Architectural Shifts */}
                    <div className="space-y-1.5 mb-4">
                      <div className="text-[10px] font-mono font-bold text-[#ebd071] uppercase tracking-wider">
                        Architectural Shifts Installed
                      </div>
                      {study.interventions.slice(0, 2).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-xs text-[#e2e8f0]">
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${palette.checkColor}`}
                          />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    {/* Verified Impact Metrics */}
                    <div
                      className={`grid grid-cols-2 gap-2.5 p-3 rounded-xs border ${palette.statBg}`}
                    >
                      <div className="min-w-0">
                        <div className="text-lg sm:text-xl font-bold text-gold-gradient tabular-nums leading-tight">
                          {study.quantifiedImpact.primaryMetric}
                        </div>
                        <div className="text-[10px] text-[#cbd5e1] mt-1 leading-tight">
                          {study.quantifiedImpact.primaryContext}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-base sm:text-lg font-bold text-white tabular-nums leading-tight">
                          {study.quantifiedImpact.secondaryMetric}
                        </div>
                        <div className="text-[10px] text-[#cbd5e1] mt-1 leading-tight">
                          {study.quantifiedImpact.secondaryContext}
                        </div>
                      </div>
                    </div>

                    {/* Strictly Anonymous Role Reflection */}
                    <div className="border-t border-white/10 pt-3">
                      <p className="text-xs text-[#e2e8f0] italic leading-relaxed mb-2">
                        &ldquo;{study.executiveQuote.quote}&rdquo;
                      </p>
                      <div className="text-[11px] font-bold text-white">
                        — {study.executiveQuote.role}
                      </div>
                      <div className="text-[10.5px] font-mono text-[#ebd071]/90">
                        {study.executiveQuote.organizationProfile}
                      </div>
                    </div>

                    {/* Open Full Redacted Dossier Trigger */}
                    <button
                      type="button"
                      onClick={() => setActiveDossier(study)}
                      className="w-full py-2.5 px-3 min-h-[42px] rounded-xs bg-white/10 hover:bg-[#d4af37] text-[#f8f6f0] hover:text-[#0b1322] border border-[#d4af37]/45 text-xs font-mono font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                      <span>Open Full Redacted Dossier</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Chatham House Confidentiality & Private Reference Verification Banner */}
        <div className="mt-7 p-4 sm:p-6 rounded-md bg-gradient-to-r from-[#0d1526] via-[#101e33] to-[#0e221d] border border-[#d4af37]/50 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-lg">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#172844] border border-[#d4af37] flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-[#ebd071]" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-bold text-white">
                Why Every Case Study Is Strictly Anonymous
              </div>
              <p className="text-xs text-[#cbd5e1] mt-0.5 leading-relaxed max-w-2xl">
                Founders and boards invite us into their most sensitive succession, governance, and
                operating moments because discretion is absolute. Mutual-NDA reference conversations
                and anonymized audit artifacts are available privately during partner briefings.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto shrink-0">
            {onLaunchAssessment && (
              <button
                type="button"
                onClick={onLaunchAssessment}
                className="px-4 py-2.5 min-h-[44px] bg-gradient-to-r from-[#d4af37] via-[#f0d878] to-[#d4af37] hover:brightness-105 text-[#0b1322] text-xs font-mono font-black uppercase tracking-wider rounded-xs inline-flex items-center justify-center gap-1.5 cursor-pointer sm:whitespace-nowrap"
              >
                <span>Take 60-Sec Assessment</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            )}
            {onRequestReferenceBriefing && (
              <button
                type="button"
                onClick={() => onRequestReferenceBriefing()}
                className="px-4 py-2.5 min-h-[44px] bg-[#0b1322]/80 hover:bg-[#162842] text-[#f5e6b3] border border-[#d4af37]/55 text-xs font-mono font-bold uppercase tracking-wider rounded-xs inline-flex items-center justify-center gap-1.5 cursor-pointer sm:whitespace-nowrap"
              >
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>Request Private NDA Briefing</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* FULL REDACTED DOSSIER MODAL / MOBILE BOTTOM SHEET */}
      {activeDossier && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0b1322]/80 backdrop-blur-2xs p-2 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-modal-title"
          onClick={() => setActiveDossier(null)}
        >
          <div
            className="bg-[#fcfbf8] border-2 border-[#d4af37] rounded-md max-w-2xl w-full shadow-2xl my-auto max-h-[92dvh] flex flex-col overflow-hidden text-[#141416]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Midnight Navy Header */}
            <div className="bg-gradient-to-r from-[#0b1322] via-[#101e33] to-[#0e221d] text-white px-4 sm:px-6 py-4 flex items-start justify-between gap-3 border-b-2 border-[#d4af37] shrink-0">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase font-black tracking-wider text-[#ebd071]">
                  <span className="inline-flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    {activeDossier.dossierCode} · Anonymous Dossier
                  </span>
                  <span className="text-[#64748b]">·</span>
                  <span className="text-white/90">{activeDossier.duration}</span>
                </div>
                <h3
                  id="dossier-modal-title"
                  className="text-base sm:text-xl font-bold font-serif text-[#f8f4ea] leading-snug"
                >
                  {activeDossier.sector}
                </h3>
                <div className="text-[11px] font-mono text-[#cbd5e1]">
                  {activeDossier.organizationType} · {activeDossier.scale} ·{' '}
                  {activeDossier.geography}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveDossier(null)}
                aria-label="Close Redacted Dossier"
                className="text-[#ebd071] hover:text-white p-2 rounded-xs min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Dossier Body */}
            <div className="p-4 sm:p-6 space-y-5 flex-1 min-h-0 overflow-y-auto overscroll-contain">
              {/* Redaction Notice Strip */}
              <div className="p-3 rounded-xs bg-[#faf6ee] border border-[#d4af37]/50 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#5b471f]">
                <span className="inline-flex items-center gap-1.5 font-bold">
                  <EyeOff className="w-3.5 h-3.5 text-[#9d7b38] shrink-0" />
                  <span>{activeDossier.anonymizationNote}</span>
                </span>
                <span className="font-bold text-[#0f1c2e]">{activeDossier.modelApplied}</span>
              </div>

              {/* Domains & Contemporary Leadership Realities */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-xs bg-white border border-[#e5dcc9] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase font-black text-[#0f1c2e]">
                    <Layers className="w-3.5 h-3.5 text-[#9d7b38]" />
                    <span>Domains Re-Architected</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeDossier.domainsActivated.map((d) => (
                      <span
                        key={d}
                        className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-xs bg-[#eef3f9] text-[#0f1c2e] border border-[#0f1c2e]/20"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xs bg-white border border-[#e5dcc9] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase font-black text-[#0f1c2e]">
                    <Compass className="w-3.5 h-3.5 text-[#9d7b38]" />
                    <span>Leadership Realities Addressed</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeDossier.leadershipRealities.map((r) => (
                      <span
                        key={r}
                        className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-xs bg-[#edf6f2] text-[#0e221d] border border-[#0e221d]/20"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 01 · The Inflection Point */}
              <div className="space-y-1.5">
                <div className="text-[10.5px] font-mono uppercase font-black tracking-wider text-[#8a6723]">
                  01 · The Inflection Point
                </div>
                <p className="text-xs sm:text-sm text-[#1f232b] leading-relaxed">
                  {activeDossier.challenge}
                </p>
              </div>

              {/* 02 · Architectural Shifts Installed */}
              <div className="space-y-2">
                <div className="text-[10.5px] font-mono uppercase font-black tracking-wider text-[#8a6723]">
                  02 · Architectural Shifts Installed
                </div>
                <ol className="space-y-2">
                  {activeDossier.interventions.map((step, idx) => (
                    <li
                      key={idx}
                      className="p-3 rounded-xs bg-white border border-[#e5dcc9] flex items-start gap-2.5 text-xs sm:text-[13px] text-[#17181c]"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#0f1c2e] text-[#ebd071] font-mono text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 03 · Before vs. Day-90 Verified Shift Ledger */}
              <div className="space-y-2">
                <div className="text-[10.5px] font-mono uppercase font-black tracking-wider text-[#8a6723]">
                  03 · Before vs. Day-90 Verified Shift Ledger
                </div>
                <div className="space-y-2">
                  {activeDossier.beforeAfterLedger.map((row) => (
                    <div
                      key={row.dimension}
                      className="p-3 rounded-xs bg-white border border-[#dfd5c3] space-y-2"
                    >
                      <div className="text-xs font-serif font-bold text-[#0f1c2e]">
                        {row.dimension}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded-xs bg-[#faf7f0] border border-[#e6dac0]">
                          <span className="block text-[9.5px] font-mono uppercase font-bold text-[#6b6e76] mb-0.5">
                            Before Mandate
                          </span>
                          <span className="text-[#3f424a] leading-snug">{row.before}</span>
                        </div>
                        <div className="p-2.5 rounded-xs bg-[#edf6f2] border border-[#0e221d]/25">
                          <span className="block text-[9.5px] font-mono uppercase font-bold text-[#0e5a46] mb-0.5">
                            Day-90 Benchmark
                          </span>
                          <span className="text-[#0e221d] font-semibold leading-snug">
                            {row.day90}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 04 · Anonymous Principal Reflection */}
              <div className="p-4 rounded-xs bg-[#0f1c2e] text-[#f8f6f0] border border-[#d4af37]/50 space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#ebd071] font-bold">
                  04 · Anonymous Principal Reflection
                </div>
                <p className="text-xs sm:text-sm italic leading-relaxed text-[#f1ece1]">
                  &ldquo;{activeDossier.executiveQuote.quote}&rdquo;
                </p>
                <div className="pt-1 border-t border-white/10 text-[11px] font-mono">
                  <span className="font-bold text-white">— {activeDossier.executiveQuote.role}</span>
                  <span className="text-[#ebd071] block sm:inline sm:ml-2">
                    ({activeDossier.executiveQuote.organizationProfile})
                  </span>
                </div>
              </div>
            </div>

            {/* Sticky Footer Actions */}
            <div className="px-4 sm:px-6 py-3.5 bg-[#f4efe3] border-t border-[#d8cebe] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 shrink-0">
              {onLaunchAssessment && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveDossier(null);
                    onLaunchAssessment();
                  }}
                  className="px-4 py-2.5 min-h-[42px] bg-[#0f1c2e] hover:bg-[#162944] text-[#ebd071] text-xs font-mono font-bold uppercase tracking-wider rounded-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Score Your Organization (60-Sec)</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              )}
              {onRequestReferenceBriefing && (
                <button
                  type="button"
                  onClick={() => {
                    const label = `${activeDossier.dossierCode}: ${activeDossier.sector}`;
                    setActiveDossier(null);
                    onRequestReferenceBriefing(label);
                  }}
                  className="px-4 py-2.5 min-h-[42px] bg-[#9d7b38] hover:bg-[#88692c] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>Discuss Similar Mandate Under NDA</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
