import React, { useRef } from 'react';
import {
  PlayCircle,
  ClipboardCheck,
  Layers,
  Briefcase,
  ArrowRight,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

interface ExecutiveNextStepGuideProps {
  onWatchBriefing: () => void;
  onStartAssessment: () => void;
  onViewDomains: () => void;
  onExploreServices: () => void;
}

export const ExecutiveNextStepGuide: React.FC<ExecutiveNextStepGuideProps> = ({
  onWatchBriefing,
  onStartAssessment,
  onViewDomains,
  onExploreServices,
}) => {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (dir: 'left' | 'right') => {
    railRef.current?.scrollBy({
      left: dir === 'right' ? 300 : -300,
      behavior: 'smooth',
    });
  };
  const steps = [
    {
      num: '01',
      label: 'Start Here',
      title: 'Watch the Briefing',
      detail: 'Hear Suchita outline how founder bottlenecks form and dissolve.',
      icon: PlayCircle,
      action: onWatchBriefing,
      accent: 'from-[#d4af37]/25 to-[#16233a]',
      highlight: true,
    },
    {
      num: '02',
      label: '60 Seconds',
      title: 'Take the Assessment',
      detail: 'Score your leadership system across all 5 operational domains.',
      icon: ClipboardCheck,
      action: onStartAssessment,
      accent: 'from-[#1a3357]/60 to-[#0f1c2e]',
      highlight: false,
    },
    {
      num: '03',
      label: 'Framework',
      title: 'See 5 Core Systems',
      detail: 'Inspect decision SLAs, authority rules & absence readiness.',
      icon: Layers,
      action: onViewDomains,
      accent: 'from-[#10382e]/60 to-[#0e221d]',
      highlight: false,
    },
    {
      num: '04',
      label: 'Execution',
      title: 'Services & 90-Day Plan',
      detail: 'Compare fixed INR tracks, scope options & Day-90 handover.',
      icon: Briefcase,
      action: onExploreServices,
      accent: 'from-[#2e2315]/70 to-[#141416]',
      highlight: false,
    },
  ];

  return (
    <section
      aria-label="Founder message and guided next steps"
      className="bg-gradient-to-b from-[#0b101b] via-[#0e1726] to-[#0b1322] border-b-2 border-[#d4af37]/50 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto space-y-5 sm:space-y-6 relative z-10">
        {/* Official Founder Keynote Banner — High-Resolution Trust Anchor */}
        <div className="rounded-md overflow-hidden border-2 border-[#d4af37]/65 shadow-[0_18px_45px_-18px_rgba(0,0,0,0.8)] bg-[#060c1f] relative group">
          <img
            src="/assets/aistudio/suchita-sancheti-linkedin-banner_2x_97d6c6dc.png"
            alt="The Unbounded Leadership Co. — Leaders set the direction. Teams carry it. Systems make sure it arrives. Suchita Sancheti"
            className="w-full h-auto block object-cover"
            width="1584"
            height="396"
            loading="eager"
          />
          <div className="px-4 py-2 bg-[#080f1f]/95 border-t border-[#d4af37]/40 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-[#e5dcc5]">
            <div className="flex items-center gap-2 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#ebd071] shrink-0" />
              <span>
                Principal-Led Advisory ·{' '}
                <em className="italic text-[#f5df8c]">Zero Junior Handoffs</em>
              </span>
            </div>
            <button
              type="button"
              onClick={onWatchBriefing}
              className="inline-flex items-center gap-1.5 text-[#ebd071] hover:text-white font-bold cursor-pointer min-h-[32px]"
            >
              <span>Watch Suchita&apos;s Briefing Below</span>
              <ArrowDown className="w-3.5 h-3.5 animate-nudge-down" />
            </button>
          </div>
        </div>

        {/* Motion-Guided "Where To Go Next" Pathway */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase text-[#ebd071] font-bold block">
                Your Guided Next Steps
              </span>
              <h2 className="text-lg sm:text-2xl font-bold text-[#faf6ec] font-serif leading-tight">
                Not Sure Where To Go Next?{' '}
                <span className="italic text-[#ebd071]">Follow This 4-Step Path.</span>
              </h2>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="inline-flex items-center gap-2 text-xs text-[#cbd5e1]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="play-halo-ring absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-70" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ebd071]" />
                </span>
                <span className="italic">Scroll sideways or start at Step 01</span>
              </div>
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => scrollRail('left')}
                  aria-label="Scroll steps left"
                  className="w-8 h-8 rounded-xs bg-[#142033] hover:bg-[#1e304d] border border-[#d4af37]/50 text-[#ebd071] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail('right')}
                  aria-label="Scroll steps right"
                  className="w-8 h-8 rounded-xs bg-[#142033] hover:bg-[#1e304d] border border-[#d4af37]/50 text-[#ebd071] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Animated Gold Progress Connector Track (Desktop) */}
          <div className="hidden lg:block relative h-[2px] w-full bg-[#d4af37]/20 rounded-full overflow-hidden">
            <div className="journey-rail-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#f3e198] to-transparent" />
          </div>

          <div
            ref={railRef}
            data-horizontal-scroll="true"
            className="flex gap-3 overflow-x-auto touch-scroll-x snap-x snap-mandatory pb-2 lg:grid lg:grid-cols-4 lg:overflow-x-visible lg:pb-0"
          >
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={step.action}
                  className={`metric-hover-card shrink-0 w-[260px] sm:w-[290px] lg:w-auto snap-start text-left p-4 rounded-md border transition-all cursor-pointer flex flex-col justify-between gap-2.5 min-h-[124px] bg-gradient-to-br ${step.accent} ${
                    step.highlight
                      ? 'border-[#ebd071] shadow-[0_0_24px_-8px_rgba(212,175,55,0.5)]'
                      : 'border-[#d4af37]/35 hover:border-[#ebd071]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-xs bg-[#0b1322]/85 border border-[#d4af37]/45 text-[#ebd071]">
                      <Icon className="w-3 h-3 text-[#ebd071]" />
                      <span>
                        {step.num} · {step.label}
                      </span>
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 text-[#ebd071] shrink-0 ${
                        idx === 0 ? 'animate-nudge-right' : 'opacity-80'
                      }`}
                    />
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold text-[#faf6ec] leading-snug">
                      {step.title}
                    </div>
                    <p className="text-xs text-[#cbd5e1] leading-relaxed mt-0.5">{step.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
