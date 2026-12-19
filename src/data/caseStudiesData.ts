import { CaseStudy } from '../types';

/**
 * Strictly Anonymized Institutional Case Studies (Chatham House Protocol).
 * Zero client names, zero personal names, zero private financial disclosures.
 * Every dossier maps to our 5 Operational Domains and today's 6 leadership realities:
 * Quiet Burnout, AI Judgment, Regenerative Speed, Influence Without Rank, Fragile Trust, Stalled Pipelines.
 */
export const ANONYMOUS_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'b2b-fintech-focus-decoupling',
    dossierCode: 'TULC-CS-01',
    organizationType: 'Founder-Led B2B Fintech',
    sector: 'Cross-Border Payments & Treasury Infrastructure',
    geography: 'India & UAE',
    scale: 'Growth Scale-Up · 320+ Team · 2 Regions',
    anonymizationNote: 'Client identity & executive names withheld under mutual NDA',
    trackId: 'embedding',
    modelApplied: 'Track 02 · Operating Architecture Embedding',
    duration: '90-Day Mandate',
    domainsActivated: ['01 · Executive Focus', '02 · Delegation Fidelity'],
    leadershipRealities: ['Quiet Burnout', 'Stalled Pipelines'],
    challenge:
      'Strong commercial momentum had outgrown the early founder-centric rhythm. Capable functional heads continued routing routine commercial sign-offs to the Founder-CEO each evening, creating quiet burnout at the top and slowing enterprise onboarding.',
    interventions: [
      'Audited 30 days of approval queues to separate true board-level calls from repeatable operating decisions',
      'Installed a written single-owner Delegation Charter with clear spend bands and risk boundaries across 6 functional heads',
      'Validated operational independence through a live 30-day Founder Absence Stress-Test across commercial delivery and hiring',
    ],
    quantifiedImpact: {
      primaryMetric: '22h → 4h',
      primaryContext: 'Weekly founder time spent on routine approvals',
      secondaryMetric: '30-Day Pass',
      secondaryContext: 'Live founder absence test completed with zero revenue stall',
    },
    beforeAfterLedger: [
      {
        dimension: 'Weekly Founder Escalation Load',
        before: '22+ hrs/wk across late-evening approvals & status pings',
        day90: '4 hrs/wk focused strictly on strategic exceptions & capital',
      },
      {
        dimension: 'Enterprise Deal Sign-Off Cycle',
        before: '11 business days awaiting central commercial review',
        day90: '36 hours via written authority bands & exception rules',
      },
      {
        dimension: 'Executive Sustainability',
        before: 'Persistent quiet burnout across the founder & top 4 VPs',
        day90: 'Protected deep-work blocks & calm weekly operating cadence',
      },
    ],
    executiveQuote: {
      quote:
        'Nothing about our people was lacking—our early operating design had simply been outgrown. Reclaiming 18 hours a week without dropping a single client commitment changed the trajectory of both the business and my life.',
      role: 'Founder & Managing Director',
      organizationProfile: 'B2B Payments Scale-Up · India & UAE (Identity Protected)',
    },
  },
  {
    id: 'enterprise-ai-saas-judgment-guardrails',
    dossierCode: 'TULC-CS-02',
    organizationType: 'Enterprise Cloud & AI SaaS',
    sector: 'B2B Workflow Automation & Data Platforms',
    geography: 'Bengaluru & North America',
    scale: 'Series B–C Enterprise · 240+ Team',
    anonymizationNote: 'Client identity & executive names withheld under mutual NDA',
    trackId: 'embedding',
    modelApplied: 'Track 02 · Operating Architecture Embedding',
    duration: '90-Day Mandate',
    domainsActivated: ['02 · Delegation Fidelity', '03 · Decision Speed'],
    leadershipRealities: ['AI Judgment', 'Regenerative Speed'],
    challenge:
      'Rapid AI adoption accelerated output volume across product, sales, and marketing, yet senior leaders found themselves quietly rewriting AI-assisted proposals and specs. High activity masked a subtle delegation gap: teams lacked written judgment standards for what good looked like.',
    interventions: [
      'Co-authored written AI Judgment Guardrails defining verification standards, risk thresholds, and human-accountability gates per function',
      'Replaced verbal direction with a one-page Decision & Quality Covenant across Product, Revenue, and Engineering leads',
      'Compressed cross-functional release reviews from 4 weeks of multi-thread debate into 72-hour single-owner decision SLAs',
    ],
    quantifiedImpact: {
      primaryMetric: '28d → 4d',
      primaryContext: 'Cross-functional product & commercial approval velocity',
      secondaryMetric: '-74% Rework',
      secondaryContext: 'Drop in executive rewrites on senior leadership briefs',
    },
    beforeAfterLedger: [
      {
        dimension: 'AI-Assisted Output Quality Gate',
        before: 'Informal review; founders quietly rewrote key memos and specs',
        day90: 'Codified AI Judgment Guardrails owned at the VP level',
      },
      {
        dimension: 'Feature & GTM Release Cycle',
        before: '28 days of iterative feedback loops across 4 departments',
        day90: '4-day SLA with single-threaded accountable decision owner',
      },
      {
        dimension: 'Leadership Bandwidth',
        before: '16 hrs/wk absorbed by quality-control backstopping',
        day90: 'Reallocated to enterprise partnerships & roadmap conviction',
      },
    ],
    executiveQuote: {
      quote:
        'AI made our team faster at producing drafts, but slower at reaching conviction. Installing explicit judgment standards gave our leaders the clarity to ship high-stakes work cleanly on the first pass.',
      role: 'Chief Executive Officer',
      organizationProfile: 'Enterprise Cloud & AI Platform · India & US (Identity Protected)',
    },
  },
  {
    id: 'autonomous-logistics-regenerative-speed',
    dossierCode: 'TULC-CS-03',
    organizationType: 'High-Growth Industrial Tech',
    sector: 'Autonomous Supply Chain & Robotics Systems',
    geography: 'Multi-Market Pre-IPO · Asia & Europe',
    scale: 'Pre-IPO Enterprise · 650+ Team · 12 Senior Leaders',
    anonymizationNote: 'Client identity & executive names withheld under mutual NDA',
    trackId: 'embedding',
    modelApplied: 'Track 02 · Operating Architecture Embedding',
    duration: '90-Day Mandate',
    domainsActivated: ['03 · Decision Speed', '01 · Executive Focus'],
    leadershipRealities: ['Regenerative Speed', 'Quiet Burnout'],
    challenge:
      'Preparing for institutional listing introduced intense governance cadence on top of intuitive founder-led standups. The top 12 executives were spending over 24 hours a week in overlapping syncs, draining momentum right when execution speed mattered most.',
    interventions: [
      'Transitioned the C-suite from reactive daily standups to calm, high-output 14-Day Autonomous Execution Loops',
      'Retired 70% of recurring status meetings by moving routine updates into concise asynchronous decision memos',
      'Installed clear cross-functional decision matrices connecting hardware engineering milestones with board governance readiness',
    ],
    quantifiedImpact: {
      primaryMetric: '100% Retained',
      primaryContext: 'Senior C-suite retention across 24-month pre-IPO transition',
      secondaryMetric: '+38% Speed',
      secondaryContext: 'Product & operational milestone delivery velocity',
    },
    beforeAfterLedger: [
      {
        dimension: 'Weekly Executive Sync Overhead',
        before: '24+ hrs/wk in overlapping alignment & status meetings',
        day90: '6.5 hrs/wk via structured async memos & 14-day loops',
      },
      {
        dimension: 'Milestone Delivery Cadence',
        before: 'Frequent carry-overs from fragmented decision ownership',
        day90: '+38% faster milestone completion with calm operating tempo',
      },
      {
        dimension: 'Leadership Retention & Morale',
        before: 'Rising executive fatigue across all 12 department heads',
        day90: '100% C-suite retention through institutional listing readiness',
      },
    ],
    executiveQuote: {
      quote:
        'Before this architecture, the entire enterprise felt routed through my inbox. The 14-day autonomous loop lifted the weight off our leadership bench and gave us sustainable speed through our most demanding year.',
      role: 'Founder & Chief Executive Officer',
      organizationProfile: 'Autonomous Logistics & Robotics Enterprise (Identity Protected)',
    },
  },
  {
    id: 'multi-market-financial-board-alignment',
    dossierCode: 'TULC-CS-04',
    organizationType: 'Multi-Market Financial Group',
    sector: 'Digital Banking & Institutional Fintech',
    geography: 'Dubai, London & Mumbai',
    scale: 'Multi-Market Conglomerate · 1,400+ Team',
    anonymizationNote: 'Client identity & board member names withheld under mutual NDA',
    trackId: 'retainer',
    modelApplied: 'Track 03 · Fractional COO & Strategic Retainer',
    duration: 'Quarterly Retainer Mandate',
    domainsActivated: ['04 · Peer Accountability', '03 · Decision Speed'],
    leadershipRealities: ['Fragile Trust', 'Influence Without Rank'],
    challenge:
      'A nine-month committee deadlock over cloud modernization priorities had quietly strained trust between sponsor factions and operating executives. Senior leaders hesitated to act horizontally without formal board rank, stalling critical transformation initiatives.',
    interventions: [
      'Drafted a written Decision Rights Charter clarifying unilateral CEO operating authority alongside transparent board guardrails',
      'Installed weekly horizontal C-suite Peer Scorecards so division heads resolved inter-departmental trade-offs without upward escalation',
      'Replaced bi-weekly consensus committees with an asynchronous capital allocation gateway and clear risk-tier thresholds',
    ],
    quantifiedImpact: {
      primaryMetric: '84d → 11d',
      primaryContext: 'Capital & strategic initiative decision cycle compression',
      secondaryMetric: '100% Aligned',
      secondaryContext: 'Approved transformation budget deployed cleanly on schedule',
    },
    beforeAfterLedger: [
      {
        dimension: 'Capital Allocation Decision Cycle',
        before: '84 days across multi-committee review loops',
        day90: '11 days through written mandate thresholds & async gateway',
      },
      {
        dimension: 'Cross-Division Peer Alignment',
        before: 'Cautious handoffs & frequent upward mediation to the Board',
        day90: 'Weekly peer scorecards & horizontal handoff covenants',
      },
      {
        dimension: 'Board-Management Trust',
        before: 'Fragile trust and guarded committee presentations',
        day90: 'Transparent metrics, unified charter & restored board conviction',
      },
    ],
    executiveQuote: {
      quote:
        'We did not receive generic executive coaching; we re-architected our governance charter and restored mutual conviction between the board and management. That clarity unlocked an entire year of stalled execution.',
      role: 'Lead Independent Director',
      organizationProfile: 'Multi-Market Financial Services Group (Identity Protected)',
    },
  },
  {
    id: 'industrial-energy-stalled-pipelines',
    dossierCode: 'TULC-CS-05',
    organizationType: 'Multi-Generational Industrial Group',
    sector: 'Critical Energy, Infrastructure & Telecom Assets',
    geography: 'India & European Corridors',
    scale: '4 Operating Business Units · 1,100+ Team',
    anonymizationNote: 'Client identity & promoter family names withheld under mutual NDA',
    trackId: 'diagnostic',
    modelApplied: 'Track 01 · Executive Operations Diagnostic → 90-Day Blueprint',
    duration: '14-Day Executive Audit + Rollout',
    domainsActivated: ['05 · Business Independence', '03 · Decision Speed'],
    leadershipRealities: ['Stalled Pipelines', 'Influence Without Rank'],
    challenge:
      'Multi-layered committee clearances across four operating units were creating 14-month delays on major commissioning pipelines. Whenever the Managing Director traveled internationally, commercial approvals and vendor commitments paused in place.',
    interventions: [
      'Executed a 14-day Executive Operations Diagnostic isolating the single governance layer responsible for most systemic lag',
      'Designed 3 Written Governance Pillars giving unit CEOs clear autonomy inside ring-fenced compliance parameters',
      'Established a 72-hour Executive Escalation Protocol resolving cross-unit regulatory and commercial bottlenecks cleanly',
    ],
    quantifiedImpact: {
      primaryMetric: '14m → 21d',
      primaryContext: 'Project clearance & capital commitment velocity',
      secondaryMetric: '100% On-Time',
      secondaryContext: 'Phase-1 infrastructure commissioning delivered to schedule',
    },
    beforeAfterLedger: [
      {
        dimension: 'Project & Regulatory Clearance',
        before: '14 months across sequential inter-unit committees',
        day90: '21 days under codified 3-pillar mandate governance',
      },
      {
        dimension: 'Commercial Pipeline Continuity',
        before: 'Major vendor & deal approvals paused during MD travel',
        day90: 'Continuous execution across all 4 business units year-round',
      },
      {
        dimension: 'Root-Cause Clarity',
        before: 'Assumed to be regional hiring capacity constraints',
        day90: 'Forensic proof traced 70% of drag to one uncodified committee',
      },
    ],
    executiveQuote: {
      quote:
        'Within two weeks, the forensic diagnostic pinpointed exactly where decision velocity was diffusing across legacy protocol. By removing that structural friction, we reclaimed over a year of operational runway.',
      role: 'Executive Chairman',
      organizationProfile: 'Multi-Generational Energy & Infrastructure Group (Identity Protected)',
    },
  },
  {
    id: 'healthcare-network-peer-accountability',
    dossierCode: 'TULC-CS-06',
    organizationType: 'Multi-Region Healthcare Network',
    sector: 'Specialty Diagnostics & Clinical Operations',
    geography: 'Pan-India · 14 Operating Hubs',
    scale: 'PE-Backed Growth Enterprise · 850+ Team',
    anonymizationNote: 'Client identity & clinical leadership names withheld under mutual NDA',
    trackId: 'retainer',
    modelApplied: 'Track 03 · Fractional COO & Strategic Retainer',
    duration: '2-Quarter Fractional COO Mandate',
    domainsActivated: ['04 · Peer Accountability', '05 · Business Independence'],
    leadershipRealities: ['Fragile Trust', 'Stalled Pipelines'],
    challenge:
      'Rapid multi-city expansion stretched clinical and commercial directors across 14 hubs. Without shared regional ownership charters, cross-hub friction escalated weekly to the promoter-CEO, leaving senior leaders hesitant to make local operational calls.',
    interventions: [
      'Codified Regional GM Ownership Charters clarifying clinical quality, hiring, and commercial authority per hub',
      'Instituted bi-weekly C-suite peer operating reviews focused on forward-looking KPIs rather than retrospective status updates',
      'Built a 3-tier leadership succession bench and audited readiness during a 4-week international investor roadshow',
    ],
    quantifiedImpact: {
      primaryMetric: '0 Escalations',
      primaryContext: 'Founder operational escalations during 4-week roadshow',
      secondaryMetric: '94% SLA',
      secondaryContext: 'Regional hub delivery & turnaround adherence across 14 sites',
    },
    beforeAfterLedger: [
      {
        dimension: 'Regional Decision Autonomy',
        before: 'Hub heads escalated local staffing & vendor calls to HQ',
        day90: '94% of operational decisions resolved locally within charter',
      },
      {
        dimension: 'Founder Roadshow Continuity',
        before: 'Investor & expansion trips routinely delayed operating cadence',
        day90: '4-week international roadshow completed with zero escalations',
      },
      {
        dimension: 'Succession & Bench Readiness',
        before: 'Key-person reliance on 2 founding directors across 14 hubs',
        day90: '3-tier documented leadership bench ready for next expansion wave',
      },
    ],
    executiveQuote: {
      quote:
        'Having an unbiased Fractional COO cadence gave our regional leaders both the psychological safety and the crisp guardrails to truly own their hubs. Our board saw the difference immediately.',
      role: 'Promoter & Chief Executive Officer',
      organizationProfile: 'Pan-India Specialty Healthcare Network (Identity Protected)',
    },
  },
];
