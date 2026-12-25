import React from 'react';
import { Brain, Cpu, Zap, Shield, Layers, ArrowRight } from 'lucide-react';

interface DomainPreviewBannerProps {
  onOpenDomains: () => void;
  onTakeTest: () => void;
}

export const DomainPreviewBanner: React.FC<DomainPreviewBannerProps> = ({
  onOpenDomains,
  onTakeTest
}) => {
  const domains = [
    {
      num: '01',
      pillar: 'Executive Focus',
      title: '1. Executive Time Management & Burnout Prevention',
      mission: 'Targets 15+ hours freed weekly* from daily firefighting and quiet burnout.',
      icon: Brain,
    },
    {
      num: '02',
      pillar: 'Delegation Fidelity',
      title: '2. Delegation Frameworks & AI Governance Guardrails',
      mission: 'Codifies written authority limits and AI judgment guardrails so teams execute cleanly.',
      icon: Cpu,
    },
    {
      num: '03',
      pillar: 'Decision Speed',
      title: '3. Fast Decision-Making & 14-Day Execution Sprints',
      mission: 'Targets ≤72-hour decision SLAs* and sustainable 14-day execution sprints.',
      icon: Zap,
    },
    {
      num: '04',
      pillar: 'Peer Accountability',
      title: '4. C-Suite Alignment & Cross-Functional Accountability',
      mission: 'Builds influence without rank and weekly peer scorecards before tension reaches your desk.',
      icon: Shield,
    },
    {
      num: '05',
      pillar: 'Business Independence',
      title: '5. Succession Readiness & Founder-Independent Operations',
      mission: 'Uncouples pipelines and delivery, tested via a supervised absence simulation.',
      icon: Layers,
    },
  ];

  return (
    <section id="domains-preview" className="py-6 sm:py-8 border-b border-[#e5decfe0] bg-[#f2ede2] relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-4 gap-2.5">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-[#9d7b38] font-bold mb-1">
              <Layers className="w-3.5 h-3.5 text-[#9d7b38]" />
              <span>The 5 Canonical Leadership Domains</span>
            </div>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#17181c]">
              How We Resolve Founder Dependency:{' '}
              <span className="italic text-[#8a6723]">5 Core Leadership Systems</span>
            </h2>
          </div>

          <button
            onClick={onOpenDomains}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#17181c] hover:text-[#9d7b38] transition-colors cursor-pointer py-1 self-start sm:self-auto shrink-0"
          >
            <span>Explore 5 Domains Guide</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#9d7b38]" />
          </button>
        </div>

        {/* 5 Compact Cards (Sideways snap scroll on mobile/tablet, 5-col grid on desktop) */}
        <div
          data-horizontal-scroll="true"
          className="flex gap-3 overflow-x-auto touch-scroll-x snap-x snap-mandatory pb-2 lg:grid lg:grid-cols-5 lg:overflow-x-visible lg:pb-0"
        >
          {domains.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.num}
                onClick={onOpenDomains}
                className="shrink-0 w-[250px] sm:w-[270px] lg:w-auto snap-start p-3 sm:p-3.5 rounded-md bg-white border border-[#d8cebe] hover:border-[#9d7b38] shadow-2xs hover:shadow-sm transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#9d7b38] font-bold">
                    <span>DOMAIN {d.num}</span>
                    <Icon className="w-3.5 h-3.5 text-[#9d7b38] group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-xs sm:text-[13px] font-bold text-[#17181c] group-hover:text-[#9d7b38] transition-colors leading-snug">
                    {d.title}
                  </h3>
                  <p className="text-[11px] text-[#555861] leading-relaxed">
                    <strong className="text-[#17181c]">{d.pillar}:</strong> {d.mission}
                  </p>
                </div>

                <div className="pt-2 mt-1.5 border-t border-[#f0eade] text-[10px] font-bold text-[#9d7b38] uppercase flex items-center justify-between">
                  <span>Learn more</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
