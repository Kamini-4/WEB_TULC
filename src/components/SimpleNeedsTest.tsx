import React, { useState, Suspense, lazy } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  TrendingDown,
  Clock,
  CreditCard,
  Calendar,
  FileDown,
  Brain,
  Cpu,
  Gauge,
  Shield,
  Layers,
  Activity,
} from 'lucide-react';
import type { PaymentItem } from './payment/PaymentModal';
import type { DomainResultEntry } from '../utils/generateAssessmentPdf';

const PaymentModal = lazy(() =>
  import('./payment/PaymentModal').then((m) => ({ default: m.PaymentModal }))
);
const CalendlyModal = lazy(() =>
  import('./CalendlyModal').then((m) => ({ default: m.CalendlyModal }))
);

import { formatExactAmount } from '../utils/pricing';

const EXECUTIVE_HOURLY_RATE_INR = 5429.15;
const ANNUAL_WORKING_WEEKS = 48;

interface DomainQuestion {
  id: string;
  domainNumber: string;
  domainName: string;
  subLens: string;
  prompt: string;
  options: {
    label: string;
    description: string;
    score: number;
    lostHours: number;
    dragCost: number;
  }[];
}

const FIVE_DOMAINS_QUESTIONS: DomainQuestion[] = [
  {
    id: 'executive_focus',
    domainNumber: '01',
    domainName: 'Executive Focus',
    subLens: 'Quiet Burnout & Attention Protection',
    prompt: 'Where does most of your time and focus go on an average work week?',
    options: [
      {
        label: 'Firefighting & Daily Emergencies',
        description:
          'Trapped answering messages, putting out fires, and resolving operational questions my team should solve.',
        score: 4,
        lostHours: 14.5,
        dragCost: 289032.25,
      },
      {
        label: 'Constant Interruptions & Sign-Offs',
        description:
          'I try to focus on growth, but team members keep asking for approval before taking action.',
        score: 11,
        lostHours: 7.5,
        dragCost: 155501.10,
      },
      {
        label: 'Protected Strategic Growth',
        description:
          'Zero routine questions reach my desk. My leadership bench resolves operational friction autonomously.',
        score: 20,
        lostHours: 0,
        dragCost: 0,
      },
    ],
  },
  {
    id: 'delegation_fidelity',
    domainNumber: '02',
    domainName: 'Delegation Fidelity',
    subLens: 'AI Judgment & Written Authority',
    prompt: 'When you hand off a major initiative to your leadership team, what happens?',
    options: [
      {
        label: 'Incomplete Output & Personal Rework',
        description:
          'Deliverables fall below standard, forcing me to step in, rewrite, or finish execution myself.',
        score: 4,
        lostHours: 13.5,
        dragCost: 711490.00,
      },
      {
        label: 'Hesitant Delays on Tough Calls',
        description:
          'They manage routine work well, but freeze when tough trade-offs or spending decisions arise.',
        score: 12,
        lostHours: 5.5,
        dragCost: 271963.25,
      },
      {
        label: 'Flawless Autonomous Delivery',
        description:
          'Projects finish on schedule to exact standards with zero need for executive intervention.',
        score: 20,
        lostHours: 0,
        dragCost: 0,
      },
    ],
  },
  {
    id: 'decision_speed',
    domainNumber: '03',
    domainName: 'Decision Speed',
    subLens: '72-Hour Decision SLAs & Sustainable Cadence',
    prompt: 'How fast does your company make critical business decisions?',
    options: [
      {
        label: 'Stuck in Endless Review Meetings',
        description:
          'Decisions bounce across multiple committees. Weeks pass before anything gets signed off.',
        score: 4,
        lostHours: 11.5,
        dragCost: 522273.35,
      },
      {
        label: 'Second-Guessing After Sign-Off',
        description:
          'We agree on plans in meetings, but execution slows down due to doubts and backchannel debates.',
        score: 11,
        lostHours: 5.5,
        dragCost: 244205.00,
      },
      {
        label: 'Decisive 72-Hour Execution Loops',
        description:
          'Designated leaders make decisions in days and execute with full authority and speed.',
        score: 20,
        lostHours: 0,
        dragCost: 0,
      },
    ],
  },
  {
    id: 'peer_accountability',
    domainNumber: '04',
    domainName: 'Peer Accountability',
    subLens: 'Influence Without Rank & Fragile Trust',
    prompt: 'How aligned is your senior leadership team on company priorities?',
    options: [
      {
        label: 'Departmental Silos & Disagreements',
        description:
          'Leads pull in conflicting directions, protect turf, and escalate disputes to me.',
        score: 4,
        lostHours: 9.5,
        dragCost: 410712.25,
      },
      {
        label: 'Polite Agreement, Sluggish Action',
        description:
          'Everyone nods in executive reviews, but follow-through stalls once the meeting ends.',
        score: 12,
        lostHours: 4.5,
        dragCost: 180830.00,
      },
      {
        label: 'Total Alignment & Mutual Accountability',
        description:
          'Senior leaders challenge each other openly, own outcomes completely, and execute as one.',
        score: 20,
        lostHours: 0,
        dragCost: 0,
      },
    ],
  },
  {
    id: 'business_independence',
    domainNumber: '05',
    domainName: 'Business Independence',
    subLens: 'Stalled Pipelines & Operational Continuity',
    prompt: 'What happens to your business if you take an unexpected 30-day absence?',
    options: [
      {
        label: 'Operations Freeze & Revenue Stalls',
        description:
          'Client deals, key hires, and major initiatives grind to a complete halt until I return.',
        score: 4,
        lostHours: 15.5,
        dragCost: 965032.25,
      },
      {
        label: 'Day-to-Day Survives, Strategy Stops',
        description:
          'Routine work gets done, but tough problems pile up and strategic expansion pauses.',
        score: 12,
        lostHours: 7.5,
        dragCost: 348161.10,
      },
      {
        label: 'Company Runs & Expands Smoothly',
        description:
          'The executive bench hits quarterly targets without disruption or constant guidance.',
        score: 20,
        lostHours: 0,
        dragCost: 0,
      },
    ],
  },
];

const OPERATIONAL_MODEL_CIRCUITS = [
  {
    num: '01',
    name: 'Executive Focus',
    subLens: 'Quiet Burnout & Attention Protection',
    icon: Brain,
    activeClasses: 'bg-[#0f1c2e] text-white border-[#d4af37] shadow-md',
    badgeClass: 'text-[#0f1c2e]',
    breaksToday: 'Routine tactical questions and constant pings erode deep focus, creating quiet burnout long before quarterly numbers dip.',
    whatWeInstall: 'Asynchronous escalation filters and protected focus blocks so managers resolve frontline issues cleanly.',
    outcome: '15+ hrs/wk reclaimed',
  },
  {
    num: '02',
    name: 'Delegation Fidelity',
    subLens: 'AI Judgment & Written Authority',
    icon: Cpu,
    activeClasses: 'bg-[#0e221d] text-white border-[#d4af37] shadow-md',
    badgeClass: 'text-[#0e5a46]',
    breaksToday: 'Teams hesitate or submit AI-accelerated drafts that miss unwritten standards, pulling you back into constant rewrites.',
    whatWeInstall: 'Written authority thresholds (₹425000–₹4225000+) paired with AI Judgment Guardrails defining human sign-off criteria.',
    outcome: 'Minimal founder rework',
  },
  {
    num: '03',
    name: 'Decision Speed',
    subLens: '72-Hour Decision SLAs & Sustainable Cadence',
    icon: Gauge,
    activeClasses: 'bg-[#141416] text-white border-[#d4af37] shadow-md',
    badgeClass: 'text-[#8c6723]',
    breaksToday: 'Initiatives stall in consensus meetings for 4–6 weeks, trading calm sustainable cadence for frantic busyness.',
    whatWeInstall: 'Single-owner 14-day autonomous execution loops with enforced 72-hour decision SLAs that sustain velocity without exhaustion.',
    outcome: '72-hour decision SLAs',
  },
  {
    num: '04',
    name: 'Peer Accountability',
    subLens: 'Influence Without Rank & Fragile Trust',
    icon: Shield,
    activeClasses: 'bg-[#102036] text-white border-[#d4af37] shadow-md',
    badgeClass: 'text-[#1e3a5f]',
    breaksToday: 'When expectations are unspoken, trust feels fragile and cross-functional leaders escalate horizontal tension upward to your desk.',
    whatWeInstall: 'Transparent weekly peer scorecards and Influence Without Rank handoff covenants that strengthen trust and self-correct standards.',
    outcome: 'Self-correcting standards',
  },
  {
    num: '05',
    name: 'Business Independence',
    subLens: 'Stalled Pipelines & Operational Continuity',
    icon: Layers,
    activeClasses: 'bg-[#23180f] text-white border-[#d4af37] shadow-md',
    badgeClass: 'text-[#7c4d1a]',
    breaksToday: 'Stepping away for 2–4 weeks creates stalled pipelines, paused hires, and delayed client approvals.',
    whatWeInstall: 'Decoupled revenue, hiring, and delivery ownership validated through a live 30-day absence protocol prior to Day-90 exit.',
    outcome: 'Diligence-ready independence',
  },
];

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Forensic Operating Audit (Weeks 1–2)',
    detail:
      'We inspect real calendar load, approval queues, and leadership handoffs to pinpoint where decisions stall—no generic surveys.',
  },
  {
    step: '02',
    title: 'Written Decision Architecture (Weeks 3–5)',
    detail:
      'We codify your unspoken judgment into clear spending thresholds, authority matrices, and single-owner rules.',
  },
  {
    step: '03',
    title: 'Embedded Cadence Install (Weeks 6–10)',
    detail:
      'Working directly with you and your leadership team (zero junior staff), we run live 14-day sprints until autonomous execution sticks.',
  },
  {
    step: '04',
    title: 'Validated Handoff & Exit (Weeks 11–12)',
    detail:
      'We pressure-test operations with a real step-away sprint, leave 100% of the operating playbooks with your team, and exit cleanly on Day 90.',
  },
];

interface SimpleNeedsTestProps {
  onConsultationRequest: (summary: Record<string, unknown>) => void;
  onExplorePartnerships?: () => void;
  onProceedToInDepth?: () => void;
  initialViewTab?: 'assessment' | 'model';
}

function createShuffledOptionOrders(): number[][] {
  return FIVE_DOMAINS_QUESTIONS.map((q) => {
    const indices = q.options.map((_, idx) => idx);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  });
}

export const SimpleNeedsTest: React.FC<SimpleNeedsTestProps> = ({
  onConsultationRequest,
  onExplorePartnerships,
  initialViewTab = 'assessment',
}) => {
  const [activeWorkspace, setActiveWorkspace] = useState<'assessment' | 'model'>(initialViewTab);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [optionOrders, setOptionOrders] = useState<number[][]>(() => createShuffledOptionOrders());
  const [answers, setAnswers] = useState<number[]>([]);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [activeDomainIdx, setActiveDomainIdx] = useState<number>(0);
  const [activePaymentItem, setActivePaymentItem] = useState<PaymentItem | null>(null);
  const [showCalendlyModal, setShowCalendlyModal] = useState(false);
  const [pdfDownloaded, setPdfDownloaded] = useState(false);

  const handleSelectOption = (optionIndex: number) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentStep] = optionIndex;
    setAnswers(updatedAnswers);

    if (currentStep < FIVE_DOMAINS_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setOptionOrders(createShuffledOptionOrders());
    setIsCompleted(false);
    setPdfDownloaded(false);
  };

  // Exact itemized computations per domain (INR)
  const domainResults: DomainResultEntry[] = FIVE_DOMAINS_QUESTIONS.map((q, qIdx) => {
    const optIdx = answers[qIdx] ?? 0;
    const chosen = q.options[optIdx] ?? q.options[0];
    const timeCost = Number(
      (chosen.lostHours * ANNUAL_WORKING_WEEKS * EXECUTIVE_HOURLY_RATE_INR).toFixed(2)
    );
    const delayCost = Number((timeCost + chosen.dragCost).toFixed(2));
    return {
      domainNumber: q.domainNumber,
      domainName: q.domainName,
      selectedLabel: chosen.label,
      score: chosen.score,
      maxScore: 20,
      lostHours: chosen.lostHours,
      timeCost,
      dragCost: chosen.dragCost,
      delayCost,
    };
  });

  const totalScore = domainResults.reduce((acc, d) => acc + d.score, 0);
  const totalLostHours = Number(
    domainResults.reduce((acc, d) => acc + d.lostHours, 0).toFixed(1)
  );
  const totalTimeCost = Number(
    domainResults.reduce((acc, d) => acc + d.timeCost, 0).toFixed(2)
  );
  const totalDragCost = Number(
    domainResults.reduce((acc, d) => acc + d.dragCost, 0).toFixed(2)
  );
  const totalDelayCost = Number((totalTimeCost + totalDragCost).toFixed(2));

  const weakestDomains = domainResults
    .filter((d) => d.score <= 12)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)
    .map((d) => d.domainName);

  const isSevereBottleneck = totalScore < 50;
  const isModerateFriction = totalScore >= 50 && totalScore < 80;

  const statusLabel = isSevereBottleneck
    ? 'High Executive Load · Architecture Gap Identified'
    : isModerateFriction
    ? 'Moderate Approval & Alignment Drag'
    : 'High Operational Autonomy';

  const verdictHeadline = isSevereBottleneck
    ? `We see what you are carrying: too much daily weight still routes through your desk across ${weakestDomains.length > 0 ? weakestDomains.join(' & ') : 'core operations'}.`
    : isModerateFriction
    ? `Your team delivers strong daily work, yet unspoken decision loops in ${weakestDomains.length > 0 ? weakestDomains.join(' and ') : 'key domains'} are quietly slowing momentum.`
    : 'Your leadership team runs with rare discipline — now protect that autonomy permanently.';

  const verdictSummary = isSevereBottleneck
    ? `This is never a personal shortcoming — your business simply outgrew informal decision habits. At ${totalScore}/100, exactly ${totalLostHours.toFixed(1)} hrs/wk and ${formatExactAmount(totalDelayCost)}/yr are absorbed waiting for personal sign-off. Replacing unspoken expectations with written authority, AI judgment guardrails, and 14-day autonomous loops lifts this weight cleanly in 90 days.`
    : isModerateFriction
    ? `At ${totalScore}/100, capable managers are working hard, yet implicit boundaries still absorb ${totalLostHours.toFixed(1)} executive hours weekly and ${formatExactAmount(totalDelayCost)}/yr in stalled momentum. Codifying spending thresholds, regenerative 14-day loops, and peer scorecards resolves this drag permanently in 90 days.`
    : `At ${totalScore}/100, your organization already operates with strong autonomy. The priority over the next 90 days is formalizing written succession protocols, AI judgment standards, and board-ready governance cadences so growth stays protected.`;

  const recommendedTrackName = isSevereBottleneck
    ? 'Track 02 · Operating Architecture Embedding (90-Day Build)'
    : isModerateFriction
    ? 'Track 01 · Executive Operations Diagnostic (Solo or 3+ Leaders)'
    : 'Track 03 · Fractional COO & Strategic Retainer';

  const recommendedTrackSummary = isSevereBottleneck
    ? 'Embed directly for 90 days to install written delegation limits, replace status meetings with 14-day sprints, and validate independence with a live 30-day absence test.'
    : isModerateFriction
    ? 'Isolate your exact decision bottlenecks in 14 days — solo or with 3+ senior leaders together — and walk away with a clear 90-day evolution blueprint.'
    : 'Maintain high operating velocity and succession governance with ongoing Fractional COO oversight.';

  const handleScheduleCall = () => {
    onConsultationRequest({
      score: totalScore,
      lostHours: totalLostHours,
      delayCost: totalDelayCost,
      priorityDomain: weakestDomains[0] || 'Decision Speed',
      status: statusLabel,
    });
  };

  const handleDownloadPdf = async () => {
    const { downloadAssessmentPdfReport } = await import('../utils/generateAssessmentPdf');
    downloadAssessmentPdfReport({
      totalScore,
      totalLostHours,
      totalTimeCost,
      totalDragCost,
      totalDelayCost,
      hourlyOpportunityRate: EXECUTIVE_HOURLY_RATE_INR,
      annualWorkingWeeks: ANNUAL_WORKING_WEEKS,
      statusLabel,
      verdictHeadline,
      verdictSummary,
      domainResults,
      weakestDomains,
      recommendedTrackName,
      recommendedTrackSummary,
    });
    setPdfDownloaded(true);
    setTimeout(() => setPdfDownloaded(false), 3000);
  };

  const currentQ = FIVE_DOMAINS_QUESTIONS[currentStep];
  const selectedCircuit = OPERATIONAL_MODEL_CIRCUITS[activeDomainIdx];

  return (
    <section
      id="assessment-hub"
      className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 bg-[#efe8d8] text-[#17181c] border-b border-[#d4af37]/35"
    >
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Unified Sovereign Midnight Navy → Forest Emerald Header & Mode Switcher */}
        <div className="p-3.5 sm:p-5 rounded-md bg-gradient-to-r from-[#0b1322] via-[#101e33] to-[#0e221d] text-[#f8f6f0] border border-[#d4af37]/45 shadow-md flex flex-col lg:flex-row lg:items-end justify-between gap-3 relative overflow-hidden">
          <div className="absolute inset-0 hero-ambient-beam pointer-events-none opacity-40" />
          <div className="space-y-1.5 relative z-10 min-w-0">
            <span className="inline-block px-2.5 py-0.5 bg-[#0b1322]/85 text-[#ebd071] border border-[#d4af37]/45 text-[10px] font-mono uppercase tracking-wider font-bold rounded-xs">
              Diagnostic &amp; Operational Model · One Unified View
            </span>
            <h2 className="fluid-h2 font-bold font-serif text-[#f8f6f0]">
              Pinpoint the Bottleneck.{' '}
              <span className="text-[#ebd071]">See the 90-Day Blueprint.</span>
            </h2>
          </div>

          {/* Interactive Workspace Toggle — Fluid 2-Col Grid on Mobile, Inline Pill on sm+ */}
          <div className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto p-1 bg-[#09101d]/85 border border-[#d4af37]/40 rounded-sm shrink-0 relative z-10 gap-1 sm:gap-0">
            <button
              type="button"
              onClick={() => setActiveWorkspace('assessment')}
              className={`px-2.5 sm:px-3.5 py-2 min-h-[42px] text-[11px] sm:text-xs font-mono font-bold uppercase rounded-xs transition-all cursor-pointer sm:whitespace-nowrap flex items-center justify-center gap-1.5 text-center leading-tight ${
                activeWorkspace === 'assessment'
                  ? 'bg-gradient-to-r from-[#d4af37] via-[#ebd071] to-[#d4af37] text-[#0b1322] shadow-xs font-black'
                  : 'text-[#cbd5e1] hover:text-white'
              }`}
            >
              <Activity
                className={`w-3.5 h-3.5 shrink-0 ${
                  activeWorkspace === 'assessment' ? 'text-[#0b1322]' : 'text-[#ebd071]'
                }`}
              />
              <span>60-Sec Assessment</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveWorkspace('model')}
              className={`px-2.5 sm:px-3.5 py-2 min-h-[42px] text-[11px] sm:text-xs font-mono font-bold uppercase rounded-xs transition-all cursor-pointer sm:whitespace-nowrap flex items-center justify-center gap-1.5 text-center leading-tight ${
                activeWorkspace === 'model'
                  ? 'bg-gradient-to-r from-[#d4af37] via-[#ebd071] to-[#d4af37] text-[#0b1322] shadow-xs font-black'
                  : 'text-[#cbd5e1] hover:text-white'
              }`}
            >
              <Layers
                className={`w-3.5 h-3.5 shrink-0 ${
                  activeWorkspace === 'model' ? 'text-[#0b1322]' : 'text-[#6ee7b7]'
                }`}
              />
              <span>5-Domain Model</span>
            </button>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* TAB 1: 60-SECOND ASSESSMENT + PERSUASIVE 90-DAY RESULT & PDF REPORT   */}
        {/* ===================================================================== */}
        {activeWorkspace === 'assessment' ? (
          !isCompleted ? (
            <div className="max-w-2xl mx-auto bg-[#fcfbf8] rounded-md border border-[#0f1c2e]/25 border-t-4 border-t-[#0f1c2e] p-4 sm:p-6 shadow-md space-y-4">
              {/* Top Progress Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#e2d8c5]">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span className="px-2.5 py-0.5 bg-[#0f1c2e] text-[#ebd071] border border-[#d4af37]/40 text-[11px] font-mono uppercase font-bold rounded-xs shrink-0">
                    60-Sec Audit
                  </span>
                  <span className="text-xs font-mono font-bold text-[#0f1c2e] uppercase">
                    Domain {currentStep + 1} of 5 ·{' '}
                    <span className="text-[#8c6723]">{currentQ.domainName}</span>
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-[#0f1c2e] bg-[#eef3f9] border border-[#0f1c2e]/20 px-2 py-0.5 rounded-xs tabular-nums shrink-0">
                  {Math.round(((currentStep + 1) / FIVE_DOMAINS_QUESTIONS.length) * 100)}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-[#e4dccb] h-2 rounded-xs overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#0f1c2e] via-[#8c6723] to-[#d4af37] h-full transition-all duration-300"
                  style={{
                    width: `${((currentStep + 1) / FIVE_DOMAINS_QUESTIONS.length) * 100}%`,
                  }}
                />
              </div>

              {/* Sub-Lens Signal */}
              <div className="text-[11px] font-mono text-[#0e5a46] font-semibold">
                Leadership Reality Sub-Lens: <span className="text-[#8c6723]">{currentQ.subLens}</span>
              </div>

              {/* Question */}
              <h3 className="text-lg sm:text-2xl font-bold font-serif text-[#0f1c2e] leading-snug">
                {currentQ.prompt}
              </h3>

              {/* Choices (Shuffled Order) */}
              <div className="space-y-2.5">
                {(optionOrders[currentStep] || currentQ.options.map((_, i) => i)).map(
                  (originalOptIdx, displayIdx) => {
                    const opt = currentQ.options[originalOptIdx];
                    return (
                      <button
                        key={`${currentQ.id}-${originalOptIdx}`}
                        type="button"
                        onClick={() => handleSelectOption(originalOptIdx)}
                        className="w-full text-left p-4 rounded-sm bg-[#f5f2ea] hover:bg-[#0f1c2e] text-[#17181c] hover:text-white border border-[#d6ccb8] hover:border-[#d4af37] hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer group flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center gap-2.5">
                            <span className="w-5 h-5 rounded-xs bg-[#0f1c2e] text-[#ebd071] group-hover:bg-[#d4af37] group-hover:text-[#0b1322] text-[11px] font-mono font-black flex items-center justify-center shrink-0 transition-colors">
                              {String.fromCharCode(65 + displayIdx)}
                            </span>
                            <span className="text-sm sm:text-base font-bold text-[#0f1c2e] group-hover:text-[#f3e5ab] transition-colors">
                              {opt.label}
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] text-[#475569] group-hover:text-[#cbd5e1] pl-7 leading-relaxed">
                            {opt.description}
                          </p>
                        </div>

                        <ArrowRight className="w-4 h-4 text-[#8c6723] group-hover:text-[#ebd071] group-hover:translate-x-1 transition-transform shrink-0 mt-1" />
                      </button>
                    );
                  }
                )}
              </div>

              {/* Back Button & Quick Model Switch */}
              <div className="pt-2 border-t border-[#e8dfd0] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                {currentStep > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentStep(currentStep - 1);
                      setAnswers(answers.slice(0, -1));
                    }}
                    className="inline-flex items-center gap-1 font-bold text-[#0f1c2e] hover:text-[#8c6723] cursor-pointer py-1 min-h-[36px]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Question</span>
                  </button>
                ) : (
                  <span className="text-[#475569]">5 questions · Immediate score + 90-day PDF roadmap</span>
                )}

                <button
                  type="button"
                  onClick={() => setActiveWorkspace('model')}
                  className="text-[#0e5a46] hover:text-[#0e221d] font-bold underline underline-offset-4 cursor-pointer py-1 min-h-[36px]"
                >
                  Inspect 5-Domain Model First
                </button>
              </div>
            </div>
          ) : (
            /* =============================================================== */
            /* PERSUASIVE RESULT + 90-DAY ROADMAP + HOW WE DO IT + PDF EXPORT  */
            /* =============================================================== */
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Top Result Control Bar with Download PDF */}
              <div className="bg-[#fcfbf8] rounded-md border border-[#0f1c2e]/25 border-t-4 border-t-[#0e221d] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="p-1 bg-[#0b1322] border border-[#d4af37] rounded-sm w-11 h-11 shrink-0 flex items-center justify-center">
                    <img
                      src="/assets/tulc-gold-navy-crest.webp"
                      alt="The Unbounded Leadership Co."
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[#0e5a46] font-bold tracking-wider block">
                      60-Second Executive Audit Complete
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-[#0f1c2e]">
                      Operating Autonomy Score: <span className="text-[#8c6723] tabular-nums">{totalScore} / 100</span>
                    </h3>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-mono font-bold uppercase text-[#f8f6f0] bg-[#0f1c2e] hover:bg-[#162944] border border-[#d4af37]/60 rounded-xs cursor-pointer shadow-xs transition-colors sm:whitespace-nowrap"
                  >
                    <FileDown className="w-3.5 h-3.5 text-[#ebd071] shrink-0" />
                    <span>{pdfDownloaded ? 'PDF Report Downloaded' : 'Download PDF Report'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-1 px-3 py-2.5 min-h-[42px] text-xs font-mono font-bold text-[#0f1c2e] bg-[#eef3f9] hover:bg-[#e1eaf5] border border-[#0f1c2e]/25 rounded-xs cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3 text-[#8c6723]" />
                    <span>Retake</span>
                  </button>
                </div>
              </div>

              {/* Executive Diagnosis & Quantified Cost */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 p-5 sm:p-6 rounded-md bg-gradient-to-br from-[#0b1322] via-[#101e33] to-[#0e221d] text-white border border-[#d4af37]/75 space-y-3 shadow-md">
                  <span className="text-[11px] font-mono uppercase font-bold tracking-wider text-[#ebd071] block">
                    {statusLabel}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold font-serif text-[#f8f4ea] leading-snug">
                    {verdictHeadline}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                    {verdictSummary}
                  </p>
                  {weakestDomains.length > 0 && (
                    <div className="pt-2.5 border-t border-white/15 text-xs text-[#f4ecd8]">
                      <span className="font-mono uppercase text-[10px] text-[#ebd071] font-bold block mb-1">
                        Urgent Bottleneck Vectors Flagged
                      </span>
                      <span>
                        Your responses show acute drag in{' '}
                        <strong className="text-[#ebd071]">{weakestDomains.join(', ')}</strong>. Elevating these first yields the fastest recovery in leadership capacity.
                      </span>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  <div className="p-4 rounded-md bg-[#fcfbf8] border border-rose-200 border-l-4 border-l-rose-700 space-y-1 shadow-xs">
                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-rose-800">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Executive Time Trapped</span>
                    </div>
                    <div className="text-xl sm:text-2xl font-black text-[#0f1c2e] tabular-nums">
                      {totalLostHours.toFixed(1)} Hours / Wk
                    </div>
                    <p className="text-xs text-[#475569]">
                      Exact weekly hours lost to routine escalations, sign-offs, and rework ({(totalLostHours * ANNUAL_WORKING_WEEKS).toFixed(1)} hrs across {ANNUAL_WORKING_WEEKS} wks/yr).
                    </p>
                  </div>

                  <div className="p-4 rounded-md bg-[#fcfbf8] border border-[#0e221d]/25 border-l-4 border-l-[#0e221d] space-y-1 shadow-xs">
                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#0e5a46]">
                      <TrendingDown className="w-3.5 h-3.5" />
                      <span>Exact Annual Execution Cost</span>
                    </div>
                    <div className="text-base font-mono font-black text-[#8c6723] tabular-nums">
                      {formatExactAmount(totalDelayCost)} / Yr
                    </div>
                    <p className="text-[11px] font-mono text-[#475569] leading-relaxed tabular-nums">
                      {totalLostHours.toFixed(1)} hrs &times; {ANNUAL_WORKING_WEEKS} wks &times; {formatExactAmount(EXECUTIVE_HOURLY_RATE_INR)}/hr ({formatExactAmount(totalTimeCost)}) + {formatExactAmount(totalDragCost)} operational lag.
                    </p>
                  </div>
                </div>
              </div>

              {/* 5-Domain Scorecard Breakdown */}
              <div className="bg-[#fcfbf8] rounded-md border border-[#0f1c2e]/20 p-5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-[#0f1c2e] font-bold tracking-wider">
                    5-Domain Scorecard &amp; Cost Breakdown
                  </span>
                  <span className="text-[11px] font-mono text-[#475569]">20 pts per domain</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5">
                  {domainResults.map((d) => {
                    const pct = Math.round((d.score / d.maxScore) * 100);
                    const isCritical = d.score <= 8;
                    const isMid = d.score > 8 && d.score <= 14;
                    return (
                      <div
                        key={d.domainNumber}
                        className={`p-3 rounded-xs border space-y-1.5 ${
                          isCritical
                            ? 'bg-[#fff7f7] border-rose-200'
                            : isMid
                            ? 'bg-[#fdfaf2] border-amber-200'
                            : 'bg-[#f2faf6] border-emerald-200'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                          <span className="text-[#0f1c2e]">{d.domainNumber}</span>
                          <span
                            className={`tabular-nums ${
                              isCritical
                                ? 'text-rose-700'
                                : isMid
                                ? 'text-amber-700'
                                : 'text-emerald-700'
                            }`}
                          >
                            {d.score}/20
                          </span>
                        </div>
                        <div className="text-xs font-bold text-[#0f1c2e]">{d.domainName}</div>
                        <div className="w-full h-1.5 bg-[#e8dfd0] rounded-xs overflow-hidden">
                          <div
                            className={`h-full ${
                              isCritical
                                ? 'bg-rose-600'
                                : isMid
                                ? 'bg-amber-600'
                                : 'bg-emerald-600'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="text-[11px] text-[#475569] leading-snug">
                          {d.selectedLabel}
                        </div>
                        <div className="text-[10px] font-mono font-bold text-[#8c6723] tabular-nums pt-0.5">
                          {d.lostHours.toFixed(1)}h · {formatExactAmount(d.delayCost)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Cost of Waiting & Why Onboard Now Strip */}
              <div className="bg-[#fcfbf8] rounded-md border border-[#d4af37]/60 border-l-4 border-l-[#8c6723] p-5 space-y-3 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[#8c6723] font-bold tracking-wider block">
                      What Waiting Costs You Starting Today · Why Onboard Now
                    </span>
                    <h4 className="text-base sm:text-lg font-bold font-serif text-[#0f1c2e]">
                      Delaying One Quarter Quietly Absorbs{' '}
                      <span className="text-rose-800">{formatExactAmount(totalDelayCost / 4)}</span>
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#0e5a46] bg-[#edf6f2] border border-[#0e5a46]/30 px-2.5 py-1 rounded-xs self-start sm:self-auto">
                    Relief Starts in Weeks 1–2
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-3 rounded-xs bg-[#fff5f5] border border-rose-200">
                    <div className="text-[10px] font-mono uppercase text-rose-800 font-bold">
                      Daily Operating Drag
                    </div>
                    <div className="text-sm font-black text-[#0f1c2e] tabular-nums mt-0.5">
                      {formatExactAmount(totalDelayCost / (ANNUAL_WORKING_WEEKS * 5))} / working day
                    </div>
                  </div>
                  <div className="p-3 rounded-xs bg-[#faf6ee] border border-[#d4af37]/40">
                    <div className="text-[10px] font-mono uppercase text-[#8c6723] font-bold">
                      30-Day Delay Cost
                    </div>
                    <div className="text-sm font-black text-[#0f1c2e] tabular-nums mt-0.5">
                      {formatExactAmount(totalDelayCost / 12)} / month
                    </div>
                  </div>
                  <div className="p-3 rounded-xs bg-[#edf6f2] border border-emerald-200">
                    <div className="text-[10px] font-mono uppercase text-[#0e5a46] font-bold">
                      Why Now Beats &ldquo;Next Quarter&rdquo;
                    </div>
                    <div className="text-[11px] text-[#234135] leading-snug mt-0.5">
                      Principal-led capacity is capped; 14-day Forensic Audit delivers immediate relief before Day 14.
                    </div>
                  </div>
                </div>
              </div>

              {/* Expanded 5-Phase 90-Day Roadmap Preview */}
              <div className="bg-[#fcfbf8] rounded-md border border-[#0f1c2e]/20 p-5 sm:p-6 space-y-4 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e2d8c5] pb-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-[#0e5a46] font-bold tracking-wider block">
                      Expanded 5-Phase Installation Blueprint
                    </span>
                    <h4 className="text-lg sm:text-xl font-bold font-serif text-[#0f1c2e]">
                      Your <span className="text-[#8c6723]">90-Day Architecture Roadmap</span> (Full Week-by-Week Plan in PDF)
                    </h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#ebd071] bg-[#0f1c2e] border border-[#d4af37]/60 px-2.5 py-1 rounded-xs self-start sm:self-auto">
                    5 Phases · Clean Day-90 Exit
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  <div className="p-4 rounded-sm bg-[#eef3f9] border border-[#0f1c2e]/20 border-t-4 border-t-[#0f1c2e] space-y-1.5">
                    <div className="text-[11px] font-mono font-black uppercase text-[#0f1c2e]">
                      Phase 0 · Weeks 1–2 (Days 1–14)
                    </div>
                    <h5 className="text-sm font-bold text-[#0f1c2e]">
                      Forensic Audit &amp; Immediate Relief
                    </h5>
                    <p className="text-[11px] text-[#334155] leading-relaxed">
                      Trace live approval queues, ease quiet burnout early, and offload Tier-1 routine sign-offs to reclaim 4–6 hrs/wk inside 14 days.
                    </p>
                  </div>

                  <div className="p-4 rounded-sm bg-[#faf6ee] border border-[#d4af37]/50 border-t-4 border-t-[#8c6723] space-y-1.5">
                    <div className="text-[11px] font-mono font-black uppercase text-[#8c6723]">
                      Phase 1 · Weeks 3–4 (Days 15–30)
                    </div>
                    <h5 className="text-sm font-bold text-[#141416]">
                      Written Authority &amp; AI Judgment Guardrails
                    </h5>
                    <p className="text-[11px] text-[#3f424a] leading-relaxed">
                      Install ₹425000–₹4225000+ written authority bands and AI judgment review standards to halt rework on {weakestDomains[0] || 'priority drag'}.
                    </p>
                  </div>

                  <div className="p-4 rounded-sm bg-[#edf6f2] border border-[#0e221d]/25 border-t-4 border-t-[#0e5a46] space-y-1.5">
                    <div className="text-[11px] font-mono font-black uppercase text-[#0e5a46]">
                      Phase 2 · Weeks 5–7 (Days 31–50)
                    </div>
                    <h5 className="text-sm font-bold text-[#0e221d]">
                      Regenerative Speed &amp; 14-Day Loops
                    </h5>
                    <p className="text-[11px] text-[#284237] leading-relaxed">
                      Retire up to 70% of status meetings, deploy 14-day autonomous loops, and enforce 72-hour decision SLAs without team exhaustion.
                    </p>
                  </div>

                  <div className="p-4 rounded-sm bg-[#eef3f9] border border-[#1e3a5f]/25 border-t-4 border-t-[#1e3a5f] space-y-1.5">
                    <div className="text-[11px] font-mono font-black uppercase text-[#1e3a5f]">
                      Phase 3 · Weeks 8–10 (Days 51–72)
                    </div>
                    <h5 className="text-sm font-bold text-[#0f1c2e]">
                      Influence Without Rank &amp; Strengthening Fragile Trust
                    </h5>
                    <p className="text-[11px] text-[#334155] leading-relaxed">
                      Install weekly peer scorecards and cross-functional handoff covenants so leaders resolve friction horizontally with restored trust.
                    </p>
                  </div>

                  <div className="p-4 rounded-sm bg-[#edf6f2] border border-[#0e221d]/25 border-t-4 border-t-[#0e221d] space-y-1.5 md:col-span-2 lg:col-span-2">
                    <div className="text-[11px] font-mono font-black uppercase text-[#0e5a46]">
                      Phase 4 · Weeks 11–12 (Days 73–90)
                    </div>
                    <h5 className="text-sm font-bold text-[#0e221d]">
                      Stalled Pipeline Independence, Live Absence Stress-Test &amp; 100% IP Handover
                    </h5>
                    <p className="text-[11px] text-[#284237] leading-relaxed">
                      Uncouple revenue pipelines, hiring calibration, and client delivery from founder presence, verify continuity through a live absence stress-test, and transfer 100% client-owned playbooks on Day 90.
                    </p>
                  </div>
                </div>
              </div>

              {/* How We Do It */}
              <div className="bg-[#fcfbf8] rounded-md border border-[#0f1c2e]/20 p-5 sm:p-6 space-y-4 shadow-xs">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono uppercase text-[#0f1c2e] font-bold tracking-wider block">
                    Execution Methodology
                  </span>
                  <h4 className="text-lg sm:text-xl font-bold font-serif text-[#0f1c2e]">
                    How We Do It — <span className="text-[#8c6723]">Without Slide Decks or Endless Retainers</span>
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {METHODOLOGY_STEPS.map((item, idx) => (
                    <div
                      key={item.step}
                      className={`p-4 rounded-sm border space-y-1.5 ${
                        idx % 2 === 0
                          ? 'bg-[#eef3f9] border-[#0f1c2e]/20'
                          : 'bg-[#edf6f2] border-[#0e221d]/20'
                      }`}
                    >
                      <span
                        className={`text-xs font-mono font-black ${
                          idx % 2 === 0 ? 'text-[#0f1c2e]' : 'text-[#0e5a46]'
                        }`}
                      >
                        STEP {item.step}
                      </span>
                      <div className="text-sm font-bold text-[#0f1c2e] leading-snug">
                        {item.title}
                      </div>
                      <p className="text-xs text-[#475569] leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Persuasive Conversion Footer Card */}
              <div className="p-5 sm:p-6 rounded-md bg-gradient-to-r from-[#0b1322] via-[#101e33] to-[#0e221d] text-white border border-[#d4af37]/80 space-y-4 shadow-lg">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#ebd071] font-bold">
                      <span>Recommended Next Step · {recommendedTrackName}</span>
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold font-serif text-[#f8f4ea]">
                      Stop Losing{' '}
                      <span className="text-[#ebd071]">{totalLostHours.toFixed(1)} Hours</span> &amp;{' '}
                      <span className="text-[#ebd071]">{formatExactAmount(totalDelayCost)}/Yr</span>.
                      Let’s Walk Through Your Roadmap.
                    </h4>
                    <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                      {recommendedTrackSummary} Download your full PDF report now, or book a confidential 20-minute debrief with Suchita Sancheti to review your exact numbers.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0 w-full lg:w-auto">
                    <button
                      type="button"
                      onClick={() => setShowCalendlyModal(true)}
                      className="px-5 py-3 min-h-[44px] bg-gradient-to-r from-[#d4af37] via-[#f0d878] to-[#d4af37] hover:brightness-105 text-[#0b1322] font-black text-xs uppercase tracking-wider rounded-xs transition-all flex items-center justify-center gap-2 cursor-pointer font-mono sm:whitespace-nowrap text-center"
                    >
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>Book 20-Min Debrief</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadPdf}
                      className="px-4 py-3 min-h-[44px] bg-[#0b1322]/70 hover:bg-[#162842] text-[#f4ecd8] border border-[#d4af37]/60 font-mono font-bold text-xs uppercase tracking-wider rounded-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer sm:whitespace-nowrap text-center"
                    >
                      <FileDown className="w-3.5 h-3.5 text-[#ebd071] shrink-0" />
                      <span>Download PDF Report</span>
                    </button>
                  </div>
                </div>

                {/* Secondary Quick Paths */}
                <div className="pt-3 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActivePaymentItem({
                        id: 'delegation-matrix',
                        title: 'The ₹425000 Delegation Matrix',
                        subtitle:
                          'Recover executive hours by delegating routine decisions under ₹425000.',
                        priceINR: 6850,
                        category: 'toolkit',
                        deliverables: [
                          '1-Page Delegation Rulebook',
                          'Reversible Capital Decision Matrix',
                          'Emergency Escalation & Audit Protocol',
                        ],
                      })
                    }
                    className="w-full py-2.5 px-3 bg-[#0b1322]/75 hover:bg-[#162842] border border-[#d4af37]/45 text-white rounded-xs text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <CreditCard className="w-3.5 h-3.5 text-[#ebd071]" />
                    <span>Start Immediately: Delegation Matrix Toolkit</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleScheduleCall}
                    className="w-full py-2.5 px-3 bg-[#fcfbf8] hover:bg-[#efe8d8] text-[#0f1c2e] rounded-xs text-xs font-mono font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#8c6723]" />
                    <span>Send Results to Advisory Desk</span>
                  </button>
                </div>
              </div>
            </div>
          )
        ) : (
          /* =================================================================== */
          /* TAB 2: THE 5-DOMAIN OPERATIONAL MODEL (INTEGRATED, NO SEPARATE PAGE)*/
          /* =================================================================== */
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="bg-[#fcfbf8] rounded-md border border-[#0f1c2e]/25 border-t-4 border-t-[#0e221d] p-5 sm:p-6 space-y-5 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e2d8c5] pb-4">
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#0e5a46] font-bold tracking-wider block">
                    The Operating Model · 5 Domains + Today&apos;s 6 Leadership Realities
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold font-serif text-[#0f1c2e]">
                    Five Core Operating Circuits That Remove Founder Dependency
                  </h3>
                  <p className="text-xs text-[#475569] mt-1">
                    Covers AI judgment, influence without rank, quiet burnout, fragile trust, stalled pipelines, and regenerative speed without bloating diagnostic clarity.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveWorkspace('assessment')}
                  className="px-4 py-2.5 min-h-[42px] bg-[#0f1c2e] hover:bg-[#162944] text-[#f8f6f0] border border-[#d4af37]/50 text-xs font-mono font-bold uppercase rounded-xs flex items-center justify-center gap-1.5 cursor-pointer w-full sm:w-auto sm:whitespace-nowrap shrink-0"
                >
                  <span>Run 60-Sec Audit</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#ebd071] shrink-0" />
                </button>
              </div>

              {/* 5 Domain Selector Pills — Fluid 1/2/3/5 Columns Across All Breakpoints */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                {OPERATIONAL_MODEL_CIRCUITS.map((c, idx) => {
                  const Icon = c.icon;
                  const active = idx === activeDomainIdx;
                  return (
                    <button
                      key={c.num}
                      type="button"
                      onClick={() => setActiveDomainIdx(idx)}
                      className={`p-3 rounded-sm text-left border transition-all cursor-pointer ${
                        active
                          ? c.activeClasses
                          : 'bg-[#f4efe4] text-[#0f1c2e] border-[#d6ccb8] hover:border-[#0f1c2e]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold mb-1">
                        <span className={active ? 'text-[#ebd071]' : c.badgeClass}>
                          DOMAIN {c.num}
                        </span>
                        <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#ebd071]' : c.badgeClass}`} />
                      </div>
                      <div className="text-xs font-bold leading-snug">{c.name}</div>
                      <div className={`text-[10px] mt-1 leading-tight ${active ? 'text-[#cbd5e1]' : 'text-[#5a616e]'}`}>
                        {c.subLens}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Domain Sub-Lens Banner */}
              <div className="px-3.5 py-2 rounded-xs bg-[#eef3f9] border border-[#0f1c2e]/15 text-xs font-mono text-[#0f1c2e] flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong className="text-[#8c6723]">Domain {selectedCircuit.num}:</strong> {selectedCircuit.name}
                </span>
                <span className="text-[#0e5a46] font-bold">
                  Sub-Lens: {selectedCircuit.subLens}
                </span>
              </div>

              {/* Active Domain Comparison Detail */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                <div className="p-4 rounded-sm bg-[#fff5f5] border border-rose-200 border-t-4 border-t-rose-700 space-y-1.5">
                  <div className="text-[11px] font-mono font-bold uppercase text-rose-800">
                    What We See Today
                  </div>
                  <p className="text-xs sm:text-sm text-[#3f424a] leading-relaxed">
                    {selectedCircuit.breaksToday}
                  </p>
                </div>

                <div className="p-4 rounded-sm bg-[#edf7f2] border border-emerald-200 border-t-4 border-t-[#0e5a46] space-y-1.5">
                  <div className="text-[11px] font-mono font-bold uppercase text-[#0e5a46]">
                    What We Install in 90 Days
                  </div>
                  <p className="text-xs sm:text-sm text-[#234135] leading-relaxed">
                    {selectedCircuit.whatWeInstall}
                  </p>
                </div>

                <div className="p-4 rounded-sm bg-gradient-to-br from-[#0b1322] via-[#101e33] to-[#0e221d] text-white border border-[#d4af37]/70 flex flex-col justify-between space-y-2 shadow-sm">
                  <div>
                    <div className="text-[10px] font-mono font-bold uppercase text-[#ebd071]">
                      Illustrative Target Outcome*
                    </div>
                    <div className="text-lg font-black text-[#f8f4ea] mt-1">
                      {selectedCircuit.outcome}
                    </div>
                    <div className="text-[10px] text-[#cbd5e1] mt-1">
                      *Organisational target benchmark measured from Day-1 baseline; non-clinical diagnostic tool.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveWorkspace('assessment')}
                    className="w-full py-2 px-3 bg-gradient-to-r from-[#d4af37] via-[#f0d878] to-[#d4af37] hover:brightness-105 text-[#0b1322] text-xs font-mono font-black uppercase rounded-xs cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Score Your Business Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Integrated 90-Day How We Do It Strip */}
              <div className="pt-4 border-t border-[#e2d8c5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {METHODOLOGY_STEPS.map((item, idx) => (
                  <div
                    key={item.step}
                    className={`p-3.5 rounded-sm border space-y-1 ${
                      idx % 2 === 0
                        ? 'bg-[#eef3f9] border-[#0f1c2e]/20'
                        : 'bg-[#edf6f2] border-[#0e221d]/20'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-mono font-black ${
                        idx % 2 === 0 ? 'text-[#0f1c2e]' : 'text-[#0e5a46]'
                      }`}
                    >
                      HOW WE DO IT · {item.step}
                    </span>
                    <div className="text-xs font-bold text-[#0f1c2e]">{item.title}</div>
                    <p className="text-[11px] text-[#475569] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {onExplorePartnerships && (
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={onExplorePartnerships}
                  className="px-4 py-2 rounded-xs bg-[#0f1c2e] hover:bg-[#162944] text-[#ebd071] border border-[#d4af37]/50 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <span>Explore Service Tracks &amp; Fractional COO Retainers</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {activePaymentItem && (
        <Suspense fallback={null}>
          <PaymentModal
            isOpen={!!activePaymentItem}
            onClose={() => setActivePaymentItem(null)}
            item={activePaymentItem}
          />
        </Suspense>
      )}

      {showCalendlyModal && (
        <Suspense fallback={null}>
          <CalendlyModal
            isOpen={showCalendlyModal}
            onClose={() => setShowCalendlyModal(false)}
            customTitle="Book 20-Min Operating Audit Debrief via Calendly"
            contextNote={`Audit Score: ${totalScore}/100 · Time Reclaimable: ${totalLostHours.toFixed(1)} hrs/wk · Exact Execution Cost: ${formatExactAmount(totalDelayCost)}/yr.`}
          />
        </Suspense>
      )}
    </section>
  );
};
