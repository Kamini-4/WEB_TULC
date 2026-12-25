import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onLaunchDiagnostic: () => void;
  onExplorePartnerships: () => void;
}

export const HeroSection: React.FC<HeroProps> = ({
  onLaunchDiagnostic,
  onExplorePartnerships,
}) => {
  return (
    <section
      id="top"
      className="relative pt-6 pb-7 sm:pt-8 sm:pb-9 border-b-2 border-[#d4af37]/60 bg-gradient-to-b from-[#0b101b] via-[#111726] to-[#0d121d] text-[#f8f5ec] overflow-hidden"
    >
      {/* Subtle Architectural Atmosphere (GPU-Only Smooth Drift, Zero Pulsing) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="hero-ambient-beam absolute -top-24 -left-20 w-[68vw] max-w-[460px] aspect-square rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(212,175,55,0.42) 0%, rgba(212,175,55,0.06) 55%, transparent 75%)',
          }}
        />
        <div
          className="hero-ambient-beam-reverse absolute -bottom-28 -right-20 w-[72vw] max-w-[520px] aspect-square rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(38,92,168,0.45) 0%, rgba(16,66,54,0.22) 50%, transparent 75%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #d4af37 1px, transparent 1px), linear-gradient(to bottom, #d4af37 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        {/* Crisp Architectural Gold Hairline Sweep */}
        <div className="absolute top-0 left-0 right-0 h-[1px] overflow-hidden">
          <div className="hero-hairline-sweep w-1/2 h-full bg-gradient-to-r from-transparent via-[#ebd071] to-transparent" />
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Immediate Point — Keyword-Rich Hero With Eyebrow Motto */}
        <div className="max-w-4xl mx-auto text-center space-y-3.5">
          <p className="hero-reveal-1 inline-block px-3 py-0.5 bg-[#142033]/90 border border-[#d4af37]/45 rounded-xs text-[10px] sm:text-[11px] font-mono italic uppercase text-[#ebd071] font-bold">
            Management is about compliance. Leadership is about courage.
          </p>

          <h1 className="hero-reveal-1 fluid-h1 font-bold text-[#faf6ec] tracking-tight font-serif [text-wrap:balance]">
            Fractional COO &amp; Leadership Architecture for{' '}
            <span className="text-[#ebd071] italic block sm:inline">Founder-Led Companies</span>
          </h1>

          <div className="hero-reveal-2 space-y-2.5 max-w-3xl mx-auto">
            <p className="fluid-lead text-[#e7e2d6] font-normal">
              <strong className="editorial-highlight-dark font-bold text-[#f6df8c]">
                Eliminate founder bottlenecks in 90 days.
              </strong>{' '}
              We install clear decision boundaries, autonomous 14-day sprints, and leadership
              accountability—<em className="italic">without bloated retainers or consensus committees.</em>
            </p>

            <p className="text-xs sm:text-sm text-[#c4c8d4] font-normal leading-relaxed max-w-2xl mx-auto">
              Built for{' '}
              <strong className="editorial-highlight-dark font-bold text-[#f6df8c]">
                Indian enterprises, family offices, and growth-stage startups
              </strong>{' '}
              across Mumbai, Bengaluru, and global hubs—targeting 15–20+ reclaimed founder hours
              weekly* <em className="italic">without daily firefighting.</em>
            </p>

            {/* Today's 6 Leadership Realities — Integrated Inside Our 5-Domain Architecture */}
            <div className="pt-1 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-3xl mx-auto">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#ebd071] font-bold mr-1">
                Built for Today&apos;s Realities:
              </span>
              {[
                'AI Judgment',
                'Influence Without Rank',
                'Quiet Burnout',
                'Fragile Trust',
                'Stalled Pipelines',
                'Sustainable Speed',
              ].map((lens) => (
                <span
                  key={lens}
                  className="px-2.5 py-0.5 text-[10px] sm:text-[11px] font-mono font-semibold text-[#e6dfc8] bg-[#142033]/85 border border-[#d4af37]/30 rounded-xs"
                >
                  {lens}
                </span>
              ))}
            </div>
          </div>

          {/* Primary & Secondary Action */}
          <div className="hero-reveal-3 pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5">
            <button
              type="button"
              onClick={onLaunchDiagnostic}
              className="btn-motion-sheen px-5 sm:px-8 py-3.5 text-xs font-black uppercase tracking-wider text-[#0c0f17] bg-gradient-to-r from-[#c99e2d] via-[#f0d878] to-[#c99e2d] hover:brightness-105 border border-[#f5e39e] transition-all rounded-sm flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] min-h-[48px] w-full sm:w-auto cursor-pointer text-center sm:whitespace-nowrap"
            >
              <span>Take the 60-Sec Assessment</span>
              <ArrowRight className="w-4 h-4 text-[#0c0f17] shrink-0" />
            </button>

            <button
              type="button"
              onClick={onExplorePartnerships}
              className="px-5 sm:px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#f8f5ec] bg-[#162033]/90 hover:bg-[#1e2c45] border border-[#d4af37]/60 hover:border-[#ebd071] transition-all rounded-sm text-center min-h-[48px] flex items-center justify-center cursor-pointer w-full sm:w-auto sm:whitespace-nowrap shadow-sm"
            >
              <span>See Services &amp; Fractional COO</span>
            </button>
          </div>

          <div className="hero-reveal-3 pt-1 flex items-center justify-center gap-2.5 text-xs sm:text-[13px] text-[#d5deed] px-2">
            <img
              src="/assets/aistudio/Suchita_c02a551d.jpeg"
              alt="Suchita Sancheti"
              className="w-8 h-8 rounded-full object-cover object-[50%_18%] border border-[#d4af37]/80 shadow-md shrink-0"
            />
            <span className="leading-snug text-left sm:text-center">
              Fractional COO &amp; Executive Leadership Advisory (Mumbai · Bengaluru · Global) —{' '}
              <strong className="text-[#f3df90] font-bold">Suchita Sancheti</strong>
            </span>
          </div>
        </div>

        {/* 3 Color-Varied Concrete Proof Cards — Compact 1-Col Mobile, 2+1 Tablet, 3-Col Desktop */}
        <div className="hero-reveal-4 mt-6 pt-5 border-t border-[#d4af37]/25 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
          <div className="metric-hover-card p-3.5 sm:p-4 rounded-md bg-gradient-to-br from-[#171821] to-[#111218] border border-[#d4af37]/45 hover:border-[#ebd071] text-white space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-bold text-[#ebd071] px-2 py-0.5 bg-[#d4af37]/12 border border-[#d4af37]/30 rounded-xs">
                Target Capacity
              </span>
              <span className="text-[10px] font-mono text-[#9ca3b5]">01</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#ebd071] tabular-nums leading-tight">
              15–20 hrs/wk*
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#faf4e4]">
              Target Capacity Freed From Firefighting
            </div>
            <p className="text-xs text-[#b8becd] leading-relaxed">
              Stop answering routine team questions and start giving managers clear decision &amp;
              spending boundaries.
            </p>
          </div>

          <div className="metric-hover-card p-3.5 sm:p-4 rounded-md bg-gradient-to-br from-[#112038] to-[#0d1729] border border-[#5f96db]/45 hover:border-[#ebd071] text-white space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-bold text-[#9ac6ff] px-2 py-0.5 bg-[#5f96db]/15 border border-[#5f96db]/35 rounded-xs">
                Target Decision Speed
              </span>
              <span className="text-[10px] font-mono text-[#9ca3b5]">02</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#ebd071] tabular-nums leading-tight">
              ≤72 Hours*
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#faf4e4]">
              Target SLA vs. Multi-Week Committees
            </div>
            <p className="text-xs text-[#b8c6db] leading-relaxed">
              Replace circular status meetings with single-owner 14-day execution sprints and clear
              accountability.
            </p>
          </div>

          <div className="metric-hover-card sm:col-span-2 lg:col-span-1 p-3.5 sm:p-4 rounded-md bg-gradient-to-br from-[#0f241f] to-[#0b1916] border border-[#4ca882]/45 hover:border-[#ebd071] text-white space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-bold text-[#7ad9b0] px-2 py-0.5 bg-[#4ca882]/15 border border-[#4ca882]/35 rounded-xs">
                Definitive Exit
              </span>
              <span className="text-[10px] font-mono text-[#9ca3b5]">03</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#ebd071] tabular-nums leading-tight">
              90 Days
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#faf4e4]">
              Standalone or Sequenced Install
            </div>
            <p className="text-xs text-[#b2cbc1] leading-relaxed">
              We build the operating playbook directly with your leadership bench and exit
              cleanly—no permanent dependency.
            </p>
          </div>
        </div>
        <p className="hero-reveal-4 mt-2.5 text-center text-[10px] font-mono italic text-[#9aa3b5] max-w-3xl mx-auto">
          *Target operating benchmarks measured against each client&apos;s Day-1 baseline; actual
          results vary by starting authority clarity, team readiness, and scope selected.
        </p>
      </div>
    </section>
  );
};
