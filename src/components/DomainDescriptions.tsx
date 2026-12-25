import React from 'react';
import {
  Brain,
  Cpu,
  Gauge,
  Shield,
  Layers,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Target,
  DollarSign,
} from 'lucide-react';

interface DomainDescriptionsProps {
  onTakeTest: () => void;
  onOpenConsultation: () => void;
}

export const FIVE_DOMAINS_DATA = [
  {
    number: '01',
    name: 'Executive Focus',
    subLens: 'Quiet Burnout & Attention Protection',
    subtitle: 'Protecting your calendar from daily operational firefighting and quiet burnout',
    oneSentence: 'Frees your mind from daily emergencies and quiet burnout so you can focus on major growth moves, targeting 15+ reclaimed hours every week*.',
    icon: Brain,
    accentBorder: 'border-l-[#0f1c2e]',
    badgeBg: 'bg-[#0f1c2e] text-[#ebd071]',
    iconBox: 'bg-[#0f1c2e] text-[#ebd071] border-[#1f3352]',
    theProblem: 'Founders begin each day with strategic focus, yet constant operational pings, tactical sign-offs, and micro-escalations fracture deep concentration—producing quiet burnout long before quarterly metrics visibly dip. Quiet burnout is often a symptom; executive dependency is the organisational design problem.',
    whatWeAchieve: 'We install strict communication guardrails and asynchronous escalation filters. Routine tactical noise is resolved cleanly by middle management, protecting deep strategic blocks for capital allocation and market expansion.',
    keyMetrics: [
      'Target: 15–20 hours freed weekly* (Day-1 baseline comparison)',
      'Protected 4-hour deep strategic focus blocks',
      'Fewer unscheduled operational pings during strategic work',
    ],
    financialImpact: 'Targets recurring leadership distraction and decision fragmentation across the executive calendar.',
  },
  {
    number: '02',
    name: 'Delegation Fidelity',
    subLens: 'AI Judgment & Written Authority',
    subtitle: 'Codifying AI judgment guardrails and written authority so teams execute cleanly',
    oneSentence: 'Puts your decision standards and AI judgment guardrails in writing so teams execute accurately without seeking permission or creating founder rework.',
    icon: Cpu,
    accentBorder: 'border-l-[#0e221d]',
    badgeBg: 'bg-[#0e221d] text-[#6ee7b7]',
    iconBox: 'bg-[#0e221d] text-[#6ee7b7] border-[#1d453b]',
    theProblem: 'When directives stay verbal, capable managers hesitate or ship AI-accelerated drafts that miss executive judgment criteria—forcing founders back into endless edits and review loops.',
    whatWeAchieve: 'We translate unwritten founder standards into explicit Boundary Covenants, pre-approved spending limits (₹425000–₹4225000+), and clear AI Judgment Guardrails defining what tools draft and where accountable leaders sign off.',
    keyMetrics: [
      'Consistent execution fidelity with written AI judgment guardrails',
      'Minimal founder rework required on senior deliverables',
      'Clear ₹425000–₹4225000+ autonomous authority limits',
    ],
    financialImpact: 'Recovers executive bandwidth and operating momentum lost to managerial hesitation and rework.',
  },
  {
    number: '03',
    name: 'Decision Speed',
    subLens: '72-Hour Decision SLAs & Sustainable Cadence',
    subtitle: 'Replacing frantic meetings with 72-hour decision SLAs and sustainable speed',
    oneSentence: 'Replaces exhausting consensus meetings with clear decision SLAs so your team moves from idea to owned action in 72 hours without burning out.',
    icon: Gauge,
    accentBorder: 'border-l-[#9d7b38]',
    badgeBg: 'bg-[#141416] text-[#ebd071]',
    iconBox: 'bg-[#141416] text-[#ebd071] border-[#d4af37]/50',
    theProblem: 'Initiatives stall inside multi-layered review cycles and status syncs. Teams work longer hours under chronic urgency while agile competitors capture the market opening.',
    whatWeAchieve: 'We replace multi-week committee reviews with calm, repeatable 14-day asynchronous execution loops and 72-hour decision SLAs—building sustainable velocity without team exhaustion.',
    keyMetrics: [
      'Target SLA: eligible decisions compressed toward 72 hours*',
      'Substantial reduction in redundant status meetings',
      'Sustainable 14-day sprint cadence without burnout',
    ],
    financialImpact: 'Accelerates commercial execution while eliminating consensus delay.',
  },
  {
    number: '04',
    name: 'Peer Accountability',
    subLens: 'Influence Without Rank & Fragile Trust',
    subtitle: 'Strengthening fragile trust and enabling cross-functional influence without rank',
    oneSentence: 'Strengthens fragile trust across the leadership bench so peers exercise influence without rank and hold clear standards before work ever reaches the CEO.',
    icon: Shield,
    accentBorder: 'border-l-[#1e3a5f]',
    badgeBg: 'bg-[#102036] text-[#93c5fd]',
    iconBox: 'bg-[#102036] text-[#93c5fd] border-[#25446e]',
    theProblem: 'When cross-functional expectations stay unspoken, trust turns fragile. Capable department heads avoid horizontal tension, lean on formal title, or route peer friction upward to the CEO for mediation.',
    whatWeAchieve: 'We engineer an autonomous peer accountability rhythm: transparent weekly scorecards, explicit cross-functional handoff agreements, and Influence Without Rank protocols that ground psychological safety in predictable fairness.',
    keyMetrics: [
      'Influence without rank across cross-functional leaders',
      'Fragile trust replaced with transparent peer scorecards',
      'Cross-team handoffs resolved horizontally before reaching CEO',
    ],
    financialImpact: 'Protects client retention and delivery consistency while reducing CEO escalation queues.',
  },
  {
    number: '05',
    name: 'Business Independence',
    subLens: 'Stalled Pipelines & Operational Continuity',
    subtitle: 'Eliminating stalled pipelines so growth compounds during a 30-day step-away',
    oneSentence: 'Uncouples revenue pipelines, hiring, and client delivery from daily founder presence so your enterprise compounds cleanly during a live 30-day absence.',
    icon: Layers,
    accentBorder: 'border-l-[#141416]',
    badgeBg: 'bg-[#1b140d] text-[#ebd071]',
    iconBox: 'bg-[#1b140d] text-[#ebd071] border-[#d4af37]/50',
    theProblem: 'Whenever the founder steps away unplugged, commercial pipelines slow down, key client approvals pause, and senior hiring waits—making rest feel risky and creating key-person concentration risk during investor or buyer diligence.',
    whatWeAchieve: 'We decouple sales pipelines, hiring calibration, and client delivery from founder presence, validating operational continuity through a supervised live 30-day absence test prior to Day-90 handover.',
    keyMetrics: [
      'Reduced stalled pipelines during executive travel',
      'Supervised 5-day Executive Absence Simulation (scaling toward 30 days)',
      'Lower key-person concentration risk for board diligence',
    ],
    financialImpact: 'Hypothesised to shift an owner-operator bottleneck toward a more durable, transferable operating model.',
  },
];

export const DomainDescriptions: React.FC<DomainDescriptionsProps> = ({
  onTakeTest,
  onOpenConsultation,
}) => {
  return (
    <div className="bg-[#efe8d8]">
      {/* Midnight Navy Hero Band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b1322] via-[#101e33] to-[#0e221d] text-[#faf6ec] border-b-2 border-[#d4af37]/50">
        <div className="hero-ambient-beam" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 bg-[#142238] border border-[#d4af37]/50 text-[#ebd071] text-[11px] font-mono uppercase font-bold rounded-xs shadow-xs">
              <Layers className="w-3.5 h-3.5 text-[#ebd071]" />
              <span>5-Domain Executive Operating Model</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#faf6ec] leading-tight tracking-tight [text-wrap:balance]">
              The 5 Leadership Domains:{' '}
              <span className="editorial-highlight-dark italic text-[#f5df8c]">
                Eliminating Founder Dependency &amp; Bottlenecks
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed italic">
              Five unified operating domains—Executive Focus, Delegation Fidelity, Decision Speed, Peer Accountability, and Business Independence—built for today&apos;s leadership realities without diagnostic bloat.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onTakeTest}
                className="px-6 py-3 bg-gradient-to-r from-[#d4af37] via-[#ebd071] to-[#c9a236] hover:brightness-105 text-[#0b1322] text-xs font-bold uppercase tracking-wider rounded-sm transition-all shadow-md flex items-center gap-2 cursor-pointer active:scale-98"
              >
                <span>Take The Free 60-Sec Audit Across All 5 Domains</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0b1322]" />
              </button>
              <button
                onClick={onOpenConsultation}
                className="px-5 py-3 bg-[#15243b] hover:bg-[#1c304f] text-[#faf6ec] border border-[#d4af37]/45 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
              >
                <span>Request Private Advisory Briefing</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Warm Champagne Sand Body */}
      <div className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto space-y-5 sm:space-y-6">
        {/* The 5 Dedicated Domain Deep-Dive Cards */}
        <div className="space-y-5">
          {FIVE_DOMAINS_DATA.map((domain) => {
            const Icon = domain.icon;
            return (
              <div
                key={domain.number}
                id={`domain-${domain.number}`}
                className={`fluid-card-lift p-4 sm:p-6 rounded-lg bg-[#fcfbf8] border border-[#d8cebe] border-l-4 ${domain.accentBorder} shadow-sm space-y-4`}
              >
                {/* Domain Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#e8dfd0] gap-2.5">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-md border flex items-center justify-center shadow-sm shrink-0 ${domain.iconBox}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span className={`inline-block px-2 py-0.5 rounded-xs text-[10px] font-mono uppercase font-bold ${domain.badgeBg}`}>
                          Domain {domain.number} · {domain.name}
                        </span>
                        <span className="inline-block px-2 py-0.5 rounded-xs text-[10px] font-mono font-semibold bg-[#f4efe4] text-[#8c6723] border border-[#d4af37]/40">
                          Sub-Lens: {domain.subLens}
                        </span>
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-[#0f1c2e]">
                        {domain.number === '01' && '1. Executive Time Management & Burnout Prevention'}
                        {domain.number === '02' && '2. Delegation Frameworks & AI Governance Guardrails'}
                        {domain.number === '03' && '3. Fast Decision-Making & 14-Day Execution Sprints'}
                        {domain.number === '04' && '4. C-Suite Alignment & Cross-Functional Accountability'}
                        {domain.number === '05' && '5. Succession Readiness & Founder-Independent Operations'}
                      </h2>
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm text-[#57534e] font-medium italic sm:text-right">
                    {domain.subtitle}
                  </div>
                </div>

                {/* One Sentence Mission Callout */}
                <div className="p-4 sm:p-5 rounded-md bg-gradient-to-r from-[#0d1526] to-[#132238] border-l-4 border-[#d4af37] space-y-1.5 text-[#faf6ec]">
                  <div className="text-[11px] font-mono uppercase text-[#ebd071] font-bold flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" />
                    <span>What We Are Trying to Achieve (In One Sentence)</span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-[#faf6ec] leading-snug">
                    &ldquo;{domain.oneSentence}&rdquo;
                  </p>
                </div>

                {/* The Reality Comparison Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                  {/* The Operational Reality */}
                  <div className="p-4 sm:p-5 rounded-md bg-[#fbf4f4] border border-rose-300/80 space-y-2">
                    <div className="font-bold text-rose-950 uppercase text-xs flex items-center gap-1.5 font-mono">
                      <span className="w-2 h-2 rounded-full bg-rose-700" />
                      <span>The Operational Reality (What We See Today)</span>
                    </div>
                    <p className="text-[#4a3b3d] leading-relaxed">
                      {domain.theProblem}
                    </p>
                  </div>

                  {/* What We Architect & Deliver */}
                  <div className="p-4 sm:p-5 rounded-md bg-[#eff7f3] border border-emerald-300/80 space-y-2">
                    <div className="font-bold text-emerald-950 uppercase text-xs flex items-center gap-1.5 font-mono">
                      <span className="w-2 h-2 rounded-full bg-emerald-700" />
                      <span>The Installed Architecture &amp; Outcome</span>
                    </div>
                    <p className="text-[#234235] leading-relaxed">
                      {domain.whatWeAchieve}
                    </p>
                  </div>
                </div>

                {/* Key Deliverables & Financial Impact */}
                <div className="pt-3 border-t border-[#e8dfd0] flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1.5">
                    <span className="font-bold uppercase text-[#0f1c2e] font-mono text-[11px]">
                      Target Operating Markers:
                    </span>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[#3b4252]">
                      {domain.keyMetrics.map((metric, idx) => (
                        <span key={idx} className="flex items-center gap-1.5 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0e6b4e]" />
                          <span>{metric}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="px-4 py-2.5 rounded bg-[#0e221d] border border-[#24594a] text-[#e6f5ee] font-medium shrink-0 flex items-center gap-2 shadow-xs">
                    <DollarSign className="w-4 h-4 text-[#ebd071] shrink-0" />
                    <span>
                      <strong className="text-[#ebd071]">Impact Hypothesis:</strong> {domain.financialImpact}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Professional Boundary & 90-Day Blueprint Link */}
        <div className="p-4 sm:p-5 rounded-md bg-white border-2 border-[#d8cebe] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-xs text-[#3b4252] leading-relaxed max-w-3xl">
            <strong className="text-[#0f1c2e]">*Targets &amp; Professional Boundary:</strong> Numeric
            ranges (15–20 hrs/wk, ≤72h SLAs, absence simulations) represent advisory targets measured
            against each organisation&apos;s Day-1 baseline—not guaranteed universal results.
            All diagnostics and proprietary indices are structured organisational advisory tools,
            not clinical evaluations or validated psychometric scales.
          </p>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              try {
                window.history.pushState(null, '', '/services');
                window.dispatchEvent(new PopStateEvent('popstate'));
                setTimeout(() => {
                  document
                    .getElementById('executive-focus-blueprint')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 180);
              } catch {}
            }}
            className="shrink-0 px-4 py-2.5 bg-[#0f1c2e] hover:bg-[#172b47] text-[#ebd071] border border-[#d4af37]/60 text-xs font-mono font-bold uppercase tracking-wider rounded-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>See Day 1–90 Blueprint</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Bottom Conversion Card */}
        <div className="p-6 sm:p-9 rounded-lg bg-gradient-to-br from-[#0b1322] via-[#101e33] to-[#0e221d] text-white border-2 border-[#d4af37] space-y-4 shadow-xl text-center max-w-3xl mx-auto">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#ebd071] font-bold">
            5-Domain Diagnostic Instrument
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#faf6ec] tracking-tight">
            Ready to See Where Your Company Leaks Margin?
          </h3>
          <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed max-w-xl mx-auto">
            Take the 60-second Free Audit. It measures your organization across all 5 domains and today&apos;s 6 leadership realities, quantifies your exact cost of inaction, and generates a complete multi-page 90-Day Executive Architecture PDF Report.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onTakeTest}
              className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-[#d4af37] via-[#ebd071] to-[#c9a236] hover:brightness-105 text-[#0b1322] font-bold text-xs uppercase tracking-wider rounded-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <span>Launch Free 5-Domain Audit (60 Sec)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-6 py-3.5 bg-[#15243b] hover:bg-[#1c304f] text-[#faf6ec] font-semibold text-xs uppercase tracking-wider rounded-sm border border-[#d4af37]/45 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Confidential Executive Inquiry</span>
            </button>
          </div>

          {/* Navigation Back Button */}
          <div className="pt-4 border-t border-[#243857] flex items-center justify-center">
            <button
              onClick={() => {
                try {
                  window.history.pushState(null, '', '/');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                } catch {}
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Go back"
              title="Go back"
              className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-[#192b46] transition-colors cursor-pointer flex items-center justify-center min-w-[36px] min-h-[36px]"
            >
              <ArrowLeft className="w-5 h-5 text-[#ebd071]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
