import React, { useState } from 'react';
import {
  Compass,
  Layers,
  CalendarClock,
  FileSpreadsheet,
  CheckCircle2,
  Scale,
  AlertCircle,
  Target,
  Users,
  BarChart3,
  ArrowRight,
  Lock,
} from 'lucide-react';

interface ExecutiveFocusBlueprintProps {
  onOpenConsultation: () => void;
  onTakeTest: () => void;
}

type PhaseKey = 'phase1' | 'phase2' | 'phase3' | 'phase4';

interface PhaseSpec {
  id: PhaseKey;
  badge: string;
  tag: string;
  days: string;
  title: string;
  objective: string;
  gate: string;
  deliverableCount: number;
  deliverables: string[];
  activities: { slot: string; activity: string; participants: string }[];
  notes?: string;
}

const PHASES: PhaseSpec[] = [
  {
    id: 'phase1',
    badge: 'Phase I',
    tag: 'Expose',
    days: 'Days 1–14',
    title: 'Forensic Operating Audit',
    objective:
      'Establish how leadership attention is actually consumed, where decisions stall, and why managers treat upward escalation as the safest default.',
    gate: 'Day 14 Decision Gate: CEO approves the 3 to 5 highest-value decision pathways to redesign first.',
    deliverableCount: 9,
    activities: [
      {
        slot: 'Week 1 (Days 1–5)',
        activity:
          'Executive mandate (90 min), COO alignment (60 min), 4-week calendar/metadata audit, executive & managerial interviews, and interruption mapping.',
        participants: 'CEO, COO, functional heads, selected managers',
      },
      {
        slot: 'Week 2 (Days 8–14)',
        activity:
          'Approval pathway mapping, rework analysis, cross-functional handoff tracing, synthesis, preliminary validation, and council readout.',
        participants: 'Installation Council, department reps',
      },
    ],
    deliverables: [
      'Executive Attention Allocation Map',
      'Meeting Load & Interruption Analysis',
      'Decision Bottleneck Heatmap',
      'Approval Queue & Escalation Analysis',
      'Decision Rework Register',
      'Managerial Autonomy Gap Assessment',
      'Key-Person Dependency Map',
      'Baseline KPI Dashboard',
      'Prioritised 90-Day Intervention Blueprint',
    ],
    notes:
      'Evidence hygiene: Communication reviews rely strictly on authorised metadata or redacted records with informed access, purpose limitation, and defined retention.',
  },
  {
    id: 'phase2',
    badge: 'Phase II',
    tag: 'Architect',
    days: 'Days 15–35',
    title: 'Written Decision Architecture',
    objective:
      'Convert tacit founder judgement into explicit, version-controlled operating rules that competent managers can apply consistently without guesswork.',
    gate: 'Day 35 Decision Gate: CEO signs the Authority Charter, functional heads accept ownership, and managers pass scenario testing.',
    deliverableCount: 9,
    activities: [
      {
        slot: 'Week 3',
        activity:
          'Decision Classification Workshop (2 hrs, 20–30 recurring decisions across Routine, Material, Strategic, Exceptional) & 9-point Authority Boundary Workshop (90 min).',
        participants: 'CEO, COO, Finance head, functional heads',
      },
      {
        slot: 'Week 4',
        activity:
          'CEO Judgement Extraction on real historical calls (90 min) & live Decision Scenario Simulation (2 hrs) classifying gaps as knowledge, authority, risk-perception, or avoidance.',
        participants: 'CEO, functional heads, middle managers',
      },
      {
        slot: 'Week 5',
        activity:
          'Authority Validation (90 min) & Manager Implementation Briefing (90 min) clarifying ownership, boundaries, breach handling, and review cadence.',
        participants: 'CEO, COO, functional heads, managers',
      },
    ],
    deliverables: [
      'Organisational Decision Taxonomy (Routine / Material / Strategic / Exceptional)',
      'Decision Rights & Authority Matrix (9-field spec)',
      'Financial & Operational Approval Thresholds',
      'CEO Judgement & Risk Boundary Charter',
      'Single-Owner Decision Protocol',
      'Escalation Criteria & Exceptions Register',
      'Managerial Decision Playbook',
      'Decision Scenario Assessment Results',
      'Version-Controlled Decision Architecture',
    ],
    notes:
      'Core rule: Authority is never transferred without transferring the information, resources, and accountability needed to exercise it.',
  },
  {
    id: 'phase3',
    badge: 'Phase III',
    tag: 'Embed',
    days: 'Days 36–70',
    title: 'Embedded Cadence Installation (3 × 14-Day Sprints)',
    objective:
      'Make the written architecture hold under live operating pressure—without adding meetings unless existing status discussions are removed or redesigned.',
    gate: 'Midpoint (Days 40–45) diagnostic calibration compares repeat indicators against live sprint evidence and CEO override tracking.',
    deliverableCount: 6,
    activities: [
      {
        slot: 'Sprint 1 · Weeks 6–7',
        activity:
          'Controlled delegation on 5–10 recurring decisions, weekly Manager Decision Clinics (60 min), and a dedicated CEO Intervention Review to prevent silent overrides.',
        participants: 'COO, functional heads, managers, CEO',
      },
      {
        slot: 'Sprint 2 · Weeks 8–9',
        activity:
          'Async Escalation Protocol standardised around 6 fields (Problem, Impact, Action Taken, Recommendation, Decision Required, Urgency/Deadline) across 3 routing levels.',
        participants: 'COO, functional heads, managers',
      },
      {
        slot: 'Sprint 3 · Weeks 10–11',
        activity:
          'Meeting architecture redesign (move status updates async, add closure rules), Protected Focus Protocol, and adapted weekly rhythm (Mon alignment / Midweek exceptions / Fri closure).',
        participants: 'CEO, COO, leadership bench',
      },
    ],
    deliverables: [
      'First Decision Autonomy Report (Sprint 1)',
      'Escalation Protocol, Severity Routing Matrix & 6-Field Decision Brief',
      'Escalation Effectiveness Report & Executive Interruption Rules (Sprint 2)',
      'Redesigned Executive Calendar & Meeting Governance Charter',
      'Protected Focus Protocol & Weekly Management Cadence',
      'Manager Autonomy Scorecard & Three-Sprint Performance Report',
    ],
    notes:
      'A blocked calendar slot is never counted as reclaimed time if the executive spends it clearing operational messages.',
  },
  {
    id: 'phase4',
    badge: 'Phase IV',
    tag: 'Verify',
    days: 'Days 71–90',
    title: 'Validated Handoff & Exit',
    objective:
      'Demonstrate under normal operating conditions that the system works without the consultant—or constant founder intervention—acting as the operating system.',
    gate: 'Day 90 Final Sign-Off: CEO approves system ownership, COO accepts operational maintenance, and the mandate closes cleanly.',
    deliverableCount: 11,
    activities: [
      {
        slot: 'Week 12 (Days 71–77)',
        activity:
          'System ownership transfer (90 min), executive step-away boundaries (60 min), and Day-1 to current KPI comparison (90 min).',
        participants: 'COO, functional heads, CEO',
      },
      {
        slot: 'Days 78–84',
        activity:
          'Executive Absence Simulation: 5-working-day initial live test under normal conditions (toward a longer-term 30-day absence-readiness target), with 15-min daily COO exception reviews.',
        participants: 'COO & leadership bench (consultant observes only)',
      },
      {
        slot: 'Days 85–90',
        activity:
          'Operating system audit, leadership retrospective, Day-85–90 outcome validation, CEO handover review, and formal mandate close.',
        participants: 'CEO, COO, Installation Council',
      },
    ],
    deliverables: [
      'Approved Decision Rights Charter',
      'Executive Attention Baseline vs. Final Results',
      'Managerial Authority Matrix',
      'Escalation & Exception Playbook',
      'Meeting Governance System & Weekly Cadence',
      'KPI Dashboard & Metric Definitions',
      'Decision & Accountability Registers',
      'Executive Absence Simulation Report',
      'COO System Ownership Manual',
      '30-Day Post-Installation Maintenance Plan',
      'Executive Focus Transformation Report',
    ],
  },
];

const MANDATE_SCOPES = [
  {
    label: 'Option A · Standalone',
    title: 'Single-Domain 90-Day Installation',
    desc: 'Focus exclusively on one priority domain (e.g., Executive Focus: Cognitive Capacity & Decision Architecture) with its own baseline, sprints, handover pack, and exit gate.',
    fit: 'Best when one bottleneck dominates executive drag.',
  },
  {
    label: 'Option B · Recommended',
    title: 'Modular / Sequenced Engagement',
    desc: 'Start with a diagnostic across all 5 domains, then install priority domains in structured, modular 90-day sequences matched to operational readiness.',
    fit: 'Best for 50–250 person growth-stage firms building durable cadence step by step.',
  },
  {
    label: 'Option C · Comprehensive',
    title: 'Full 5-Domain Enterprise Installation',
    desc: 'Coordinated installation across Executive Focus, Delegation Fidelity, Decision Speed, Peer Accountability, and Business Independence for complex leadership benches.',
    fit: 'Best for multi-unit enterprises and family offices preparing for expansion or diligence.',
  },
];

const GOVERNANCE_ROLES = [
  { role: 'Principal Architect (Suchita Sancheti)', resp: 'Diagnose, design, challenge, facilitate, and validate without acting as a substitute COO.' },
  { role: 'CEO / MD / Founder', resp: 'Sponsor the mandate, approve authority boundaries, and remove structural blockers.' },
  { role: 'COO / Operations Lead', resp: 'Own live installation, weekly tracking, and ongoing operational follow-through.' },
  { role: 'Functional Heads & Middle Managers', resp: 'Implement decision rights, resolve routine issues independently, and log decision records.' },
  { role: 'HR / Finance / IT Leads', resp: 'Validate financial limits, role clarity, fairness safeguards, systems access, and reporting.' },
];

const MEETING_CADENCE = [
  { meeting: 'CEO Strategic Calibration', freq: 'Fortnightly', duration: '45–60 min', owner: 'Principal Architect' },
  { meeting: 'COO Installation Meeting', freq: 'Weekly', duration: '45 min', owner: 'Architect + COO' },
  { meeting: 'Leadership Team Implementation', freq: 'Weekly', duration: '60–90 min', owner: 'COO' },
  { meeting: 'Manager Decision Clinic', freq: 'Weekly', duration: '45–60 min', owner: 'Architect / Functional Lead' },
  { meeting: 'Sprint Review', freq: 'Every 14 days', duration: '60 min', owner: 'COO + Architect' },
  { meeting: 'Executive KPI Review', freq: 'Weekly', duration: '30 min', owner: 'COO' },
  { meeting: 'Cross-Functional Exception Review', freq: 'Weekly', duration: '45 min', owner: 'Functional Heads' },
  { meeting: 'Installation Council Review', freq: 'Fortnightly', duration: '45 min', owner: 'Council (CEO/COO/Heads)' },
  { meeting: 'Final Verification & Handover', freq: 'Days 85–90', duration: '2–3 sessions', owner: 'Architect + CEO + COO' },
];

const KPI_ROWS = [
  { kpi: 'Executive operational hours / week', d1: 'Measured', d45: 'Tracked', d90: 'Target reduction' },
  { kpi: 'Routine escalations / week', d1: 'Measured', d45: 'Tracked', d90: 'Target reduction' },
  { kpi: 'Median decision-cycle time', d1: 'Measured', d45: 'Tracked', d90: 'Target reduction' },
  { kpi: 'Decisions reopened / reversed', d1: 'Measured', d45: 'Tracked', d90: 'Target reduction' },
  { kpi: 'Decisions resolved at correct level', d1: 'Measured', d45: 'Tracked', d90: 'Target improvement' },
  { kpi: 'Meeting hours / week', d1: 'Measured', d45: 'Tracked', d90: 'Target reduction' },
  { kpi: 'Protected focus hours actually used', d1: 'Measured', d45: 'Tracked', d90: 'Target increase' },
  { kpi: 'Actions closed by deadline', d1: 'Measured', d45: 'Tracked', d90: 'Target improvement' },
  { kpi: 'Unresolved escalations past SLA', d1: 'Measured', d45: 'Tracked', d90: 'Target reduction' },
  { kpi: 'Executive absence continuity', d1: 'Not tested', d45: 'Preparation', d90: '5-day test / 30-day plan' },
];

const SHEET_KIT_MODULES = [
  'Executive Dashboard & Performance Graphs',
  'KPI, KRA & OKR Tracking Sheets',
  'Decision Rights, Spend Limits & Prohibited Areas',
  'Budget Utilisation & Variance Alerts',
  'Bottom-Up Employee Proposals & Escalation Queue',
  'Executive Accountability & Reclaimed-Hours Ledger',
  'Operational Restructuring & Growth Initiatives',
  'Evidence-Based, Gender-Neutral Promotion & Fairness Panel',
  'Role-Specific Views & Automated Workspace Reminders',
  'Business Continuity & Absence-Readiness Testing Log',
];

const DEPENDENCY_MATRIX = [
  { issue: 'Decision Dependency', practice: 'Routine decisions travel upward', cost: 'Leadership bottlenecks' },
  { issue: 'Escalation Failure', practice: 'Managers escalate before exercising judgement', cost: 'Lost executive capacity' },
  { issue: 'Authority Ambiguity', practice: 'Teams are unsure what they can approve', cost: 'Delays and rework' },
  { issue: 'Cognitive Fragmentation', practice: 'Constant pings and context switching', cost: 'Reduced strategic thinking' },
  { issue: 'Accountability Leakage', practice: 'Decisions lack one clear owner or closure', cost: 'Execution inconsistency' },
];

const DIAGNOSTIC_POINTS = [
  { stage: 'Days 1–7', name: 'Diagnostic Baseline', output: 'Executive Focus Baseline across 8 constructs' },
  { stage: 'Days 40–45', name: 'Implementation Calibration', output: 'Midpoint Calibration Report vs. observed sprint behaviour' },
  { stage: 'Days 85–90', name: 'Outcome Validation', output: 'Executive Focus Transformation Report vs. absence simulation' },
];

const SEVEN_COMMITMENTS = [
  'Assess organisational operating structures',
  'Establish delegation and decision-making frameworks',
  'Implement executive accountability systems',
  'Develop leadership performance scorecards',
  'Support operational restructuring and business growth',
  'Advise founders, CEOs, and boards',
  'Deliver measurable improvements through defined engagements',
];

export const ExecutiveFocusBlueprint: React.FC<ExecutiveFocusBlueprintProps> = ({
  onOpenConsultation,
  onTakeTest,
}) => {
  const [activePhase, setActivePhase] = useState<PhaseKey>('phase1');
  const currentPhase = PHASES.find((p) => p.id === activePhase) || PHASES[0];

  return (
    <section
      id="executive-focus-blueprint"
      className="py-7 sm:py-9 px-4 sm:px-6 lg:px-8 bg-[#f8f6f0] border-t border-[#d4af37]/40 text-[#17181c] scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto space-y-6">
        {/* Masthead */}
        <div className="p-5 sm:p-6 rounded-md bg-gradient-to-r from-[#0b1322] via-[#101e33] to-[#0e221d] text-[#f8f6f0] border border-[#d4af37]/50 shadow-lg space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-[#142238] border border-[#d4af37]/50 rounded-xs text-[10px] font-mono uppercase font-bold text-[#ebd071]">
            <Compass className="w-3.5 h-3.5 text-[#ebd071]" />
            <span>90-Day Installation Architecture · Executive Focus Protocol</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-[1.8rem] font-bold font-serif leading-tight">
            Executive Focus —{' '}
            <span className="text-[#ebd071] italic">Cognitive Capacity &amp; Decision Architecture</span>
          </h2>
          <p className="text-sm sm:text-[15px] text-[#cbd5e1] max-w-4xl leading-relaxed">
            <strong className="text-[#f8f6f0] italic">Quiet burnout is often a symptom; Executive Dependency is the organisational design problem.</strong>{' '}
            Rather than promising executives freedom from meetings, this 90-day programme builds an organisation that makes sound decisions and executes cleanly without requiring constant executive intervention.
          </p>
          <div className="pt-1 flex flex-wrap gap-2 text-[11px] font-mono">
            {['01 · Expose', '02 · Architect', '03 · Embed', '04 · Verify'].map((step) => (
              <span
                key={step}
                className="px-2.5 py-1 bg-[#16243a] border border-[#d4af37]/40 text-[#f3e5ab] rounded-xs font-bold"
              >
                {step}
              </span>
            ))}
            <span className="px-2.5 py-1 bg-[#0f2922] border border-emerald-400/35 text-emerald-200 rounded-xs">
              Rule: Never add meetings without removing or redesigning existing work
            </span>
          </div>
        </div>

        {/* 1. Problem Framing: Executive Dependency (5 Interconnected Patterns) */}
        <div className="bg-white border border-[#d8cebe] rounded-md p-4 sm:p-5 space-y-3 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#ebdcc0] pb-2">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#9d7b38] font-bold block">
                Core Organisational Diagnosis
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#0f1c2e]">
                What We Actually Solve: 5 Patterns of Executive Dependency
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#555861] italic">
              Investigated against Day-1 evidence before prescribing intervention
            </span>
          </div>
          <div className="overflow-x-auto touch-scroll-x">
            <table className="w-full text-left border-collapse text-xs min-w-[540px]">
              <thead>
                <tr className="bg-[#f3ede1] border-b border-[#d8cebe] font-mono text-[10px] uppercase text-[#0f1c2e]">
                  <th className="py-2 px-3">Organisational Problem</th>
                  <th className="py-2 px-3">What It Looks Like in Practice</th>
                  <th className="py-2 px-3">Business Consequence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebdcc0]">
                {DEPENDENCY_MATRIX.map((row) => (
                  <tr key={row.issue} className="hover:bg-[#faf8f4]">
                    <td className="py-2 px-3 font-bold text-[#0f1c2e]">{row.issue}</td>
                    <td className="py-2 px-3 text-[#3f424a]">{row.practice}</td>
                    <td className="py-2 px-3 text-[#8a6723] font-semibold">{row.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. Mandate Scope Clarity (Item 2 from feedback) */}
        <div className="space-y-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#9d7b38] font-bold block">
              Clear Mandate Scope
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#0f1c2e]">
              How Clients Purchase the 90-Day Mandate: Single Domain, Modular, or Full 5-Domain
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {MANDATE_SCOPES.map((opt, idx) => (
              <div
                key={opt.label}
                className={`p-4 rounded-md border space-y-1.5 ${
                  idx === 1
                    ? 'bg-[#0f1c2e] text-[#f8f6f0] border-[#d4af37] shadow-md'
                    : 'bg-white text-[#17181c] border-[#d8cebe]'
                }`}
              >
                <span
                  className={`text-[10px] font-mono uppercase font-bold block ${
                    idx === 1 ? 'text-[#ebd071]' : 'text-[#9d7b38]'
                  }`}
                >
                  {opt.label}
                </span>
                <h4 className={`text-sm font-bold ${idx === 1 ? 'text-white' : 'text-[#0f1c2e]'}`}>
                  {opt.title}
                </h4>
                <p className={`text-xs leading-relaxed ${idx === 1 ? 'text-[#cbd5e1]' : 'text-[#4e5159]'}`}>
                  {opt.desc}
                </p>
                <p
                  className={`text-[11px] font-mono pt-1 border-t ${
                    idx === 1
                      ? 'border-[#d4af37]/30 text-[#f3e5ab]'
                      : 'border-[#ebdcc0] text-[#555861]'
                  }`}
                >
                  {opt.fit}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Interactive Phase I–IV Blueprint & Tangible Day-90 Deliverables */}
        <div className="bg-white border-2 border-[#d8cebe] rounded-md overflow-hidden shadow-sm">
          <div className="bg-[#0f1c2e] text-white px-4 sm:px-5 py-3.5 border-b-2 border-[#d4af37] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#ebd071] font-bold block">
                Day 1 to Day 90 Implementation Plan
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#faf6ec]">
                Tangible Phase-by-Phase Artefacts &amp; Decision Gates
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#f3e5ab] bg-[#16263f] border border-[#d4af37]/40 px-2.5 py-1 rounded-xs self-start sm:self-auto">
              25+ Operational Artefacts · Zero Junior Handoffs
            </span>
          </div>

          {/* Phase Selector Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#d8cebe] bg-[#f3ede1]">
            {PHASES.map((phase) => {
              const active = phase.id === activePhase;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setActivePhase(phase.id)}
                  className={`px-3 py-3 text-left transition-colors border-b-2 cursor-pointer min-h-[48px] ${
                    active
                      ? 'bg-white border-[#9d7b38] text-[#0f1c2e]'
                      : 'border-transparent text-[#555861] hover:bg-[#faf6ee] hover:text-[#17181c]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] font-mono uppercase font-bold text-[#9d7b38]">
                      {phase.badge} · {phase.tag}
                    </span>
                    <span className="text-[10px] font-mono text-[#6b6e76]">{phase.days}</span>
                  </div>
                  <div className="text-xs font-bold leading-snug mt-0.5 truncate">{phase.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Phase Detail */}
          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pb-3 border-b border-[#ebdcc0]">
              <div className="space-y-1 max-w-3xl">
                <div className="text-xs font-mono font-bold uppercase text-[#9d7b38]">
                  {currentPhase.badge} ({currentPhase.days}) · {currentPhase.tag}
                </div>
                <h4 className="text-lg font-bold text-[#0f1c2e]">{currentPhase.title}</h4>
                <p className="text-xs sm:text-sm text-[#3f424a] leading-relaxed">
                  {currentPhase.objective}
                </p>
              </div>
              <div className="p-3 rounded-xs bg-[#edf6f2] border border-[#0e221d]/25 text-xs text-[#0e221d] max-w-sm shrink-0">
                <strong className="block font-mono text-[10px] uppercase text-[#0e5a46] mb-0.5">
                  Stage Decision Gate
                </strong>
                {currentPhase.gate}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-6 space-y-2.5">
                <span className="text-[10px] font-mono uppercase font-bold text-[#0f1c2e] block">
                  Workshops, Reviews &amp; Evidence Steps
                </span>
                {currentPhase.activities.map((act) => (
                  <div key={act.slot} className="p-3 rounded-xs bg-[#faf8f4] border border-[#e2d8c9] space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <strong className="text-[#9d7b38]">{act.slot}</strong>
                      <span className="text-[#555861] text-[10px]">{act.participants}</span>
                    </div>
                    <p className="text-xs text-[#2d3038] leading-relaxed">{act.activity}</p>
                  </div>
                ))}
                {currentPhase.notes && (
                  <p className="text-[11px] text-[#555861] italic border-l-2 border-[#d4af37] pl-2.5">
                    {currentPhase.notes}
                  </p>
                )}
              </div>

              <div className="lg:col-span-6 space-y-2.5">
                <span className="text-[10px] font-mono uppercase font-bold text-[#0f1c2e] block">
                  Tangible Artefacts Delivered ({currentPhase.deliverableCount})
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {currentPhase.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-2 p-2.5 rounded-xs bg-white border border-[#e2d8c9]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0e5a46] shrink-0 mt-0.5" />
                      <span className="text-[#17181c] leading-snug">{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Seven Core Commitments + TULC Operations Sheet System */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 bg-white border border-[#d8cebe] rounded-md p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase font-bold text-[#9d7b38]">
              <Layers className="w-3.5 h-3.5" />
              <span>Seven Consulting Commitments</span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#0f1c2e]">
              Embedded Across Every 90-Day Mandate
            </h3>
            <ul className="space-y-1.5 text-xs text-[#2d3038]">
              {SEVEN_COMMITMENTS.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#9d7b38] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#ebdcc0] space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase font-bold text-[#0f1c2e]">
                <Users className="w-3.5 h-3.5 text-[#9d7b38]" />
                <span>Installation Council &amp; Governance</span>
              </div>
              <div className="space-y-1 text-[11px] text-[#4e5159]">
                {GOVERNANCE_ROLES.map((g) => (
                  <p key={g.role}>
                    <strong className="text-[#17181c]">{g.role}:</strong> {g.resp}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0f1c2e] text-[#f8f6f0] border border-[#d4af37]/60 rounded-md p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase font-bold text-[#ebd071]">
                <FileSpreadsheet className="w-4 h-4 text-[#ebd071]" />
                <span>Client-Owned Operating Workbook Kit</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-[#162944] border border-[#d4af37]/40 text-[#f3e5ab] rounded-xs">
                Minimum Input · Automated Views
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              What Your Leadership Team Actually Uses on Day 90 (Google Sheets &amp; Forms System)
            </h3>
            <p className="text-xs text-[#cbd5e1] leading-relaxed">
              Designed for minimal manual entry with background calculations, clean role-specific dashboards, and automated reminders—plus a bottom-up proposal channel so frontline teams can escalate systemic blockers cleanly.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {SHEET_KIT_MODULES.map((mod) => (
                <div
                  key={mod}
                  className="p-2.5 rounded-xs bg-[#16243a] border border-[#d4af37]/25 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ebd071] shrink-0 mt-0.5" />
                  <span className="text-[#e7e2d6] leading-snug">{mod}</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] font-mono text-[#94a3b8] pt-1 border-t border-white/10">
              Kit components include the Field Guide (PDF), reusable Operations Workbook, Demonstration Workbook, restricted Promotion/Succession Panel, and Workspace automation script. Live deployment and permissions are customised per client workspace.
            </p>
          </div>
        </div>

        {/* 5. Contractual Meeting Rhythm & Measurement / KPI Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 bg-white border border-[#d8cebe] rounded-md p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase font-bold text-[#9d7b38]">
              <CalendarClock className="w-3.5 h-3.5" />
              <span>Predictable Review Rhythm</span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#0f1c2e]">
              Contractual Meeting Cadence
            </h3>
            <p className="text-[11px] text-[#555861] leading-snug">
              These replace redundant status syncs and unstructured check-ins rather than stacking extra meetings onto an overloaded calendar.
            </p>
            <div className="overflow-x-auto touch-scroll-x">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr className="bg-[#f3ede1] border-b border-[#d8cebe] font-mono text-[10px] uppercase text-[#0f1c2e]">
                    <th className="py-1.5 px-2">Session</th>
                    <th className="py-1.5 px-2">Cadence</th>
                    <th className="py-1.5 px-2">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ebdcc0]">
                  {MEETING_CADENCE.map((m) => (
                    <tr key={m.meeting}>
                      <td className="py-1.5 px-2 font-semibold text-[#17181c]">{m.meeting}</td>
                      <td className="py-1.5 px-2 text-[#4e5159]">{m.freq}</td>
                      <td className="py-1.5 px-2 font-mono text-[#8a6723] whitespace-nowrap">{m.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#d8cebe] rounded-md p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase font-bold text-[#9d7b38]">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Operational Proof Architecture</span>
              </div>
              <span className="text-[10px] font-mono text-[#6b6e76] bg-[#faf8f4] border border-[#e2d8c9] px-2 py-0.5 rounded-xs">
                Targets Measured Against Day-1 Baseline
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#0f1c2e]">
              10-Metric KPI Ledger (Baseline → Day 45 → Day 90)
            </h3>
            <div className="overflow-x-auto touch-scroll-x">
              <table className="w-full text-left border-collapse text-[11px] min-w-[440px]">
                <thead>
                  <tr className="bg-[#f3ede1] border-b border-[#d8cebe] font-mono text-[10px] uppercase text-[#0f1c2e]">
                    <th className="py-1.5 px-2.5">KPI</th>
                    <th className="py-1.5 px-2">Baseline</th>
                    <th className="py-1.5 px-2">Day 45</th>
                    <th className="py-1.5 px-2">Day 90</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ebdcc0]">
                  {KPI_ROWS.map((row) => (
                    <tr key={row.kpi}>
                      <td className="py-1.5 px-2.5 font-semibold text-[#17181c]">{row.kpi}</td>
                      <td className="py-1.5 px-2 text-[#555861]">{row.d1}</td>
                      <td className="py-1.5 px-2 text-[#555861]">{row.d45}</td>
                      <td className="py-1.5 px-2 font-mono text-[#0e5a46] font-semibold">{row.d90}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Illustrative Calculation Box (Item 1: Explicitly NOT a verified client result) */}
            <div className="p-3 rounded-xs bg-[#faf6ee] border border-[#d4af37]/60 text-[11px] text-[#2d3038] space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[10px] uppercase font-bold text-[#8a6723]">
                <span>Illustrative Capacity Model (Hypothesis — Not a Verified Client Result)</span>
                <span>Threshold: 15 hrs/wk</span>
              </div>
              <p className="leading-relaxed">
                <strong>Example scenario:</strong> If a CEO starts at <strong>30 operational hrs/wk</strong>, redesigning meetings (10h), clarifying decision rights (8h), tightening escalations (5h), and clarifying ownership (3h) models up to <strong>26 hrs/wk</strong> of potential capacity recovered (leaving 4h retained). An hour counts as recovered <em>only</em> if work is eliminated or genuinely delegated—never if the bottleneck simply shifts onto the COO.
              </p>
            </div>
          </div>
        </div>

        {/* 6. Three-Point Diagnostic Integration + Professional Boundary (Item 4) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 bg-white border border-[#d8cebe] rounded-md p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase font-bold text-[#9d7b38]">
              <Target className="w-3.5 h-3.5" />
              <span>Three-Point Diagnostic Cadence</span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#0f1c2e]">
              How Our Assessment Supports the 90 Days
            </h3>
            <div className="space-y-2">
              {DIAGNOSTIC_POINTS.map((pt) => (
                <div key={pt.stage} className="p-2.5 rounded-xs bg-[#faf8f4] border border-[#e2d8c9]">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <strong className="text-[#9d7b38]">{pt.stage}</strong>
                    <span className="font-bold text-[#0f1c2e]">{pt.name}</span>
                  </div>
                  <p className="text-[11px] text-[#4e5159] mt-0.5">{pt.output}</p>
                </div>
              ))}
            </div>
            <p className="text-[10.5px] text-[#555861] leading-relaxed">
              <strong className="text-[#17181c]">Constructs tracked:</strong> cognitive load, decision confidence, delegation trust, escalation tendency, accountability orientation, strategic clarity, psychological safety, and communication coherence.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#fffdf8] border-2 border-[#0f1c2e]/30 border-l-4 border-l-[#0f1c2e] rounded-md p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase font-bold text-[#0f1c2e]">
              <Scale className="w-4 h-4 text-[#9d7b38]" />
              <span>Professional &amp; Methodological Boundary Statement</span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#0f1c2e]">
              Clear Distinction Between Organisational Diagnostics &amp; Clinical / Psychometric Claims
            </h3>
            <ul className="space-y-1.5 text-xs text-[#3f424a] leading-relaxed">
              <li className="flex items-start gap-2">
                <AlertCircle className="w-3.5 h-3.5 text-[#9d7b38] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#17181c]">Not a clinical or psychological diagnosis:</strong> Assessments and voice-derived indicators support{' '}
                  <em className="italic">structured organisational diagnostics only.</em> Voice characteristics cannot independently establish burnout, trustworthiness, honesty, leadership competence, or psychological safety and are always triangulated with questionnaires and operational evidence.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle className="w-3.5 h-3.5 text-[#9d7b38] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#17181c]">Supplementary handwriting inputs:</strong> Any handwriting analysis remains{' '}
                  <em className="italic">strictly supplementary and hypothesis-generating</em> unless independently validated for a specific organisational decision—never a standalone basis for hiring, promotion, or performance evaluation.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle className="w-3.5 h-3.5 text-[#9d7b38] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#17181c]">Proposed proprietary indices:</strong> Frameworks such as the Executive Attention Leakage Index, Decision Dependency Map, Managerial Autonomy Index, Escalation Quality Index, Executive Focus Recovery Ledger, and Leadership Operating Resilience Test are structured advisory instruments—<em className="italic">not established psychometric scales.</em>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Lock className="w-3.5 h-3.5 text-[#9d7b38] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#17181c]">Five non-negotiables:</strong> Never humiliate a leader publicly; never confuse silence with agreement; never trade decision safety for speed; never assign responsibility without authority and resources; and never allow selective withdrawal of formally delegated authority.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="p-4 sm:p-5 rounded-md bg-gradient-to-r from-[#0b1322] via-[#101e33] to-[#0e221d] border border-[#d4af37]/60 text-white flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="space-y-0.5 text-center sm:text-left">
            <div className="text-xs sm:text-sm font-bold text-[#f8f6f0]">
              Want to walk through how this 90-day protocol fits your leadership bench?
            </div>
            <div className="text-[11px] text-[#cbd5e1]">
              Start with the free 60-second baseline scan or request a private scoping dialogue under Mutual NDA.
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onTakeTest}
              className="px-4 py-2.5 bg-gradient-to-r from-[#d4af37] via-[#f0d878] to-[#d4af37] text-[#0b1322] text-xs font-mono font-black uppercase rounded-xs cursor-pointer flex items-center gap-1.5 min-h-[44px]"
            >
              <span>Run 60-Sec Baseline</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenConsultation}
              className="px-4 py-2.5 bg-[#16243a] hover:bg-[#1e3250] text-[#f3e5ab] border border-[#d4af37]/50 text-xs font-mono font-bold uppercase rounded-xs cursor-pointer min-h-[44px]"
            >
              Discuss Mandate Scope
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
