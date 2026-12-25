import React from 'react';
import {
  Compass,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Target,
  Phone,
  Mail,
  Scale,
  Building2,
  Check,
  X,
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon } from './SocialIcons';

interface AboutSectionProps {
  onOpenConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section
      id="about"
      className="py-6 sm:py-8 px-3 sm:px-6 lg:px-8 border-b border-[#d9ceb8] bg-[#efe8d8] text-black relative"
    >
      <div className="max-w-[1440px] mx-auto space-y-5">
        {/* Section Header — Balanced Architectural Dignity */}
        <div className="max-w-3xl mx-auto text-center space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-[#0f1c2e] text-[#ebd071] border border-[#d4af37]/50 rounded-xs text-[10px] font-mono uppercase font-bold shadow-xs">
            <Compass className="w-3 h-3 text-[#ebd071]" />
            <span>The Fractional COO &amp; Decoupling Standard</span>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-[1.85rem] font-black text-[#12141a] tracking-tight leading-tight">
            &ldquo;You Didn&apos;t Build An Empire To{' '}
            <span className="editorial-highlight-light italic text-[#8a6723]">
              Remain Trapped In Its Machinery.
            </span>
            &rdquo;
          </h2>

          <p className="text-xs sm:text-[13.5px] text-[#2d3038] leading-relaxed italic max-w-xl mx-auto">
            Founded by <strong className="text-[#8a6723] not-italic font-bold">Suchita Sancheti</strong>{' '}
            — eliminating founder dependency, scaling without the founder, and installing Fractional
            COO operating systems in{' '}
            <strong className="text-[#8a6723] not-italic font-bold">90 days</strong>.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* PART 1: FOUNDER TRUST CARD & LETTER (BALANCED OBSIDIAN & IVORY HARMONY)   */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: Official Executive Insignia & Direct Contact Card */}
          <div className="lg:col-span-4 bg-[#0c0d14] border-2 border-[#d4af37] rounded-md p-4 sm:p-5 shadow-xl flex flex-col justify-between space-y-3.5 text-[#f5ebd7] relative">
            {/* Authentic Founder Portrait Frame With Official Corner Crest */}
            <div className="relative w-full aspect-[4/5] max-w-[300px] mx-auto rounded-xs overflow-hidden border-2 border-[#d4af37] shadow-2xl bg-[#050608]">
              <img
                src="/assets/aistudio/Suchita_c02a551d.jpeg"
                alt="Suchita Sancheti — Founder & Fractional COO Architect, The Unbounded Leadership Co."
                className="w-full h-full object-cover object-[50%_18%] scale-[1.03]"
                width="360"
                height="450"
                loading="eager"
              />

              {/* Subtle Official Crest Badge */}
              <div className="absolute top-2.5 right-2.5 w-11 h-11 rounded-full bg-[#060c1f]/90 border border-[#d4af37]/80 p-1 shadow-lg">
                <img
                  src="/assets/tulc-gold-navy-crest.webp"
                  alt="TULC Official Crest"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#06070a]/90 via-transparent to-transparent" />

              <div className="absolute bottom-2 left-2 right-2 bg-[#0a0b0f]/92 backdrop-blur-md px-3 py-1.5 rounded-xs border border-[#d4af37]/70 flex items-center justify-between pointer-events-none shadow-xl">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#f3e5ab] font-bold">
                    Suchita Sancheti
                  </div>
                  <div className="text-[9px] font-mono uppercase tracking-widest text-[#d4af37]">
                    Founder &amp; Enterprise Architect
                  </div>
                </div>
                <span className="text-[8px] font-mono text-[#d4af37] uppercase tracking-widest font-bold">
                  Principal
                </span>
              </div>
            </div>

            {/* Quick Title & Bio */}
            <div className="space-y-1">
              <div className="text-xl font-bold text-[#f3e5ab] font-serif leading-tight">
                Suchita Sancheti
              </div>
              <div className="text-xs font-bold text-[#d4af37] uppercase font-mono tracking-wider">
                Founder &amp; Fractional COO Architect
              </div>
              <p className="text-xs text-[#ded8cb] leading-relaxed">
                Eliminating founder dependency through Fractional COO operating systems, executive
                cadences, and autonomous scaling across India, the Middle East, and globally.
              </p>
            </div>

            {/* 4 Concrete Advisory Commitments */}
            <div className="py-2.5 px-3 rounded-xs bg-[#11131c] border border-[#d4af37]/40 space-y-1.5 text-[11px] text-[#f5ebd7]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span className="font-semibold text-[#f3e5ab]">
                  Direct 1-on-1 engagement (Zero junior staff handoffs)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span>Strict 90-day runway with definitive exit date</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span>5-Domain Executive Operations Diagnostic</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span>Mutual NDA &amp; Chatham House Confidentiality</span>
              </div>
            </div>

            {/* Verified Direct Channels & Consultation Trigger */}
            <div className="space-y-2 pt-1">
              <div className="p-2.5 rounded-xs bg-[#11131c] border border-[#d4af37]/50 space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between border-b border-[#d4af37]/30 pb-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#d4af37] font-bold">
                    Direct Advisory Desk
                  </span>
                  <div className="flex items-center gap-2.5">
                    <a
                      href="https://www.linkedin.com/in/suchita-sancheti"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="text-[#d4af37] hover:text-[#f3e5ab] transition-colors"
                    >
                      <LinkedinIcon className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://www.instagram.com/transformingleadership"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="text-[#d4af37] hover:text-[#f3e5ab] transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-1.5 text-[11px] min-w-0">
                  <a
                    href="tel:+919325346704"
                    className="flex items-center gap-1.5 text-[#f3e5ab] hover:text-[#d4af37] font-bold shrink-0"
                  >
                    <Phone className="w-3 h-3 text-[#d4af37] shrink-0" />
                    <span>+91 9325346704</span>
                  </a>
                  <a
                    href="mailto:suchita@theunboundedleadership.com"
                    className="flex items-center gap-1.5 text-[#ded8cb] hover:text-[#f3e5ab] font-medium min-w-0 break-all sm:break-normal"
                  >
                    <Mail className="w-3 h-3 text-[#d4af37] shrink-0" />
                    <span className="truncate">suchita@theunboundedleadership.com</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="btn-motion-sheen w-full py-2.5 px-3 bg-gradient-to-r from-[#d4af37] via-[#f5e6b3] to-[#d4af37] hover:brightness-105 text-[#0c0d12] text-xs font-mono font-black uppercase tracking-wider rounded-xs transition-all flex items-center justify-center gap-1.5 shadow-md cursor-pointer active:scale-98"
              >
                <span>Initiate Private Dialogue</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0c0d12]" />
              </button>
            </div>
          </div>

          {/* Right Column: Personal Letter & Color-Varied Core Architecture Metrics */}
          <div className="lg:col-span-8 bg-white border-2 border-[#d8cebe] rounded-md p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4 text-black">
            {/* Top Bar of Personal Letter */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebdcc0] pb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#9d7b38] shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#0f1c2e] font-black">
                  A Personal Letter From Suchita Sancheti
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#0f1c2e] bg-[#f4efe3] px-2.5 py-0.5 rounded-xs border border-[#d8cebe] font-bold">
                Confidential Executive Brief
              </span>
            </div>

            {/* The Letter Body */}
            <div className="space-y-3 text-xs sm:text-[13.5px] text-[#17181c] font-serif leading-relaxed">
              <p>
                <strong className="text-[#0f1c2e] text-sm sm:text-base font-bold">
                  Dear Founder &amp; Executive Leader,
                </strong>
              </p>
              <p>
                You built your organization with extraordinary vision, grit, and personal instinct.
                In the early days, being in every room and approving every decision was your
                greatest competitive advantage.
              </p>
              <p>
                But past $5M or $20M in revenue, that exact superpower becomes your single biggest
                operational bottleneck. You hired smart, capable leaders. You pay top compensation.
                Yet somehow, <em className="italic">every complex issue still reaches your desk at 8:00 PM.</em> Your team
                hesitates not from lack of ambition, but because your decision boundaries are{' '}
                <em className="italic">stored in your head rather than hard-coded into the architecture.</em>
              </p>
              <p className="italic text-sm sm:text-base text-[#0f1c2e] bg-[#faf6ee] p-4 rounded-xs border-l-4 border-[#c99e2d] border-y border-r border-y-[#e6dac0] border-r-[#e6dac0] font-semibold">
                &ldquo;When you scale without architecture, you just scale your personal exhaustion.
                True leadership isn&apos;t being indispensable to daily operations—it is building an
                enterprise that executes with{' '}
                <span className="editorial-highlight-light text-[#8a6723] font-bold">
                  written clarity and accountability
                </span>{' '}
                whether you are in the boardroom or halfway across the globe.&rdquo;
              </p>
              <p>
                We do not deliver theoretical slide decks. We partner with you directly for{' '}
                <strong className="editorial-highlight-light text-[#8a6723]">90 days</strong> to
                codify decision rights, install asynchronous execution cadences, and build an
                operating system that reduces founder dependency and strengthens operational
                resilience.
              </p>
            </div>

            {/* 4 Quantitative Sovereign Metrics Grid — Refined Sovereign Color Variation */}
            <div className="pt-3.5 border-t border-[#ebdcc0] grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
              <div className="metric-hover-card p-3 rounded-xs bg-[#141416] border border-[#d4af37]/55 shadow-xs">
                <div className="font-mono text-lg font-black text-[#ebd071] tabular-nums">
                  90 Days
                </div>
                <div className="text-[10px] font-mono uppercase text-[#f3e5ab] font-bold">
                  Strict Runway
                </div>
              </div>
              <div className="metric-hover-card p-3 rounded-xs bg-[#0f1c2e] border border-[#5f96db]/50 shadow-xs">
                <div className="font-mono text-lg font-black text-[#ebd071] tabular-nums">
                  15+ Hrs*
                </div>
                <div className="text-[10px] font-mono uppercase text-[#b8d4fa] font-bold">
                  Target Freed/Wk
                </div>
              </div>
              <div className="metric-hover-card p-3 rounded-xs bg-[#0f231e] border border-[#4ca882]/50 shadow-xs">
                <div className="font-mono text-lg font-black text-[#ebd071] tabular-nums">
                  5–30 Day
                </div>
                <div className="text-[10px] font-mono uppercase text-[#a8e6ca] font-bold">
                  Absence Simulation
                </div>
              </div>
              <div className="metric-hover-card p-3 rounded-xs bg-[#241a12] border border-[#d4af37]/55 shadow-xs">
                <div className="font-mono text-lg font-black text-[#ebd071] tabular-nums">
                  100.00%
                </div>
                <div className="text-[10px] font-mono uppercase text-[#f3d9a4] font-bold">
                  IP Owned Forever
                </div>
              </div>
            </div>
            <p className="text-[10px] font-mono text-[#5a5d66] text-right -mt-2">
              *Target benchmark measured against Day-1 baseline; outcomes vary by scope and team readiness.
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PART 2: EXECUTIVE MISSION, VISION & GOVERNANCE PHILOSOPHY (ALWAYS VISIBLE) */}
        {/* ========================================================================= */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-1">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8a6723] font-black block mb-1">
                Operating Philosophy &amp; Board Governance
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-[#0f1c2e] font-serif leading-tight">
                Our Approach:{' '}
                <span className="italic text-[#8a6723]">Systems Engineering &amp; Executive Governance</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Vision Statement — Deep Sovereign Midnight Navy */}
            <div className="metric-hover-card p-5 sm:p-6 rounded-md bg-gradient-to-br from-[#0e192b] to-[#13223a] border-2 border-[#d4af37]/60 text-white shadow-md space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#ebd071] font-black tracking-wider">
                  <Target className="w-4 h-4 text-[#ebd071]" />
                  <span>Our Executive Vision</span>
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#f3e5ab] rounded-xs font-bold">
                  Perpetual Autonomy
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#faf4e4] font-serif leading-snug">
                Enterprises Operating Beyond Founder Dependency.
              </h3>
              <p className="text-xs sm:text-[13.5px] text-[#d5deed] leading-relaxed italic">
                &ldquo;A business world where great enterprises outlive the personal stamina of their
                founders, executing with autonomous precision and durable accountability.&rdquo;
              </p>
            </div>

            {/* Mission Statement — Deep Sovereign Emerald-Obsidian */}
            <div className="metric-hover-card p-5 sm:p-6 rounded-md bg-gradient-to-br from-[#0e221d] to-[#132e27] border-2 border-[#d4af37]/60 text-white shadow-md space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#ebd071] font-black tracking-wider">
                  <Building2 className="w-4 h-4 text-[#ebd071]" />
                  <span>Our Executive Mission</span>
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 bg-[#4ca882]/20 border border-[#4ca882]/45 text-[#a8e6ca] rounded-xs font-bold">
                  90-Day Mandate
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#faf4e4] font-serif leading-snug">
                Permanent Founder Decoupling Within 90 Days.
              </h3>
              <p className="text-xs sm:text-[13.5px] text-[#cfe3da] leading-relaxed italic">
                &ldquo;To systematically liberate visionary builders from daily operational drag by
                codifying executive decision boundaries into an autonomous operating architecture
                that endures.&rdquo;
              </p>
            </div>
          </div>

          {/* Governance Philosophy Strip */}
          <div className="p-4 sm:p-5 rounded-md bg-white border-2 border-[#d8cebe] shadow-xs space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#8a6723] font-black tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#8a6723]" />
              <span>The Governance Philosophy: Systems Engineering Meets Stewardship</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-[13px] text-[#2d3038] font-serif leading-relaxed">
              <div className="p-3 rounded-xs bg-[#faf7f0] border border-[#e5dcc9]">
                <strong className="text-[#0f1c2e] block mb-1">
                  1. Architectural Rigor (Suchita Sancheti):
                </strong>
                Treating the leadership operating system as an engineering blueprint. If an
                enterprise requires the founder&apos;s daily intervention to function, its
                architecture has simply been outgrown. We replace tacit instincts with documented operating standards.
              </div>
              <div className="p-3 rounded-xs bg-[#faf7f0] border border-[#e5dcc9]">
                <strong className="text-[#0f1c2e] block mb-1">
                  2. Executive Stewardship &amp; Governance Psychology:
                </strong>
                Aligning founder psychology with board governance. Decoupling requires intentional
                transition—shifting from tactical identity into high-altitude stewardship and
                durable operational resilience.
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PART 3: THE COMPARISON TABLE (BALANCED ARCHITECTURAL LEDGER)               */}
        {/* ========================================================================= */}
        <div
          id="comparison"
          className="bg-white border-2 border-[#d8cebe] rounded-md shadow-sm overflow-hidden scroll-mt-20"
        >
          {/* Header Bar of the Comparison Table */}
          <div className="py-3 px-4 bg-[#0f1c2e] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-[#d4af37]">
            <div>
              <div className="flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-[#ebd071]" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#ebd071] font-bold">
                  The Executive Decoupling Ledger
                </span>
              </div>
              <h2 className="font-serif text-base sm:text-lg font-bold text-[#faf4e4] mt-0.5">
                Fractional COO vs.{' '}
                <span className="italic text-[#ebd071]">Traditional Management Consulting Firms</span>
              </h2>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#ebd071] bg-[#09111d] px-2.5 py-0.5 rounded-xs border border-[#d4af37]/60 shrink-0 self-start sm:self-auto font-bold">
              Tangible Executive Outcomes
            </span>
          </div>

          {/* Mobile Native Stacked Comparison Cards (Zero Horizontal Scroll on Phones) */}
          <div className="md:hidden divide-y divide-[#ebdcc0]">
            {[
              {
                dim: 'Primary Deliverable & Outcome',
                otherTitle: '200-Slide Deck & Theory',
                otherBody: 'Unimplemented advice; you stay trapped in the daily firefighting machinery.',
                tulcTitle: 'Codified Decoupled OS in 90 Days',
                tulcBody: 'Autonomous infrastructure installed directly into your team with strict exit date.',
              },
              {
                dim: 'Your Weekly Operational Drag',
                otherTitle: '+6–10 hrs/wk Added Overhead',
                otherBody: 'More status check-ins and homework that add work just managing the consultants.',
                tulcTitle: 'Targets 15+ Reclaimed Hrs/Wk*',
                tulcBody: 'Redesigns recurring status meetings into 14-day asynchronous execution loops.',
              },
              {
                dim: 'Diligence & Key-Person Risk',
                otherTitle: 'Unchanged Founder Reliance',
                otherBody: 'Acquirers and boards still flag single-point founder dependency during diligence.',
                tulcTitle: 'Reduced Key-Person Risk',
                tulcBody: 'Uncouples revenue, hiring, and client delivery from founder dependency with documented ownership.',
              },
              {
                dim: 'Engagement Runway & Dependency',
                otherTitle: 'Indefinite & Open-Ended',
                otherBody: 'Incentivized to stay forever by billing hourly or monthly without finishing.',
                tulcTitle: 'Strict 90 Days With Exit Date',
                tulcBody: 'We build your self-running system, train your leads, and exit completely.',
              },
              {
                dim: 'Who Sits In Your Boardroom',
                otherTitle: 'Junior Analysts & Associates',
                otherBody: 'Sold by senior partners, but handed off to inexperienced recent graduates.',
                tulcTitle: 'Founder Suchita Sancheti Directly',
                tulcBody: 'Zero juniors. Direct 1-on-1 strategic immersion with proven enterprise architect.',
              },
            ].map((row) => (
              <div key={row.dim} className="p-3.5 space-y-2.5 bg-white">
                <div className="font-serif text-xs font-black uppercase text-[#0f1c2e]">
                  {row.dim}
                </div>
                <div className="grid grid-cols-1 gap-2 text-xs">
                  <div className="p-2.5 rounded-xs bg-[#fff8f8] border border-rose-200/80 space-y-0.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-rose-800 font-bold">
                      <X className="w-3 h-3 text-rose-700 shrink-0" />
                      <span>Other Advisory Firms</span>
                    </div>
                    <div className="font-semibold text-rose-800">{row.otherTitle}</div>
                    <p className="text-zinc-800 leading-snug">{row.otherBody}</p>
                  </div>
                  <div className="p-2.5 rounded-xs bg-[#faf6ee] border border-[#d4af37]/70 border-l-4 border-l-[#9d7b38] space-y-0.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#0f1c2e] font-black">
                      <Check className="w-3 h-3 text-emerald-700 shrink-0" />
                      <span>The Unbounded Leadership Co.</span>
                    </div>
                    <div className="font-bold text-[#8a6723]">{row.tulcTitle}</div>
                    <p className="text-[#17181c] leading-snug">{row.tulcBody}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tablet & Desktop Side-by-Side Table */}
          <div className="hidden md:block overflow-x-auto touch-scroll-x">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="border-b border-[#d8cebe] bg-[#f0eade]">
                  <th className="py-2.5 px-3 text-[10px] font-mono uppercase tracking-wider text-black font-bold w-[22%]">
                    Strategic Dimension
                  </th>
                  <th className="py-2.5 px-3 text-[10px] font-mono uppercase tracking-wider text-rose-900 font-bold w-[39%] bg-[#fdf2f2] border-x border-[#ebdcc0]">
                    <div className="flex items-center gap-1">
                      <X className="w-3 h-3 text-rose-700" />
                      <span>Other Advisory Firms &amp; Coaches</span>
                    </div>
                  </th>
                  <th className="py-2.5 px-3 text-[10px] font-mono uppercase tracking-wider text-black font-black w-[39%] bg-white border-l-2 border-[#d4af37]">
                    <div className="flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>The Unbounded Leadership Co. (Suchita Sancheti)</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebdcc0] text-xs leading-snug text-black">
                <tr className="bg-white hover:bg-[#faf8f4] transition-colors">
                  <td className="py-2.5 px-3 font-serif font-bold text-black">
                    Primary Deliverable &amp; Outcome
                  </td>
                  <td className="py-2.5 px-3 bg-[#fff8f8] border-x border-[#ebdcc0] text-zinc-900">
                    <span className="font-semibold text-rose-700 block mb-0.5">
                      200-Slide Deck &amp; Theory
                    </span>
                    Unimplemented advice; you stay trapped in the daily firefighting machinery.
                  </td>
                  <td className="py-2.5 px-3 bg-white border-l-2 border-r-2 border-[#d4af37] text-black">
                    <span className="font-bold text-[#8a6723] block mb-0.5">
                      Codified Decoupled OS in 90 Days
                    </span>
                    Autonomous infrastructure installed directly into your team with strict exit
                    date.
                  </td>
                </tr>

                <tr className="bg-[#faf8f4] hover:bg-white transition-colors">
                  <td className="py-2.5 px-3 font-serif font-bold text-black">
                    Your Weekly Operational Drag
                  </td>
                  <td className="py-2.5 px-3 bg-[#fff8f8] border-x border-[#ebdcc0] text-zinc-900">
                    <span className="font-semibold text-rose-700 block mb-0.5">
                      +6–10 hrs/wk Added Overhead
                    </span>
                    More status check-ins and homework that add work just managing the consultants.
                  </td>
                  <td className="py-2.5 px-3 bg-white border-l-2 border-r-2 border-[#d4af37] text-black">
                    <span className="font-bold text-[#8a6723] block mb-0.5">
                      Targets 15+ Reclaimed Hrs/Wk*
                    </span>
                    Redesigns recurring status meetings into 14-day asynchronous execution loops.
                  </td>
                </tr>

                <tr className="bg-white hover:bg-[#faf8f4] transition-colors">
                  <td className="py-2.5 px-3 font-serif font-bold text-black">
                    Diligence &amp; Key-Person Risk
                  </td>
                  <td className="py-2.5 px-3 bg-[#fff8f8] border-x border-[#ebdcc0] text-zinc-900">
                    <span className="font-semibold text-rose-700 block mb-0.5">
                      Unchanged Founder Reliance
                    </span>
                    Acquirers and boards still flag single-point founder dependency during diligence.
                  </td>
                  <td className="py-2.5 px-3 bg-white border-l-2 border-r-2 border-[#d4af37] text-black">
                    <span className="font-bold text-[#8a6723] block mb-0.5">
                      Reduced Key-Person Risk
                    </span>
                    Uncouples revenue, hiring, and client delivery from founder dependency with
                    documented ownership.
                  </td>
                </tr>

                <tr className="bg-[#faf8f4] hover:bg-white transition-colors">
                  <td className="py-2.5 px-3 font-serif font-bold text-black">
                    Engagement Runway &amp; Dependency
                  </td>
                  <td className="py-2.5 px-3 bg-[#fff8f8] border-x border-[#ebdcc0] text-zinc-900">
                    <span className="font-semibold text-rose-700 block mb-0.5">
                      Indefinite &amp; Open-Ended
                    </span>
                    Incentivized to stay forever by billing hourly or monthly without finishing.
                  </td>
                  <td className="py-2.5 px-3 bg-white border-l-2 border-r-2 border-[#d4af37] text-black">
                    <span className="font-bold text-[#8a6723] block mb-0.5">
                      Strict 90 Days With Exit Date
                    </span>
                    We build your self-running system, train your leads, and exit completely.
                  </td>
                </tr>

                <tr className="bg-white hover:bg-[#faf8f4] transition-colors">
                  <td className="py-2.5 px-3 font-serif font-bold text-black">
                    Who Sits In Your Boardroom
                  </td>
                  <td className="py-2.5 px-3 bg-[#fff8f8] border-x border-[#ebdcc0] text-zinc-900">
                    <span className="font-semibold text-rose-700 block mb-0.5">
                      Junior Analysts &amp; Associates
                    </span>
                    Sold by senior partners, but handed off to inexperienced recent graduates.
                  </td>
                  <td className="py-2.5 px-3 bg-white border-l-2 border-r-2 border-[#d4af37] text-black">
                    <span className="font-bold text-[#8a6723] block mb-0.5">
                      Founder Suchita Sancheti Directly
                    </span>
                    Zero juniors. Direct 1-on-1 strategic immersion with proven enterprise
                    architect.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Action Row Inside the Comparison Table */}
          <div className="py-3.5 px-4 bg-[#faf8f4] border-t border-[#ebdcc0] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 text-center sm:text-left">
            <span className="text-xs text-black font-medium">
              Want to see exactly where your company lands on this matrix?
            </span>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
              <a
                href="/assessment"
                onClick={(e) => {
                  e.preventDefault();
                  try {
                    window.history.pushState(null, '', '/assessment');
                    window.dispatchEvent(new PopStateEvent('popstate'));
                  } catch {}
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2.5 bg-[#0f1c2e] text-[#ebd071] hover:bg-[#192c47] text-xs font-mono uppercase font-bold rounded-xs transition-colors cursor-pointer text-center min-h-[40px] flex items-center justify-center"
              >
                Take Assessment (Free)
              </a>
              <button
                type="button"
                onClick={onOpenConsultation}
                className="px-4 py-2.5 bg-[#9d7b38] hover:bg-[#88692c] text-white text-xs font-mono uppercase font-bold rounded-xs transition-colors cursor-pointer text-center min-h-[40px] flex items-center justify-center"
              >
                Book 20-Min Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
