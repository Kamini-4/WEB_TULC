import React from 'react';
import { VideoPlayer } from './VideoPlayer';
import { ArrowRight, CheckCircle2, HeartHandshake, PlayCircle } from 'lucide-react';

interface VideoBriefingProps {
  onOpenConsultation: () => void;
  onTakeTest: () => void;
}

export const VideoBriefingSection: React.FC<VideoBriefingProps> = ({ onOpenConsultation, onTakeTest }) => {
  return (
    <section id="briefing" className="py-12 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#d4af37]/30 bg-gradient-to-br from-[#0b1322] via-[#101d32] to-[#0c1424] text-[#f8f6f0] relative overflow-hidden">
      <div className="absolute inset-0 hero-ambient-beam pointer-events-none opacity-65" />
      <div className="max-w-[1440px] mx-auto relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left 7 Columns: Persuasive Narrative — "Humans + Architecture" */}
          <div className="lg:col-span-7 space-y-5">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#172844] border border-[#d4af37]/50 text-[#ebd071] text-xs font-mono uppercase font-bold rounded-xs shadow-xs">
              <PlayCircle className="w-3.5 h-3.5 text-[#ebd071]" />
              <span>Direct Founder Briefing · Suchita Sancheti</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight tracking-tight [text-wrap:balance]">
              When You Scale Without Architecture, <br className="hidden sm:inline" />
              <span className="editorial-highlight-dark text-[#ebd071]">You Just Scale Your Personal Exhaustion.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed italic">
              "You hired high-caliber people. You pay top compensation. You hold weekly strategy meetings. Yet somehow, <strong className="text-white not-italic font-bold">every high-stakes decision still lands on your desk at 8:00 PM</strong>. Your team isn't incompetent—they are simply paralyzed by uncodified rules."
            </p>

            {/* The Core Doctrine: Executive Mastery + Fractional COO Architecture */}
            <div className="p-4 sm:p-5 rounded-md bg-[#111827]/90 border border-[#d4af37]/35 shadow-lg space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#ebd071] font-bold">
                <HeartHandshake className="w-4 h-4 text-[#ebd071]" />
                <span>Our Governing Formula: Executive Decoupling + Fractional COO Architecture</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xs bg-[#141416] border border-[#d4af37]/35 space-y-1.5 metric-hover-card">
                  <div className="font-bold text-[#ebd071] flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#ebd071] shrink-0" aria-hidden="true" />
                    <span>Executive Decoupling</span>
                  </div>
                  <p className="text-[#d1d5db] leading-relaxed">
                    We cultivate high-conviction decision-making and leadership autonomy. Senior executives move past defensive consensus cycles to drive initiatives with proactive confidence and total operational ownership.
                  </p>
                </div>

                <div className="p-3.5 rounded-xs bg-[#0e221d] border border-emerald-400/30 space-y-1.5 metric-hover-card">
                  <div className="font-bold text-emerald-300 flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-400 shrink-0" aria-hidden="true" />
                    <span>Fractional COO Architecture</span>
                  </div>
                  <p className="text-[#d1fae5]/90 leading-relaxed">
                    We hard-code your decision thresholds, risk boundaries, and capital signing limits into transparent operational criteria. When criteria are satisfied, teams execute autonomously without founder micromanagement.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/15 text-xs text-white font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>The Outcome: You reclaim 15+ hours weekly, eliminate late-night escalations, and own a high-multiple enterprise that compounds autonomously.</span>
              </div>
            </div>

            {/* Action Row */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={onOpenConsultation}
                className="px-6 py-3 text-xs font-mono font-bold uppercase text-[#0d1526] bg-[#d4af37] hover:bg-[#ebd071] transition-all rounded-xs flex items-center justify-center gap-2 shadow-lg cursor-pointer active:scale-98"
              >
                <span>Request Private Advisory Briefing</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onTakeTest}
                className="px-5 py-3 text-xs font-mono font-bold uppercase text-white hover:text-[#ebd071] bg-white/10 hover:bg-white/15 border border-white/25 transition-colors rounded-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Run Free 5-Domain Scan</span>
              </button>
            </div>

          </div>

          {/* Right 5 Columns: Video Player Card with Gold Frame */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[380px] bg-[#141416] p-3 border-2 border-[#d4af37]/60 rounded-lg shadow-2xl space-y-2.5">
              
              <VideoPlayer 
                videoUrl="https://drive.google.com/file/d/1435SE1X1AMP7jWn7Dwcqx9JD1kHtov7w/view?usp=drive_link" 
                aspectRatio="portrait"
                title="How We Eliminate Founder Dependency and Scale Beyond Operational Bottlenecks"
                className="rounded-sm"
              />

              <div className="text-center px-2 py-1.5 border-t border-white/10">
                <div className="text-xs font-bold text-[#ebd071] uppercase tracking-wider font-mono">
                  Briefing: Scale Beyond Founder Dependency
                </div>
                <div className="text-[11px] text-[#cbd5e1] mt-0.5">
                  Direct briefing with Suchita Sancheti (Fractional COO &amp; Enterprise Architect)
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
