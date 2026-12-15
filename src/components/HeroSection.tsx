import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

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
      className="relative pt-10 pb-10 sm:pt-12 sm:pb-14 border-b-2 border-[#d4af37]/60 bg-gradient-to-b from-[#0b101b] via-[#111726] to-[#0d121d] text-[#f8f5ec] overflow-hidden"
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
        {/* Immediate Point — Authoritative Frontpage Manifesto */}
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h1 className="hero-reveal-1 fluid-h1 italic font-bold text-[#faf6ec] tracking-tight font-serif [text-wrap:balance]">
            Management is about compliance.{' '}
            <span className="text-[#ebd071] block sm:inline">Leadership is about courage.</span>
          </h1>

          <div className="hero-reveal-2 space-y-3.5 max-w-3xl mx-auto">
            <p className="fluid-lead text-[#e7e2d6] font-normal">
              When organizations stall, it is rarely a strategy problem. It is almost always an{' '}
              <strong className="editorial-highlight-dark font-bold text-[#f6df8c]">
                architecture problem.
              </strong>{' '}
              Consensus diffuses authority across endless decks. Decisive mandate demands{' '}
              <strong className="editorial-highlight-dark font-bold text-[#f6df8c]">
                sovereign clarity.
              </strong>
            </p>

            <p className="text-sm sm:text-base text-[#c4c8d4] font-normal leading-relaxed max-w-2xl mx-auto">
              We re-architect the operating system in{' '}
              <strong className="editorial-highlight-dark font-bold text-[#f6df8c]">90 days</strong>{' '}
              so leadership operates with{' '}
              <strong className="editorial-highlight-dark font-bold text-[#f6df8c]">
                total velocity
              </strong>{' '}
              — without endless consensus committees, bureaucratic approval bottlenecks, and
              key-person operational drag.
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
                'Regenerative Speed',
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

          <div className="hero-reveal-3 pt-1 flex items-center justify-center gap-2 text-xs text-[#b7bccb] px-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#ebd071] shrink-0" />
            <span className="leading-snug">
              Fractional COO &amp; Operating Architecture by{' '}
              <strong className="text-[#f3df90] font-bold">Suchita Sancheti</strong> · Confidential
              &amp; Non-Advisory
            </span>
          </div>
        </div>

        {/* 3 Color-Varied Concrete Proof Cards — Fluid 1-Col Mobile, 2+1 Tablet, 3-Col Desktop */}
        <div className="hero-reveal-4 mt-8 sm:mt-9 pt-6 sm:pt-7 border-t border-[#d4af37]/25 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="metric-hover-card p-5 rounded-md bg-gradient-to-br from-[#171821] to-[#111218] border border-[#d4af37]/45 hover:border-[#ebd071] text-white space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-bold text-[#ebd071] px-2 py-0.5 bg-[#d4af37]/12 border border-[#d4af37]/30 rounded-xs">
                Executive Capacity
              </span>
              <span className="text-[10px] font-mono text-[#9ca3b5]">01</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#ebd071] tabular-nums">
              15–20 hrs/wk
            </div>
            <div className="text-sm font-bold text-[#faf4e4]">
              Reclaimed From Daily Firefighting
            </div>
            <p className="text-xs text-[#b8becd] leading-relaxed">
              Stop answering routine team questions and start giving managers clear decision &amp;
              spending boundaries.
            </p>
          </div>

          <div className="metric-hover-card p-5 rounded-md bg-gradient-to-br from-[#112038] to-[#0d1729] border border-[#5f96db]/45 hover:border-[#ebd071] text-white space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-bold text-[#9ac6ff] px-2 py-0.5 bg-[#5f96db]/15 border border-[#5f96db]/35 rounded-xs">
                Decision Speed
              </span>
              <span className="text-[10px] font-mono text-[#9ca3b5]">02</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#ebd071] tabular-nums">
              72 Hours
            </div>
            <div className="text-sm font-bold text-[#faf4e4]">
              Decision Velocity vs. 6-Week Committees
            </div>
            <p className="text-xs text-[#b8c6db] leading-relaxed">
              Replace circular status meetings with single-owner 14-day execution sprints and clear
              accountability.
            </p>
          </div>

          <div className="metric-hover-card sm:col-span-2 lg:col-span-1 p-5 rounded-md bg-gradient-to-br from-[#0f241f] to-[#0b1916] border border-[#4ca882]/45 hover:border-[#ebd071] text-white space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-bold text-[#7ad9b0] px-2 py-0.5 bg-[#4ca882]/15 border border-[#4ca882]/35 rounded-xs">
                Definitive Exit
              </span>
              <span className="text-[10px] font-mono text-[#9ca3b5]">03</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#ebd071] tabular-nums">
              90 Days
            </div>
            <div className="text-sm font-bold text-[#faf4e4]">
              Complete System Install With Exit Date
            </div>
            <p className="text-xs text-[#b2cbc1] leading-relaxed">
              We build the operating playbook directly with your leadership bench and exit
              cleanly—no permanent dependency.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
