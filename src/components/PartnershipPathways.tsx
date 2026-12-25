import React, { useState, Suspense, lazy } from 'react';
import { PartnershipPathway, PartnershipModelId } from '../types';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  ShieldCheck,
  Check,
  CreditCard,
  CalendarClock,
  Users,
  Globe,
  ChevronDown,
  Target,
  Layers,
  X,
} from 'lucide-react';
import type { PaymentItem } from './payment/PaymentModal';

const PaymentModal = lazy(() =>
  import('./payment/PaymentModal').then((m) => ({ default: m.PaymentModal }))
);
import {
  SettlementCurrency,
  computeExactClientPreview,
  formatExactAmount,
} from '../utils/pricing';

interface PathwaysProps {
  onSelectModel: (modelId: PartnershipModelId) => void;
  onOpenConsultationWithModel: (model: PartnershipPathway) => void;
  selectedModelId?: PartnershipModelId;
}

export type DiagnosticCohortId = 'solo' | 'group';

export interface DiagnosticCohortOption {
  id: DiagnosticCohortId;
  skuId: string;
  shortLabel: string;
  title: string;
  fullFeeINR: number;
  sneakPeek: string;
  scopeNote: string;
}

export const DIAGNOSTIC_COHORT_OPTIONS: DiagnosticCohortOption[] = [
  {
    id: 'solo',
    skuId: 'mandate-diagnostic-solo',
    shortLabel: 'Solo Founder / CEO',
    title: 'Solo Founder / CEO Diagnostic',
    fullFeeINR: 38450,
    sneakPeek: 'Audit ₹28500 + Debrief ₹6450 + Platform ₹3500',
    scopeNote: '1:1 founder diagnostic, 90-day architecture plan & Council Chamber access. Full single payment.',
  },
  {
    id: 'group',
    skuId: 'mandate-diagnostic-group',
    shortLabel: 'Group (3+ Leaders)',
    title: 'Group CXO Analysis (3+ Senior Leaders)',
    fullFeeINR: 89450,
    sneakPeek: '3+ CXO Audit ₹64900 + Alignment ₹14800 + Multi-Seat Platform ₹9750',
    scopeNote: '3+ senior leaders assessed together + Council Chamber access (saves 22.45% vs. solo). Full single payment.',
  },
];

export type EmbeddingInstalmentPlanId = 'monthly' | 'split' | 'deposit';

export interface EmbeddingInstalmentOption {
  id: EmbeddingInstalmentPlanId;
  skuId: string;
  shortLabel: string;
  title: string;
  payNowINR: number;
  scheduleSummary: string;
  totalFeeINR: number;
}

export const EMBEDDING_INSTALMENT_OPTIONS: EmbeddingInstalmentOption[] = [
  {
    id: 'monthly',
    skuId: 'mandate-embedding-instalment-monthly',
    shortLabel: '3 Monthly',
    title: '3 Monthly Instalments (0% Interest)',
    payNowINR: 94884,
    scheduleSummary: '₹94884 Day 1, ₹94883 Day 30, ₹94883 Day 60',
    totalFeeINR: 284650,
  },
  {
    id: 'split',
    skuId: 'mandate-embedding-instalment-split',
    shortLabel: '2 Split',
    title: '2 Bi-Monthly Instalments (50/50 Split)',
    payNowINR: 142325,
    scheduleSummary: '2 × ₹142325 (Day 1 & Day 45)',
    totalFeeINR: 284650,
  },
  {
    id: 'deposit',
    skuId: 'mandate-deposit-embedding',
    shortLabel: '25% Lock',
    title: '25% Kickoff Lock + 2 Milestones',
    payNowINR: 71162.5,
    scheduleSummary: '₹71162.50 kickoff + 2 × ₹106743.75 (Day 30 & Day 60)',
    totalFeeINR: 284650,
  },
];

export type RetainerInstalmentPlanId = 'monthly' | 'split' | 'deposit';

export interface RetainerInstalmentOption {
  id: RetainerInstalmentPlanId;
  skuId: string;
  shortLabel: string;
  title: string;
  payNowINR: number;
  scheduleSummary: string;
  totalQuarterlyINR: number;
}

export const RETAINER_INSTALMENT_OPTIONS: RetainerInstalmentOption[] = [
  {
    id: 'monthly',
    skuId: 'mandate-retainer-instalment-monthly',
    shortLabel: '3 Monthly',
    title: '3 Monthly Instalments (0% Interest)',
    payNowINR: 68450,
    scheduleSummary: '3 × ₹68450 (Day 1, Day 30, Day 60)',
    totalQuarterlyINR: 205350,
  },
  {
    id: 'split',
    skuId: 'mandate-retainer-instalment-split',
    shortLabel: '2 Split',
    title: '2 Bi-Monthly Instalments (50/50 Split)',
    payNowINR: 102675,
    scheduleSummary: '2 × ₹102675 (Day 1 & Day 45)',
    totalQuarterlyINR: 205350,
  },
  {
    id: 'deposit',
    skuId: 'mandate-deposit-retainer',
    shortLabel: '30% Lock',
    title: '30% Quarter Lock Deposit',
    payNowINR: 61605,
    scheduleSummary: '₹61605 now + ₹143745 at kickoff',
    totalQuarterlyINR: 205350,
  },
];

interface TrackPricingMeta {
  fullFeeINR: number;
  cadenceUnit: string;
  sneakPeek: string;
  cardFeeNote: string;
}

const TRACK_PRICING: Record<PartnershipModelId, TrackPricingMeta> = {
  diagnostic: {
    fullFeeINR: 38450,
    cadenceUnit: '14-Day Audit',
    sneakPeek: 'Audit ₹28500 + Debrief ₹6450 + Platform ₹3500',
    cardFeeNote: 'Solo fee: ₹38450 ex-GST · Full single payment (Group breakdown in Fee & Scope)',
  },
  embedding: {
    fullFeeINR: 284650,
    cadenceUnit: '90-Day Build',
    sneakPeek: '56 hrs Build ₹221200 + Charter ₹28450 + Test ₹19600 + Platform ₹15400',
    cardFeeNote: 'Fee: ₹284650 ex-GST · 0% instalments available in Fee & Scope',
  },
  retainer: {
    fullFeeINR: 205350,
    cadenceUnit: 'Per Quarter',
    sneakPeek: 'Counsel ₹60900/mo + Telemetry ₹7550/mo = ₹68450/mo × 3',
    cardFeeNote: 'Fee: ₹205350 / Qtr ex-GST · 0% instalments available in Fee & Scope',
  },
};

export const PARTNERSHIP_PATHWAYS: PartnershipPathway[] = [
  {
    id: 'diagnostic',
    tierNumber: '01',
    name: 'Executive Operations Diagnostic',
    tagline: 'See exactly what is slowing your company down — in 14 days.',
    investmentAnchor: '14-Day Diagnostic',
    cadence: '14-Day Rapid Audit',
    thePain:
      'Decisions bounce between meetings and land back on the founder desk while real bottlenecks stay unspoken.',
    theDesire:
      'Plain, objective clarity on where friction gathers and what to elevate first — with zero politics.',
    theOutcome:
      'Available for 1 founder or 3+ senior leaders together. Pinpoint exact time leaks, separate systems issues from talent gaps, align leadership, and gain access to the private Council Chamber.',
    outcomes: [
      'Know with certainty whether your drag stems from systems design, role boundaries, or talent capacity',
      'Unlock direct access to the private Council Chamber for peer-level founder sparring',
      'Quantify exact weekly founder hours and annual margin leaking through approval queues',
      'Align 1 founder or 3+ senior leaders around one shared elevation priority with zero politics',
    ],
    deliverables: [
      'Built for 1 solo founder or a group of 3+ senior leaders (CEO & CXOs) together',
      'Included access to the private Council Chamber (Chatham House peer sparring room)',
      'Full 5-Domain Forensic Audit of calendars, approval queues & decision bottlenecks',
      'Founder Dependency & Margin-Leak Map detailing weekly hours & stalled execution',
      'Role Ownership & Talent vs. Systems Verdict across your senior leadership bench',
      'Written 90-Day Architecture Blueprint ranked by fastest cash, time & execution impact',
      'Private closed-door executive debrief directly with Suchita Sancheti',
    ],
    idealClient:
      'Founders or leadership teams of 3+ executives who want crystal-clear answers and Council Chamber access before committing to a 90-day overhaul.',
  },
  {
    id: 'embedding',
    tierNumber: '02',
    name: 'Operating Architecture Embedding',
    tagline: 'We build the operating system so your team runs without your constant sign-off.',
    investmentAnchor: '90-Day Build',
    cadence: '90-Day Transformation',
    thePain:
      'Org charts changed nothing. Senior leaders still hesitate on tough calls and escalate routine work back to you.',
    theDesire:
      'A self-running leadership bench that owns decisions cleanly and delivers on time without status meetings.',
    theOutcome:
      'Target reclaiming 15–20 hours weekly*, compressing routine decision waits toward a 72-hour SLA*, redesigning recurring status meetings, and running a supervised 5-day Executive Absence Simulation toward 30-day continuity before Day-90 exit.',
    outcomes: [
      'Target reclaiming 15–20 hours every week* from routine firefighting, approvals & hand-holding',
      'Compress eligible decision queues toward a 72-hour SLA* instead of multi-week committee drag',
      'Redesign recurring status meetings into single-owner 14-day leadership delivery sprints',
      'Validate continuity via a supervised 5-day Executive Absence Simulation toward 30-day readiness',
    ],
    deliverables: [
      'Direct principal-led operating build with Suchita Sancheti (zero junior handoffs)',
      'Written Delegation Charter & single-owner spend and decision limits across leaders',
      'Meeting Redesign & 14-Day Autonomous Execution Loops eliminating redundant status syncs',
      'Weekly C-Suite Peer Scorecards & Accountability Cadence (no upward escalation)',
      'Supervised 5-Day Executive Absence Simulation (scaling toward 30-day continuity protocol)',
      'Direct leadership bench calibration so managers own outcomes cleanly end-to-end',
      '100% ownership handover of custom playbooks, SOPs & Google Sheets operating kit on Day 90',
    ],
    idealClient:
      'Growth-stage CEOs and leadership teams (~50–250 employees, scalable to enterprise/family offices) ready to install standalone or sequenced 90-day governance.',
  },
  {
    id: 'retainer',
    tierNumber: '03',
    name: 'Fractional COO & Strategic Retainer',
    tagline: 'Direct executive operating counsel when the stakes are highest.',
    investmentAnchor: 'Quarterly Retainer',
    cadence: 'Quarterly Mandate',
    thePain:
      'At the top, there is no neutral peer with operating discipline to pressure-test major decisions and keep execution sharp.',
    theDesire:
      'An uncompromising Fractional COO in your corner with zero internal politics.',
    theOutcome:
      'Sustain execution velocity through expansion, transitions, or M&A with an uncompromising Fractional COO enforcing standards, succession readiness, and board confidence.',
    outcomes: [
      'Maintain high execution speed through rapid scaling, new markets, or org transitions',
      'Pressure-test high-stakes hires, restructures & board calls with an unbiased operator',
      'Prevent old founder-bottleneck habits and meeting bloat from creeping back in',
      'Protect succession depth and board confidence without a permanent full-time COO hire',
    ],
    deliverables: [
      'Ongoing Fractional COO counsel directly with Suchita Sancheti',
      'Bi-weekly C-suite operating cadence, scorecard & accountability enforcement',
      '4-hour emergency war-room response guarantee for critical crises or impasses',
      'Quarterly confidential succession, org-health & key-person dependency audits',
      'Senior CXO hiring bar calibration, role charters & 90-day onboarding reviews',
      'Pre-board operating pack review & confidential strategic sparring before key meetings',
      'Priority access to the private Council Chamber & peer executive roundtables',
    ],
    idealClient:
      'Growth CEOs, Board Chairs, and Founders navigating rapid expansion or leadership transitions.',
  },
];

const CONCLAVE_SEAT_PRICE_INR = 24850;
const CURRENCIES: SettlementCurrency[] = ['INR', 'USD', 'EUR', 'GBP', 'AED'];

export const PartnershipPathways: React.FC<PathwaysProps> = ({
  onSelectModel,
  onOpenConsultationWithModel,
  selectedModelId = 'embedding',
}) => {
  const [, setActiveModelId] = useState<PartnershipModelId>(selectedModelId);
  const [diagnosticCohortId, setDiagnosticCohortId] = useState<DiagnosticCohortId>('solo');
  const [embeddingPlanId, setEmbeddingPlanId] = useState<EmbeddingInstalmentPlanId>('monthly');
  const [retainerPlanId, setRetainerPlanId] = useState<RetainerInstalmentPlanId>('monthly');
  const [feeCurrency, setFeeCurrency] = useState<SettlementCurrency>('INR');
  const [showSpecModal, setShowSpecModal] = useState<PartnershipPathway | null>(null);
  const [activePaymentItem, setActivePaymentItem] = useState<PaymentItem | null>(null);
  const [checkoutCurrency, setCheckoutCurrency] = useState<SettlementCurrency>('INR');
  const [openPanels, setOpenPanels] = useState<
    Record<string, { outcomes: boolean; deliverables: boolean }>
  >({});

  const toggleTrackPanel = (trackId: string, panel: 'outcomes' | 'deliverables') => {
    setOpenPanels((prev) => {
      const current = prev[trackId] || { outcomes: false, deliverables: false };
      return {
        ...prev,
        [trackId]: {
          ...current,
          [panel]: !current[panel],
        },
      };
    });
  };

  const selectedDiagnosticCohort =
    DIAGNOSTIC_COHORT_OPTIONS.find((d) => d.id === diagnosticCohortId) ||
    DIAGNOSTIC_COHORT_OPTIONS[0];

  const selectedEmbeddingPlan =
    EMBEDDING_INSTALMENT_OPTIONS.find((p) => p.id === embeddingPlanId) ||
    EMBEDDING_INSTALMENT_OPTIONS[0];

  const selectedRetainerPlan =
    RETAINER_INSTALMENT_OPTIONS.find((p) => p.id === retainerPlanId) ||
    RETAINER_INSTALMENT_OPTIONS[0];

  const formatConvertedPreview = (skuId: string, inrFallback: number, curr: SettlementCurrency) => {
    const q = computeExactClientPreview(skuId, inrFallback, curr, 1);
    const amount = curr === 'INR' ? q.subtotal : q.subtotal + q.fxConversionFee;
    return `${formatExactAmount(amount, q.symbol, q.locale)} ${curr}`;
  };

  const handleSelect = (model: PartnershipPathway) => {
    setActiveModelId(model.id);
    onSelectModel(model.id);
    onOpenConsultationWithModel(model);
  };

  const handleCheckoutTrack = (model: PartnershipPathway, currencyToUse: SettlementCurrency) => {
    setCheckoutCurrency(currencyToUse);

    if (model.id === 'diagnostic') {
      setActivePaymentItem({
        id: selectedDiagnosticCohort.skuId,
        title: `${model.name} — ${selectedDiagnosticCohort.title}`,
        subtitle: `Single Full Payment (No Instalments) · ${selectedDiagnosticCohort.scopeNote}`,
        priceINR: selectedDiagnosticCohort.fullFeeINR,
        category: 'retainer_deposit',
        deliverables: model.deliverables,
      });
      return;
    }

    if (model.id === 'embedding') {
      setActivePaymentItem({
        id: selectedEmbeddingPlan.skuId,
        title: `${model.name} — ${selectedEmbeddingPlan.title}`,
        subtitle: `${selectedEmbeddingPlan.scheduleSummary}`,
        priceINR: selectedEmbeddingPlan.payNowINR,
        category: 'retainer_deposit',
        deliverables: model.deliverables,
      });
      return;
    }

    setActivePaymentItem({
      id: selectedRetainerPlan.skuId,
      title: `${model.name} — ${selectedRetainerPlan.title}`,
      subtitle: `${selectedRetainerPlan.scheduleSummary}`,
      priceINR: selectedRetainerPlan.payNowINR,
      category: 'retainer_deposit',
      deliverables: model.deliverables,
    });
  };

  const handlePayConclaveSeat = () => {
    setCheckoutCurrency('INR');
    setActivePaymentItem({
      id: 'conclave-seat-reservation',
      title: 'The Executive Advisory Board — Delegate Seat',
      subtitle: 'Closed-door CEO roundtable seat with private pre-briefing & peer dossier.',
      priceINR: CONCLAVE_SEAT_PRICE_INR,
      category: 'conclave_seat',
      deliverables: [
        'Chatham House Closed-Door Roundtable Seat',
        '60-Min Private Pre-Briefing with Suchita Sancheti',
        'Confidential Strategic Peer Review Dossier',
      ],
    });
  };

  return (
    <section
      id="partnerships"
      className="py-7 sm:py-9 border-b border-[#d4af37]/40 bg-[#efe8d8] relative"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — Sovereign Midnight Navy & Champagne Gold Masthead */}
        <div className="p-4 sm:p-6 rounded-md bg-gradient-to-r from-[#0b1322] via-[#101e33] to-[#0e221d] text-[#f8f6f0] border border-[#d4af37]/45 shadow-lg mb-5 relative overflow-hidden">
          <div className="absolute inset-0 hero-ambient-beam pointer-events-none opacity-45" />
          <div className="max-w-3xl relative z-10">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-[#0b1322]/85 text-[#ebd071] border border-[#d4af37]/50 rounded-xs text-[10px] font-mono uppercase font-black tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#ebd071]" />
              <span>Fixed Scope · Direct Principal Execution · Clean Day-90 Exit</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#f8f6f0] leading-tight">
              Leadership Consulting &amp; Fractional COO Services{' '}
              <span className="text-[#ebd071] italic">(Fixed INR Pricing)</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
              Click <strong className="text-[#f8f6f0]">Key Outcomes</strong> or{' '}
              <strong className="text-[#f8f6f0]">What We Deliver</strong> on any track to reveal the full breakdown. Open{' '}
              <strong className="text-[#ebd071]">Full Scope, Outcomes &amp; Fee</strong> for group pricing (Track 01), 0% instalment schedules (Tracks 02 &amp; 03), and currency conversion.
            </p>
          </div>
        </div>

        {/* 3 Service Cards — Fluid 1-Col Phone, 2+1 Tablet, 3-Col Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch mb-5">
          {PARTNERSHIP_PATHWAYS.map((model) => {
            const isDiagnostic = model.id === 'diagnostic';
            const isEmbedding = model.id === 'embedding';
            const isRetainer = model.id === 'retainer';
            const pricing = TRACK_PRICING[model.id];
            const panelState = openPanels[model.id] || { outcomes: false, deliverables: false };
            const outcomesList = model.outcomes || [];

            return (
              <div
                key={model.id}
                className={`fluid-card-lift rounded-md flex flex-col justify-between transition-all duration-300 relative ${
                  isRetainer ? 'md:col-span-2 lg:col-span-1' : ''
                } ${
                  isEmbedding
                    ? 'bg-gradient-to-b from-[#0b1322] via-[#111c30] to-[#141416] text-white border-2 border-[#d4af37] shadow-xl ring-1 ring-[#d4af37]/30'
                    : isRetainer
                      ? 'bg-[#fcfbf8] text-[#141416] border border-[#0e221d]/30 hover:border-[#0e221d] shadow-sm hover:shadow-lg'
                      : 'bg-[#fcfbf8] text-[#141416] border border-[#0f1c2e]/30 hover:border-[#0f1c2e] shadow-sm hover:shadow-lg'
                }`}
              >
                {isDiagnostic && (
                  <div className="bg-gradient-to-r from-[#0b1322] to-[#132540] text-[#ebd071] text-[10px] font-mono uppercase font-black tracking-wider px-4 py-2.5 rounded-t-sm flex items-center justify-center gap-1.5 border-b border-[#d4af37]/50">
                    <Users className="w-3 h-3 text-[#ebd071]" />
                    <span>FOR 1 FOUNDER OR 3+ LEADERS TOGETHER</span>
                  </div>
                )}

                {isEmbedding && (
                  <div className="bg-gradient-to-r from-[#c89f2c] via-[#f0d878] to-[#c89f2c] text-[#0b1322] text-[10px] font-mono uppercase font-black tracking-wider px-4 py-2.5 rounded-t-xs flex items-center justify-center gap-1.5">
                    <span>FLAGSHIP 90-DAY BUILD · 0% INSTALMENTS</span>
                  </div>
                )}

                {isRetainer && (
                  <div className="bg-gradient-to-r from-[#0e221d] to-[#16362d] text-[#ebd071] text-[10px] font-mono uppercase font-black tracking-wider px-4 py-2.5 rounded-t-sm flex items-center justify-center gap-1.5 border-b border-[#d4af37]/50">
                    <CalendarClock className="w-3 h-3 text-[#6ee7b7]" />
                    <span>QUARTERLY FRACTIONAL COO · 0% INSTALMENTS</span>
                  </div>
                )}

                <div className="p-5 space-y-3.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-3.5">
                    <div
                      className={`flex items-center justify-between pb-2 border-b ${
                        isEmbedding
                          ? 'border-[#d4af37]/30'
                          : isRetainer
                            ? 'border-[#0e221d]/20'
                            : 'border-[#0f1c2e]/20'
                      }`}
                    >
                      <span
                        className={`text-xs font-mono font-black uppercase tracking-wider ${
                          isEmbedding
                            ? 'text-[#ebd071]'
                            : isRetainer
                              ? 'text-[#0e221d]'
                              : 'text-[#0f1c2e]'
                        }`}
                      >
                        Track {model.tierNumber}
                      </span>
                      <span
                        className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-xs border ${
                          isEmbedding
                            ? 'text-[#f5e6b3] bg-[#162338] border-[#d4af37]/40'
                            : isRetainer
                              ? 'text-[#0e221d] bg-[#edf6f2] border-[#0e221d]/25'
                              : 'text-[#0f1c2e] bg-[#eef3f9] border-[#0f1c2e]/25'
                        }`}
                      >
                        {model.cadence}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3
                        className={`text-lg sm:text-xl font-bold font-serif leading-snug ${
                          isEmbedding
                            ? 'text-[#f8f4ea]'
                            : isRetainer
                              ? 'text-[#0e221d]'
                              : 'text-[#0f1c2e]'
                        }`}
                      >
                        {model.name}
                      </h3>
                      <p
                        className={`text-xs italic font-serif leading-relaxed ${
                          isEmbedding ? 'text-[#cbd5e1]' : 'text-[#555861]'
                        }`}
                      >
                        &ldquo;{model.tagline}&rdquo;
                      </p>
                      <p
                        className={`text-xs leading-relaxed pt-0.5 ${
                          isEmbedding ? 'text-[#dbe3ee]' : 'text-[#3f424a]'
                        }`}
                      >
                        {model.theOutcome}
                      </p>
                    </div>

                    {/* Interactive Motion-Graphic Reveal Buttons */}
                    <div className="space-y-2.5 pt-1">
                      {/* 1. KEY OUTCOMES BUTTON + SMOOTH REVEAL */}
                      <div className="space-y-0">
                        <button
                          type="button"
                          onClick={() => toggleTrackPanel(model.id, 'outcomes')}
                          aria-expanded={panelState.outcomes}
                          className={`group w-full px-3.5 py-2.5 rounded-xs border flex items-center justify-between gap-2 transition-all duration-300 cursor-pointer active:scale-[0.99] ${
                            panelState.outcomes
                              ? isEmbedding
                                ? 'bg-gradient-to-r from-[#d4af37] via-[#ebd071] to-[#d4af37] text-[#0b1322] border-[#f0d878] shadow-md'
                                : isRetainer
                                  ? 'bg-[#0e221d] text-[#f8f4ea] border-[#d4af37] shadow-md'
                                  : 'bg-[#0f1c2e] text-[#f8f4ea] border-[#d4af37] shadow-md'
                              : isEmbedding
                                ? 'btn-motion-sheen bg-[#162338] hover:bg-[#1e2f4a] text-[#f5e6b3] border-[#d4af37]/65 hover:border-[#f0d878]'
                                : isRetainer
                                  ? 'btn-motion-sheen bg-[#0e221d] hover:bg-[#15332b] text-[#f8f4ea] border-[#d4af37]/65 hover:border-[#d4af37]'
                                  : 'btn-motion-sheen bg-[#0f1c2e] hover:bg-[#162944] text-[#f8f4ea] border-[#d4af37]/65 hover:border-[#d4af37]'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <Target
                              className={`w-3.5 h-3.5 shrink-0 ${
                                panelState.outcomes && isEmbedding
                                  ? 'text-[#0b1322]'
                                  : isRetainer
                                    ? 'text-[#6ee7b7]'
                                    : 'text-[#ebd071]'
                              }`}
                            />
                            <span className="text-xs font-mono font-black uppercase tracking-wider truncate">
                              Key Outcomes
                            </span>
                          </span>

                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                              panelState.outcomes
                                ? `rotate-180 ${isEmbedding ? 'text-[#0b1322]' : 'text-[#ebd071]'}`
                                : 'text-[#ebd071]'
                            }`}
                          />
                        </button>

                        <div
                          className={`grid transition-all duration-300 ease-out ${
                            panelState.outcomes
                              ? 'grid-rows-[1fr] opacity-100 mt-1.5'
                              : 'grid-rows-[0fr] opacity-0 mt-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div
                              className={`p-3 rounded-xs border ${
                                isEmbedding
                                  ? 'bg-[#142034] border-[#d4af37]/40'
                                  : isRetainer
                                    ? 'bg-[#edf6f2] border-[#0e221d]/25'
                                    : 'bg-[#eef3f9] border-[#0f1c2e]/25'
                              }`}
                            >
                              <ul
                                className={`space-y-2 text-xs ${
                                  isEmbedding ? 'text-[#f1ece1]' : 'text-[#141416]'
                                }`}
                              >
                                {outcomesList.map((outcome, idx) => (
                                  <li
                                    key={`${model.id}-out-${idx}-${panelState.outcomes}`}
                                    style={{ animationDelay: `${idx * 55}ms` }}
                                    className={`flex items-start gap-2 ${
                                      panelState.outcomes ? 'reveal-pointer-item' : ''
                                    }`}
                                  >
                                    <ArrowRight
                                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                        isEmbedding
                                          ? 'text-[#ebd071]'
                                          : isRetainer
                                            ? 'text-[#0e5a46]'
                                            : 'text-[#1d4ed8]'
                                      }`}
                                    />
                                    <span className="leading-snug">{outcome}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 2. WHAT WE DELIVER BUTTON + SMOOTH REVEAL */}
                      <div className="space-y-0">
                        <button
                          type="button"
                          onClick={() => toggleTrackPanel(model.id, 'deliverables')}
                          aria-expanded={panelState.deliverables}
                          className={`group w-full px-3.5 py-2.5 rounded-xs border flex items-center justify-between gap-2 transition-all duration-300 cursor-pointer active:scale-[0.99] ${
                            panelState.deliverables
                              ? isEmbedding
                                ? 'bg-gradient-to-r from-[#d4af37] via-[#ebd071] to-[#d4af37] text-[#0b1322] border-[#f0d878] shadow-md'
                                : isRetainer
                                  ? 'bg-[#0e221d] text-[#f8f4ea] border-[#d4af37] shadow-md'
                                  : 'bg-[#0f1c2e] text-[#f8f4ea] border-[#d4af37] shadow-md'
                              : isEmbedding
                                ? 'btn-motion-sheen btn-motion-sheen-delay bg-[#162338] hover:bg-[#1e2f4a] text-[#f5e6b3] border-[#d4af37]/65 hover:border-[#f0d878]'
                                : isRetainer
                                  ? 'btn-motion-sheen btn-motion-sheen-delay bg-[#edf6f2] hover:bg-[#0e221d] text-[#0e221d] hover:text-[#f8f4ea] border-[#0e221d]/40 hover:border-[#d4af37]'
                                  : 'btn-motion-sheen btn-motion-sheen-delay bg-[#eef3f9] hover:bg-[#0f1c2e] text-[#0f1c2e] hover:text-[#f8f4ea] border-[#0f1c2e]/40 hover:border-[#d4af37]'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <Layers
                              className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                                panelState.deliverables && isEmbedding
                                  ? 'text-[#0b1322]'
                                  : isEmbedding
                                    ? 'text-[#ebd071]'
                                    : panelState.deliverables
                                      ? 'text-[#ebd071]'
                                      : isRetainer
                                        ? 'text-[#0e5a46] group-hover:text-[#6ee7b7]'
                                        : 'text-[#0f1c2e] group-hover:text-[#ebd071]'
                              }`}
                            />
                            <span className="text-xs font-mono font-black uppercase tracking-wider truncate">
                              What We Deliver
                            </span>
                          </span>

                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                              panelState.deliverables
                                ? `rotate-180 ${isEmbedding ? 'text-[#0b1322]' : 'text-[#ebd071]'}`
                                : isEmbedding
                                  ? 'text-[#ebd071]'
                                  : isRetainer
                                    ? 'text-[#0e5a46] group-hover:text-[#ebd071]'
                                    : 'text-[#0f1c2e] group-hover:text-[#ebd071]'
                            }`}
                          />
                        </button>

                        <div
                          className={`grid transition-all duration-300 ease-out ${
                            panelState.deliverables
                              ? 'grid-rows-[1fr] opacity-100 mt-1.5'
                              : 'grid-rows-[0fr] opacity-0 mt-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div
                              className={`p-3 rounded-xs border ${
                                isEmbedding
                                  ? 'bg-[#142034] border-[#d4af37]/40'
                                  : isRetainer
                                    ? 'bg-[#f4faf7] border-[#0e221d]/25'
                                    : 'bg-[#f5f8fc] border-[#0f1c2e]/25'
                              }`}
                            >
                              <ul
                                className={`space-y-2 text-xs ${
                                  isEmbedding ? 'text-zinc-200' : 'text-[#141416]'
                                }`}
                              >
                                {model.deliverables.map((del, idx) => (
                                  <li
                                    key={`${model.id}-del-${idx}-${panelState.deliverables}`}
                                    style={{ animationDelay: `${idx * 50}ms` }}
                                    className={`flex items-start gap-2 ${
                                      panelState.deliverables ? 'reveal-pointer-item' : ''
                                    }`}
                                  >
                                    <CheckCircle2
                                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                        isEmbedding
                                          ? 'text-[#ebd071]'
                                          : isRetainer
                                            ? 'text-[#0e5a46]'
                                            : 'text-[#0f1c2e]'
                                      }`}
                                    />
                                    <span className="font-medium leading-snug">{del}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Understated Small-Font Fee Line Only */}
                  <div
                    className={`pt-2.5 border-t ${
                      isEmbedding ? 'border-[#d4af37]/30' : 'border-[#d4af37]/35'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-mono leading-snug ${
                        isEmbedding ? 'text-zinc-400' : 'text-[#6b6e76]'
                      }`}
                    >
                      {pricing.cardFeeNote}
                    </p>
                  </div>
                </div>

                {/* Sovereign Primary / Secondary Buttons */}
                <div className="p-5 pt-0 space-y-2">
                  <button
                    type="button"
                    onClick={() => setShowSpecModal(model)}
                    className={`w-full py-2.5 px-3 font-bold text-xs font-mono uppercase tracking-wider rounded-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      isEmbedding
                        ? 'bg-gradient-to-r from-[#d4af37] via-[#f0d878] to-[#d4af37] hover:brightness-105 text-[#0b1322] font-black shadow-sm'
                        : isRetainer
                          ? 'bg-[#0e221d] hover:bg-[#15332b] text-[#f8f6f0] border border-[#d4af37]/60'
                          : 'bg-[#0f1c2e] hover:bg-[#162944] text-[#f8f6f0] border border-[#d4af37]/60'
                    }`}
                  >
                    <Download
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isEmbedding ? 'text-[#0b1322]' : 'text-[#ebd071]'
                      }`}
                    />
                    <span>Full Scope, Outcomes &amp; Fee</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelect(model)}
                    className={`w-full py-2 px-2 text-[11px] font-mono uppercase font-bold rounded-xs border transition-colors flex items-center justify-center gap-1 cursor-pointer ${
                      isEmbedding
                        ? 'bg-[#162338] hover:bg-[#1e2f4a] text-[#f5e6b3] border-[#d4af37]/40'
                        : isRetainer
                          ? 'bg-white hover:bg-[#edf6f2] text-[#0e221d] border-[#0e221d]/25'
                          : 'bg-white hover:bg-[#eef3f9] text-[#0f1c2e] border-[#0f1c2e]/25'
                    }`}
                  >
                    <span>Inquire First</span>
                    <ArrowRight
                      className={`w-3 h-3 ${
                        isEmbedding
                          ? 'text-[#ebd071]'
                          : isRetainer
                            ? 'text-[#0e5a46]'
                            : 'text-[#0f1c2e]'
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 90-Day Mandate Scope Clarity Strip + Blueprint Jump-Link */}
        <div className="p-4 sm:p-5 rounded-md bg-white border-2 border-[#d8cebe] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#8a6723] font-black">
              90-Day Mandate Scope Options · Diagnostic Targets vs. Verified Outcomes
            </div>
            <p className="text-xs sm:text-[13px] text-[#2d3038] leading-relaxed max-w-3xl">
              Choose a <strong>Standalone Single-Domain</strong> install (e.g., Executive Focus), a{' '}
              <strong>Modular / Sequenced</strong> rollout (recommended for ~50–250 employee firms),
              or a <strong>Full 5-Domain</strong> mandate. <em className="italic">*Numeric outcomes (15–20 hrs/wk, ≤72h SLAs,
              absence tests) represent targets measured against your Day-1 baseline—not guaranteed universal results.</em>
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('executive-focus-blueprint');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } else {
                try {
                  window.history.pushState(null, '', '/services');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                  setTimeout(() => {
                    document
                      .getElementById('executive-focus-blueprint')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 180);
                } catch {}
              }
            }}
            className="shrink-0 px-4 py-2.5 min-h-[44px] bg-[#0f1c2e] hover:bg-[#172b47] text-[#ebd071] border border-[#d4af37]/60 text-xs font-mono font-bold uppercase tracking-wider rounded-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>View Full 90-Day Blueprint</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#ebd071]" />
          </button>
        </div>

        {/* Advisory Board Conclave Strip */}
        <div
          id="council-feature"
          className="p-5 sm:p-6 rounded-md bg-gradient-to-r from-[#0b1322] via-[#101e33] to-[#0e221d] text-white border-2 border-[#d4af37]/80 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#ebd071] font-bold">
              <span>Executive Advisory Board Conclave</span>
            </div>
            <h4 className="text-base sm:text-lg font-bold font-serif text-[#f8f4ea]">
              Closed-Door CEO Sparring Conclaves Across Mumbai, Bengaluru, Dubai &amp; London
            </h4>
            <p className="text-[11px] text-[#cbd5e1] font-mono">
              Chatham House roundtable seat with private pre-briefing &amp; peer dossier · Delegate fee: {formatExactAmount(CONCLAVE_SEAT_PRICE_INR)} ex-GST
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-end gap-2 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={handlePayConclaveSeat}
              className="px-4 py-2.5 min-h-[44px] bg-gradient-to-r from-[#d4af37] via-[#f0d878] to-[#d4af37] hover:brightness-105 text-[#0b1322] font-black text-xs uppercase tracking-wider rounded-xs font-mono cursor-pointer sm:whitespace-nowrap flex items-center justify-center gap-1.5"
            >
              <CreditCard className="w-3.5 h-3.5 text-[#0b1322] shrink-0" />
              <span>Reserve Delegate Seat</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const retainer =
                  PARTNERSHIP_PATHWAYS.find((p) => p.id === 'retainer') ||
                  PARTNERSHIP_PATHWAYS[0];
                onOpenConsultationWithModel(retainer);
              }}
              className="px-3.5 py-2.5 min-h-[44px] bg-[#0b1322]/75 hover:bg-[#162842] text-[#f5e6b3] border border-[#d4af37]/50 text-xs uppercase font-mono tracking-wider rounded-xs cursor-pointer sm:whitespace-nowrap flex items-center justify-center"
            >
              <span>Inquire Protocol</span>
            </button>
          </div>
        </div>
      </div>

      {/* FULL SCOPE, OUTCOMES & FEE MODAL (ONLY PLACE FOR FULL LIST, GROUP BREAKDOWN, INSTALMENTS & CURRENCY CONVERSION) */}
      {showSpecModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0b1322]/75 backdrop-blur-2xs p-2 sm:p-4 overflow-y-auto">
          <div className="bg-[#fcfbf8] border-2 border-[#d4af37] rounded-md max-w-xl w-full shadow-2xl my-auto max-h-[92dvh] flex flex-col animate-in fade-in duration-200 text-[#141416] overflow-hidden">
            <div className="bg-gradient-to-r from-[#0b1322] via-[#101e33] to-[#0e221d] text-white px-4 sm:px-6 py-3.5 sm:py-4 flex items-start justify-between gap-2 border-b-2 border-[#d4af37] shrink-0">
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase text-[#ebd071] font-black tracking-wider block">
                  Full Scope, Outcomes &amp; Fee · Track {showSpecModal.tierNumber}
                </span>
                <h3 className="text-base sm:text-lg font-bold font-serif text-[#f8f4ea] mt-0.5 leading-snug">
                  {showSpecModal.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowSpecModal(null)}
                className="text-[#ebd071] hover:text-white p-2 cursor-pointer rounded-xs transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
                aria-label="Close Fee and Scope"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4 flex-1 min-h-0 flex flex-col overflow-hidden">
              <div className="space-y-3 text-xs leading-relaxed text-[#141416] flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1">
              {/* Currency Converter — Exclusively Inside Fee & Scope */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-[#faf8f4] border border-[#d8cebe] rounded-xs">
                <span className="text-[10px] font-mono uppercase text-[#4e5159] font-bold flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#9d7b38]" />
                  <span>Convert Fee Currency</span>
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  {CURRENCIES.map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => setFeeCurrency(curr)}
                      className={`px-2.5 py-1 min-h-[30px] rounded-2xs text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                        feeCurrency === curr
                          ? 'bg-[#141416] text-[#d4af37]'
                          : 'bg-white border border-[#d8cebe] text-[#4e5159] hover:text-[#17181c]'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Compact Small-Font Fee Summary Box */}
              <div className="p-3 bg-gradient-to-r from-[#0b1322] to-[#122035] text-white border border-[#d4af37] rounded-xs space-y-1 font-mono text-[11px]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#d4af37] font-bold">
                    {showSpecModal.id === 'diagnostic'
                      ? selectedDiagnosticCohort.title
                      : `Total Fee (${feeCurrency === 'INR' ? 'Ex-GST' : 'Incl. FX'})`}
                  </span>
                  <span className="text-[#d4af37] font-bold tabular-nums shrink-0">
                    {showSpecModal.id === 'diagnostic'
                      ? formatConvertedPreview(
                          selectedDiagnosticCohort.skuId,
                          selectedDiagnosticCohort.fullFeeINR,
                          feeCurrency
                        )
                      : formatConvertedPreview(
                          `total-${showSpecModal.id}`,
                          TRACK_PRICING[showSpecModal.id].fullFeeINR,
                          feeCurrency
                        )}
                  </span>
                </div>

                {feeCurrency === 'INR' && (
                  <div className="text-[10px] text-zinc-400">
                    {showSpecModal.id === 'diagnostic'
                      ? selectedDiagnosticCohort.sneakPeek
                      : TRACK_PRICING[showSpecModal.id].sneakPeek}
                  </div>
                )}

                {showSpecModal.id === 'diagnostic' && (
                  <div className="flex justify-between text-zinc-300 pt-1 text-[10px]">
                    <span>Payment Terms:</span>
                    <span className="text-[#f3e5ab] font-bold">
                      Single Full Payment (No Instalments)
                    </span>
                  </div>
                )}

                {showSpecModal.id === 'embedding' && (
                  <div className="flex justify-between text-zinc-300 pt-1 text-[10px]">
                    <span>Selected Instalment ({selectedEmbeddingPlan.shortLabel}):</span>
                    <span className="text-[#f3e5ab] font-bold tabular-nums">
                      {formatConvertedPreview(
                        selectedEmbeddingPlan.skuId,
                        selectedEmbeddingPlan.payNowINR,
                        feeCurrency
                      )}{' '}
                      due today
                    </span>
                  </div>
                )}

                {showSpecModal.id === 'retainer' && (
                  <div className="flex justify-between text-zinc-300 pt-1 text-[10px]">
                    <span>Selected Instalment ({selectedRetainerPlan.shortLabel}):</span>
                    <span className="text-[#f3e5ab] font-bold tabular-nums">
                      {formatConvertedPreview(
                        selectedRetainerPlan.skuId,
                        selectedRetainerPlan.payNowINR,
                        feeCurrency
                      )}{' '}
                      due today
                    </span>
                  </div>
                )}

                {feeCurrency !== 'INR' && (
                  <div className="text-[10px] text-zinc-400 pt-0.5">
                    0% Export GST Exempt · Includes cross-border FX conversion.
                  </div>
                )}
              </div>

              {/* TRACK 01 ONLY: Solo vs Group (3+ CXOs) Breakdown */}
              {showSpecModal.id === 'diagnostic' && (
                <div className="p-3 bg-[#faf6ee] border border-[#d4af37]/70 rounded-xs space-y-2">
                  <strong className="text-[#9d7b38] block text-[10px] font-mono uppercase">
                    Solo Founder vs. Group Analysis (3+ Senior Leaders) — Single Payment
                  </strong>
                  <div className="space-y-1.5">
                    {DIAGNOSTIC_COHORT_OPTIONS.map((opt) => {
                      const active = diagnosticCohortId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setDiagnosticCohortId(opt.id)}
                          className={`w-full text-left p-2.5 rounded-xs border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-[#141416] text-white border-[#d4af37]'
                              : 'bg-white text-[#17181c] border-[#d8cebe] hover:border-[#9d7b38]'
                          }`}
                        >
                          <div>
                            <div
                              className={`text-xs font-bold ${
                                active ? 'text-[#d4af37]' : 'text-[#17181c]'
                              }`}
                            >
                              {opt.title}
                            </div>
                            <div
                              className={`text-[10px] font-mono ${
                                active ? 'text-zinc-300' : 'text-[#4e5159]'
                              }`}
                            >
                              {feeCurrency === 'INR' ? opt.sneakPeek : opt.scopeNote}
                            </div>
                          </div>
                          <span
                            className={`text-[11px] font-mono font-bold tabular-nums shrink-0 ${
                              active ? 'text-[#d4af37]' : 'text-[#9d7b38]'
                            }`}
                          >
                            {formatConvertedPreview(opt.skuId, opt.fullFeeINR, feeCurrency)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TRACK 02 ONLY: 90-Day Embedding 0% Instalment Selector */}
              {showSpecModal.id === 'embedding' && (
                <div className="p-3 bg-[#faf6ee] border border-[#d4af37]/70 rounded-xs space-y-2">
                  <strong className="text-[#9d7b38] block text-[10px] font-mono uppercase">
                    Choose 90-Day Build Payment Plan (0% Interest)
                  </strong>
                  <div className="space-y-1.5">
                    {EMBEDDING_INSTALMENT_OPTIONS.map((opt) => {
                      const active = embeddingPlanId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setEmbeddingPlanId(opt.id)}
                          className={`w-full text-left p-2.5 rounded-xs border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-[#141416] text-white border-[#d4af37]'
                              : 'bg-white text-[#17181c] border-[#d8cebe] hover:border-[#9d7b38]'
                          }`}
                        >
                          <div>
                            <div
                              className={`text-xs font-bold ${
                                active ? 'text-[#d4af37]' : 'text-[#17181c]'
                              }`}
                            >
                              {opt.title}
                            </div>
                            <div
                              className={`text-[10px] font-mono ${
                                active ? 'text-zinc-300' : 'text-[#4e5159]'
                              }`}
                            >
                              {feeCurrency === 'INR'
                                ? opt.scheduleSummary
                                : `Converted at live ${feeCurrency} schedule (0% markup)`}
                            </div>
                          </div>
                          <span
                            className={`text-[11px] font-mono font-bold tabular-nums shrink-0 ${
                              active ? 'text-[#d4af37]' : 'text-[#9d7b38]'
                            }`}
                          >
                            {formatConvertedPreview(opt.skuId, opt.payNowINR, feeCurrency)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TRACK 03 ONLY: Fractional COO Retainer 0% Instalment Selector */}
              {showSpecModal.id === 'retainer' && (
                <div className="p-3 bg-[#faf6ee] border border-[#d4af37]/70 rounded-xs space-y-2">
                  <strong className="text-[#9d7b38] block text-[10px] font-mono uppercase">
                    Choose Retainer Instalment Plan (0% Interest)
                  </strong>
                  <div className="space-y-1.5">
                    {RETAINER_INSTALMENT_OPTIONS.map((opt) => {
                      const active = retainerPlanId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setRetainerPlanId(opt.id)}
                          className={`w-full text-left p-2.5 rounded-xs border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-[#141416] text-white border-[#d4af37]'
                              : 'bg-white text-[#17181c] border-[#d8cebe] hover:border-[#9d7b38]'
                          }`}
                        >
                          <div>
                            <div
                              className={`text-xs font-bold ${
                                active ? 'text-[#d4af37]' : 'text-[#17181c]'
                              }`}
                            >
                              {opt.title}
                            </div>
                            <div
                              className={`text-[10px] font-mono ${
                                active ? 'text-zinc-300' : 'text-[#4e5159]'
                              }`}
                            >
                              {feeCurrency === 'INR'
                                ? opt.scheduleSummary
                                : `Converted at live ${feeCurrency} schedule (0% markup)`}
                            </div>
                          </div>
                          <span
                            className={`text-[11px] font-mono font-bold tabular-nums shrink-0 ${
                              active ? 'text-[#d4af37]' : 'text-[#9d7b38]'
                            }`}
                          >
                            {formatConvertedPreview(opt.skuId, opt.payNowINR, feeCurrency)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {showSpecModal.outcomes && showSpecModal.outcomes.length > 0 && (
                <div>
                  <strong className="text-[#9d7b38] block text-[10px] font-mono uppercase mb-1.5">
                    Key Outcomes
                  </strong>
                  <ul className="space-y-1.5">
                    {showSpecModal.outcomes.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 bg-white p-2 rounded-xs border border-[#e2d8c9]"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#9d7b38] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <strong className="text-[#9d7b38] block text-[10px] font-mono uppercase mb-1.5">
                  Included Deliverables
                </strong>
                <ul className="space-y-1.5">
                  {showSpecModal.deliverables.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 bg-[#faf8f4] p-2 rounded-xs border border-[#e2d8c9]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#9d7b38] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

              <div className="pt-3 border-t border-[#d8cebe] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-mono font-bold text-[#9d7b38]">
                  {showSpecModal.cadence}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSpecModal(null)}
                    className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-[#141416] text-xs font-bold rounded-xs cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const m = showSpecModal;
                      setShowSpecModal(null);
                      handleCheckoutTrack(m, feeCurrency);
                    }}
                    className="px-3.5 py-1.5 bg-[#0f1c2e] hover:bg-[#162944] text-[#ebd071] border border-[#d4af37] text-xs font-black uppercase font-mono rounded-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <CreditCard className="w-3.5 h-3.5 text-[#ebd071]" />
                    <span>Proceed to Payment</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activePaymentItem && (
        <Suspense fallback={null}>
          <PaymentModal
            isOpen={!!activePaymentItem}
            onClose={() => setActivePaymentItem(null)}
            item={activePaymentItem}
            initialCurrency={checkoutCurrency}
            allowCurrencySwitch={false}
          />
        </Suspense>
      )}
    </section>
  );
};
