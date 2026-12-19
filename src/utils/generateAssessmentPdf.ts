import { jsPDF } from 'jspdf';
import { formatExactAmount } from './pricing';

const EXECUTIVE_HOURLY_RATE_INR = 5429.15;
const ANNUAL_WORKING_WEEKS = 48;

function formatExactInrNumber(amount: number): string {
  return formatExactAmount(amount, 'INR').replace(/₹\s*/g, '').trim();
}

export interface DomainResultEntry {
  domainNumber: string;
  domainName: string;
  selectedLabel: string;
  score: number;
  maxScore: number;
  lostHours: number;
  timeCost: number;
  dragCost: number;
  delayCost: number;
}

export interface DownloadAssessmentPdfInput {
  executiveName?: string;
  companyName?: string;
  executiveEmail?: string;
  totalScore: number;
  totalLostHours: number;
  totalTimeCost: number;
  totalDragCost: number;
  totalDelayCost: number;
  hourlyOpportunityRate: number;
  annualWorkingWeeks: number;
  statusLabel: string;
  verdictHeadline: string;
  verdictSummary: string;
  domainResults: DomainResultEntry[];
  weakestDomains: string[];
  recommendedTrackName: string;
  recommendedTrackSummary: string;
}

export interface PdfDomainBreakdown {
  domain: string;
  score: number;
  maxScore: number;
  lostHours: number;
  annualCost: number;
  selectedLabel: string;
}

export interface PdfAssessmentData {
  executiveName?: string;
  companyName?: string;
  executiveEmail?: string;
  totalScore: number;
  statusTitle: string;
  verdictHeadline: string;
  totalLostHours: number;
  totalTimeCost?: number;
  totalDragCost?: number;
  totalDelayCost: number;
  weakestDomains: PdfDomainBreakdown[];
  allDomains: PdfDomainBreakdown[];
  generatedAt?: string;
}

type RgbColor = [number, number, number];

const NAVY: RgbColor = [15, 28, 46]; // #0f1c2e
const NAVY_MID: RgbColor = [24, 44, 71]; // #182c47
const GOLD: RgbColor = [157, 123, 56]; // #9d7b38
const GOLD_LIGHT: RgbColor = [212, 175, 55]; // #d4af37
const EMERALD: RgbColor = [14, 90, 70]; // #0e5a46
const EMERALD_SOFT: RgbColor = [237, 247, 242];
const BURGUNDY: RgbColor = [139, 30, 45]; // #8b1e2d
const BURGUNDY_SOFT: RgbColor = [254, 244, 245];
const AMBER_SOFT: RgbColor = [253, 247, 232];
const IVORY: RgbColor = [250, 248, 244]; // #faf8f4
const STONE: RgbColor = [243, 239, 231]; // #f3efe7
const BORDER: RgbColor = [216, 207, 192]; // #d8cfc0
const INK: RgbColor = [23, 25, 31]; // #17191f
const MUTED: RgbColor = [90, 97, 110]; // #5a616e
const WHITE: RgbColor = [255, 255, 255];

/**
 * Sanitizes strings for jsPDF standard Type1 fonts (Helvetica/Times WinAnsi)
 * so no garbled Unicode glyphs ever appear in any PDF reader.
 */
function sanitizePdfText(raw: string): string {
  return String(raw || '')
    .replace(/₹\s*/g, 'INR ')
    .replace(/[—–]/g, ' - ')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/…/g, '...')
    .replace(/·/g, ' | ')
    .replace(/•/g, '-')
    .replace(/×/g, 'x')
    .replace(/→/g, '->')
    .replace(/\u2713|\u2714/g, '[OK]')
    .replace(/\u00A0/g, ' ')
    .replace(/[^\x20-\x7E\n]/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function fmtInr(amount: number): string {
  return `INR ${formatExactInrNumber(amount)}`;
}

interface DomainForensicProfile {
  canonicalName: string;
  subLens: string;
  whatWeSee: string;
  costIfUnchanged: string;
  howWeSolve: string;
}

function getDomainProfile(domain: PdfDomainBreakdown): DomainForensicProfile {
  const key = domain.domain.toLowerCase();
  const isStrong = domain.score >= 16;

  if (key.includes('focus')) {
    return {
      canonicalName: 'Executive Focus',
      subLens: 'Quiet Burnout & Attention Protection',
      whatWeSee: isStrong
        ? 'Your weekly schedule already protects meaningful strategic blocks. The priority now is guarding that clarity as headcount and market demands expand.'
        : 'Too many operational interruptions are crossing your desk each week. This constant context-switching creates quiet burnout and leaves your highest-leverage strategy work compressed into late evenings.',
      costIfUnchanged:
        'Over the next 90 days, fragmented attention compounds cognitive fatigue (UC Irvine research shows 23+ minutes lost per interruption) and delays high-value capital, customer, and growth decisions.',
      howWeSolve:
        'We trace every recurring interruption for 14 days, establish protected executive focus windows, and re-route routine triage to clear functional owners so you reclaim 15-20+ hours weekly.',
    };
  }

  if (key.includes('delegation')) {
    return {
      canonicalName: 'Delegation Fidelity',
      subLens: 'AI Judgment & Written Authority',
      whatWeSee: isStrong
        ? 'Your managers operate with healthy clarity on quality standards and authority limits. The next step is codifying AI-era review rules so speed never erodes judgment.'
        : 'Capable managers are still checking back with you or returning work that requires your edits. In an AI-accelerated workplace, faster drafts without written judgment criteria quietly double your review burden.',
      costIfUnchanged:
        'Your team stays hesitant to act independently, rework keeps boomeranging upward, and senior leaders gradually lose initiative because authority feels informal rather than explicit.',
      howWeSolve:
        'We install written Boundary Covenants (INR 425000 to INR 4225000+ authority bands) paired with explicit AI Judgment Guardrails defining what tools draft, what managers approve, and what truly warrants CEO review.',
    };
  }

  if (key.includes('decision') || key.includes('speed')) {
    return {
      canonicalName: 'Decision Speed',
      subLens: '72-Hour Decision SLAs & Sustainable Cadence',
      whatWeSee: isStrong
        ? 'Decisions move quickly across your leadership layer without excessive meetings. Protecting single-threaded ownership will keep velocity sustainable as complexity grows.'
        : 'Important operating calls are waiting in circular syncs or multi-layer sign-off queues. Teams end up working longer hours just to feel busy, eroding regenerative speed and momentum.',
      costIfUnchanged:
        'Commercial opportunities cool down while approvals wait, calendars fill with recurring status meetings, and your best operators experience exhaustion without seeing proportionate progress.',
      howWeSolve:
        'We retire up to 70% of status meetings, install asynchronous 14-Day Autonomous Execution Loops, and enforce 72-Hour Decision SLAs so speed becomes calm, repeatable, and regenerative.',
    };
  }

  if (key.includes('alignment') || key.includes('accountability') || key.includes('peer')) {
    return {
      canonicalName: 'Peer Accountability',
      subLens: 'Influence Without Rank & Fragile Trust',
      whatWeSee: isStrong
        ? 'Your leadership bench resolves cross-functional trade-offs constructively at the peer level. Ongoing scorecards will keep that trust durable through scale.'
        : 'Cross-functional friction or missed handoffs are routing upward to your desk for mediation. When expectations are unspoken, fragile trust makes leaders rely on your rank rather than peer influence.',
      costIfUnchanged:
        'Every quarter without horizontal peer standards increases quiet politics, slows cross-department launches, and forces you to act as the full-time tie-breaker between capable leaders.',
      howWeSolve:
        'We establish transparent weekly C-suite peer scorecards, explicit cross-functional handoff agreements, and Influence Without Rank protocols that strengthen psychological safety and peer ownership.',
    };
  }

  return {
    canonicalName: 'Business Independence',
    subLens: 'Stalled Pipelines & Operational Continuity',
    whatWeSee: isStrong
      ? 'Your operating rhythm holds steady even when you step back from daily threads. Periodic continuity audits will protect this advantage for future board or investor milestones.'
      : 'Critical revenue pipelines, hiring bar decisions, or client escalations still lean heavily on your personal presence. Even a brief two-week step away feels risky rather than restful.',
    costIfUnchanged:
      'Stalled pipelines during executive travel limit enterprise growth capacity, keep personal pressure chronically high, and invite institutional key-person discounts from boards or investors.',
    howWeSolve:
      'We decouple commercial pipelines, hiring calibration, and client delivery from founder presence, then prove continuity through a supervised live 30-day absence validation test before Day-90 handover.',
  };
}

export function generateAssessmentPdf(data: PdfAssessmentData): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 595.28
  const pageHeight = doc.internal.pageSize.getHeight(); // 841.89
  const margin = 46;
  const contentWidth = pageWidth - margin * 2;
  const bottomLimit = pageHeight - 54;

  const auditDate =
    data.generatedAt ||
    new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

  const reportRef = `TULC-${Math.abs(
    Math.round(data.totalScore * 137 + data.totalLostHours * 79)
  )
    .toString(36)
    .toUpperCase()
    .slice(0, 6)
    .padStart(5, 'A')}`;

  const exactDailyCost = Math.round((data.totalDelayCost / (ANNUAL_WORKING_WEEKS * 5)) * 100) / 100;
  const exactMonthlyCost = Math.round((data.totalDelayCost / 12) * 100) / 100;
  const exactQuarterlyCost = Math.round((data.totalDelayCost / 4) * 100) / 100;
  const exactTwoYearCost = Math.round(data.totalDelayCost * 2 * 100) / 100;
  const annualLostHours = Math.round(data.totalLostHours * ANNUAL_WORKING_WEEKS);

  const diagPaybackDays =
    exactDailyCost > 0 ? Math.max(1, Math.ceil(38450 / exactDailyCost)) : 5;
  const embedPaybackDays =
    exactDailyCost > 0 ? Math.max(1, Math.ceil(284650 / exactDailyCost)) : 30;

  const sortedDomains = [...data.allDomains].sort((a, b) => a.score - b.score);
  const topPriorityDomains = sortedDomains.slice(0, 2);
  const topPriorityNames = topPriorityDomains
    .map((d) => getDomainProfile(d).canonicalName)
    .join(' and ');

  const statusColor: RgbColor =
    data.totalScore < 50 ? BURGUNDY : data.totalScore < 75 ? GOLD : EMERALD;

  const statusBg: RgbColor =
    data.totalScore < 50 ? BURGUNDY_SOFT : data.totalScore < 75 ? AMBER_SOFT : EMERALD_SOFT;

  let y = 0;

  const drawRunningHeader = () => {
    doc.setFillColor(...NAVY);
    doc.rect(0, 0, pageWidth, 34, 'F');
    doc.setFillColor(...GOLD_LIGHT);
    doc.rect(0, 34, pageWidth, 2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...GOLD_LIGHT);
    doc.text('THE UNBOUNDED LEADERSHIP CO.', margin, 21);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(215, 222, 232);
    doc.text(
      sanitizePdfText(`EXECUTIVE ARCHITECTURE BRIEF  |  REF ${reportRef}  |  ${auditDate}`),
      pageWidth - margin,
      21,
      { align: 'right' }
    );
  };

  const addNewPage = () => {
    doc.addPage();
    drawRunningHeader();
    y = 54;
  };

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > bottomLimit) {
      addNewPage();
    }
  };

  const drawSectionHeader = (num: string, title: string, subtitle?: string) => {
    ensureSpace(subtitle ? 58 : 44);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...GOLD);
    doc.text(sanitizePdfText(`SECTION ${num}`), margin, y);
    y += 14;

    doc.setFont('times', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(...NAVY);
    doc.text(sanitizePdfText(title), margin, y);
    y += 6;

    doc.setDrawColor(...GOLD_LIGHT);
    doc.setLineWidth(1.2);
    doc.line(margin, y, margin + 62, y);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.5);
    doc.line(margin + 66, y, pageWidth - margin, y);
    y += 12;

    if (subtitle) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.2);
      doc.setTextColor(...MUTED);
      const subLines = doc.splitTextToSize(sanitizePdfText(subtitle), contentWidth);
      doc.text(subLines, margin, y);
      y += subLines.length * 12.5 + 8;
    } else {
      y += 4;
    }
  };

  // =========================================================================
  // PAGE 1: CLEAN EXECUTIVE COVER, TELEMETRY & "WE SEE YOU" MIRROR
  // =========================================================================
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageWidth, 128, 'F');
  doc.setFillColor(...GOLD_LIGHT);
  doc.rect(0, 128, pageWidth, 3, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...GOLD_LIGHT);
  doc.text('THE UNBOUNDED LEADERSHIP CO.  |  CONFIDENTIAL EXECUTIVE BRIEF', margin, 32);

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...WHITE);
  doc.text('Executive Autonomy & 90-Day Architecture Report', margin, 60);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(216, 224, 236);
  doc.text(
    '5-Domain Operating Audit  |  Today\'s 6 Leadership Realities  |  Cost of Inaction & Installation Blueprint',
    margin,
    80
  );

  // Prepared-for metadata strip inside header
  const preparedName = data.executiveName?.trim()
    ? sanitizePdfText(data.executiveName.trim())
    : 'Founder / Senior Executive';
  const preparedOrg = data.companyName?.trim()
    ? `  |  ${sanitizePdfText(data.companyName.trim())}`
    : '';
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(235, 208, 113);
  doc.text(
    sanitizePdfText(`PREPARED FOR: ${preparedName}${preparedOrg}`),
    margin,
    108
  );
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(195, 205, 220);
  doc.text(
    sanitizePdfText(`REF: ${reportRef}  |  DATE: ${auditDate}`),
    pageWidth - margin,
    108,
    { align: 'right' }
  );

  y = 148;

  // 3-KPI PRECISION EXECUTIVE STRIP
  const kpiGap = 10;
  const kpiW = (contentWidth - kpiGap * 2) / 3;
  const kpiH = 74;

  const kpis = [
    {
      label: 'AUTONOMY SCORE',
      value: `${data.totalScore} / 100`,
      sub: sanitizePdfText(data.statusTitle),
      accent: statusColor,
      bg: statusBg,
    },
    {
      label: 'WEEKLY BANDWIDTH TRAPPED',
      value: `${data.totalLostHours.toFixed(1)} hrs/wk`,
      sub: `${annualLostHours} executive hrs / yr`,
      accent: NAVY,
      bg: IVORY,
    },
    {
      label: 'ANNUAL EXECUTION DRAG',
      value: fmtInr(data.totalDelayCost),
      sub: `${fmtInr(exactMonthlyCost)} / month`,
      accent: BURGUNDY,
      bg: BURGUNDY_SOFT,
    },
  ];

  kpis.forEach((k, idx) => {
    const x = margin + idx * (kpiW + kpiGap);
    doc.setFillColor(...k.bg);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.75);
    doc.roundedRect(x, y, kpiW, kpiH, 4, 4, 'FD');

    doc.setFillColor(...k.accent);
    doc.rect(x, y, kpiW, 3.5, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...MUTED);
    doc.text(k.label, x + 10, y + 19);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(idx === 2 ? 13.5 : 17);
    doc.setTextColor(...k.accent);
    doc.text(sanitizePdfText(k.value), x + 10, y + 42);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    doc.text(sanitizePdfText(k.sub), x + 10, y + 59);
  });

  y += kpiH + 10;

  // Transparent Formula Caption
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.8);
  doc.setTextColor(...MUTED);
  doc.text(
    sanitizePdfText(
      `Audit Formula: ${data.totalLostHours.toFixed(1)} hrs/wk x ${ANNUAL_WORKING_WEEKS} operating weeks x ${fmtInr(
        EXECUTIVE_HOURLY_RATE_INR
      )}/hr conservative executive opportunity benchmark.`
    ),
    margin,
    y
  );
  y += 18;

  // EMPATHIC MIRROR BOX ("The Art of Persuasion" Core Principle: It's About Their Problem)
  const mirrorTitle = 'WE SEE WHAT YOU ARE CARRYING - AND WHY THIS HAPPENS';
  const mirrorLead =
    data.totalScore >= 80
      ? `Your score of ${data.totalScore}/100 reflects rare operational discipline. Yet even strong enterprises quietly lose ${data.totalLostHours.toFixed(
          1
        )} strategic hours every week when informal habits creep back into ${topPriorityNames}.`
      : `Your score of ${data.totalScore}/100 tells a story we see in high-performing, fast-growing companies every week. You built a real enterprise through personal standards and speed - yet right now, ${data.totalLostHours.toFixed(
          1
        )} hours every week are being pulled back into ${topPriorityNames}.`;

  const mirrorBody =
    'This is never a sign that you lack leadership skill or hired the wrong people. It happens because your company grew faster than its written decision agreements. Capable executives hesitate when authority feels unspoken, AI tools speed up output without clear judgment rules, and trust feels fragile when expectations live in memory instead of architecture. Our work exists for one purpose: to see your exact bottleneck clearly, lift this daily weight off your shoulders without losing your standards, and hand you back a self-running enterprise in 90 days.';

  const leadLines = doc.splitTextToSize(sanitizePdfText(mirrorLead), contentWidth - 28);
  const bodyLines = doc.splitTextToSize(sanitizePdfText(mirrorBody), contentWidth - 28);
  const mirrorH = 32 + leadLines.length * 13 + 6 + bodyLines.length * 12 + 14;

  doc.setFillColor(...IVORY);
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.9);
  doc.roundedRect(margin, y, contentWidth, mirrorH, 4, 4, 'FD');
  doc.setFillColor(...GOLD);
  doc.rect(margin, y, 4, mirrorH, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...GOLD);
  doc.text(mirrorTitle, margin + 15, y + 18);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.6);
  doc.setTextColor(...NAVY);
  doc.text(leadLines, margin + 15, y + 34);

  const bodyStartY = y + 34 + leadLines.length * 13 + 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...INK);
  doc.text(bodyLines, margin + 15, bodyStartY);

  y += mirrorH + 18;

  // VISUAL 5-DOMAIN + 6 SUB-LENS SCORE SNAPSHOT (Right on Page 1!)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...NAVY);
  doc.text('5-DOMAIN OPERATING TELEMETRY  |  MAPPED TO TODAY\'S 6 LEADERSHIP REALITIES', margin, y);
  y += 10;

  doc.setFillColor(...WHITE);
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.6);
  const matrixH = data.allDomains.length * 40 + 20;
  doc.roundedRect(margin, y, contentWidth, matrixH, 4, 4, 'FD');

  let rowY = y + 18;
  data.allDomains.forEach((d, index) => {
    const prof = getDomainProfile(d);
    const pct = Math.max(0, Math.min(1, d.score / d.maxScore));
    const barColor: RgbColor = d.score < 10 ? BURGUNDY : d.score < 16 ? GOLD : EMERALD;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...NAVY);
    doc.text(sanitizePdfText(`0${index + 1}. ${prof.canonicalName}`), margin + 12, rowY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...MUTED);
    doc.text(sanitizePdfText(`Sub-Lens: ${prof.subLens}`), margin + 12, rowY + 12);

    // Visual Progress Bar
    const barX = margin + 235;
    const barW = 148;
    const barH = 8;
    doc.setFillColor(232, 227, 217);
    doc.roundedRect(barX, rowY - 5, barW, barH, 3, 3, 'F');
    doc.setFillColor(...barColor);
    doc.roundedRect(barX, rowY - 5, Math.max(6, barW * pct), barH, 3, 3, 'F');

    // Score & Annual Drag Right Aligned
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...barColor);
    doc.text(`${d.score}/${d.maxScore}`, barX + barW + 14, rowY + 2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...INK);
    doc.text(
      sanitizePdfText(`${d.lostHours.toFixed(1)}h/wk  |  ${fmtInr(d.annualCost)}/yr`),
      pageWidth - margin - 12,
      rowY + 2,
      { align: 'right' }
    );

    if (index < data.allDomains.length - 1) {
      doc.setDrawColor(236, 232, 224);
      doc.setLineWidth(0.5);
      doc.line(margin + 12, rowY + 21, pageWidth - margin - 12, rowY + 21);
    }
    rowY += 40;
  });

  // =========================================================================
  // PAGE 2: SECTION 01 - WHAT WAITING COSTS YOU STARTING TODAY
  // =========================================================================
  addNewPage();

  drawSectionHeader(
    '01',
    'What Waiting Costs You Starting Today',
    'Unresolved operating friction rarely stays flat. Every week that passes quietly compounds measurable executive time loss, slower pipelines, and invisible team fatigue.'
  );

  // 4-Horizon Cost of Inaction Table
  const horizons = [
    {
      label: 'EVERY WORKING DAY',
      amount: fmtInr(exactDailyCost),
      note: 'Absorbed daily in routine triage',
      accent: NAVY_MID,
    },
    {
      label: '30 DAYS OF DELAY',
      amount: fmtInr(exactMonthlyCost),
      note: `${Math.round(data.totalLostHours * 4)} founder hours lost`,
      accent: GOLD,
    },
    {
      label: '90 DAYS (1 QUARTER)',
      amount: fmtInr(exactQuarterlyCost),
      note: 'Same window as full evolution',
      accent: BURGUNDY,
    },
    {
      label: '24 MONTHS UNRESOLVED',
      amount: fmtInr(exactTwoYearCost),
      note: 'Before compounding growth drag',
      accent: BURGUNDY,
    },
  ];

  const colGap = 8;
  const colW = (contentWidth - colGap * 3) / 4;
  const colH = 66;

  horizons.forEach((h, i) => {
    const x = margin + i * (colW + colGap);
    doc.setFillColor(i >= 2 ? 254 : 250, i >= 2 ? 245 : 248, i >= 2 ? 245 : 244);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.7);
    doc.roundedRect(x, y, colW, colH, 3, 3, 'FD');

    doc.setFillColor(...h.accent);
    doc.rect(x, y, colW, 3, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...MUTED);
    doc.text(h.label, x + 8, y + 17);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...h.accent);
    doc.text(sanitizePdfText(h.amount), x + 8, y + 37);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.3);
    doc.setTextColor(...INK);
    doc.text(sanitizePdfText(h.note), x + 8, y + 53);
  });

  y += colH + 14;

  // Payback Contrast Banner (Loss Aversion vs. Precision Investment)
  const paybackText =
    `At your measured run rate of ${fmtInr(
      exactDailyCost
    )} per working day, leaving this architecture unaddressed for a single quarter (${fmtInr(
      exactQuarterlyCost
    )}) costs more than solving the root bottleneck permanently. A 14-day Solo Executive Operations Diagnostic (${fmtInr(
      38450
    )}) reaches full economic payback in approximately ${diagPaybackDays} working day${
      diagPaybackDays === 1 ? '' : 's'
    }, and the complete 90-Day Operating Architecture Embedding (${fmtInr(
      284650
    )}) reaches payback in roughly ${embedPaybackDays} working days - while transferring 100% client-owned IP permanently.`;

  const paybackLines = doc.splitTextToSize(sanitizePdfText(paybackText), contentWidth - 26);
  const paybackH = 26 + paybackLines.length * 12.2 + 10;

  doc.setFillColor(...NAVY);
  doc.roundedRect(margin, y, contentWidth, paybackH, 4, 4, 'F');
  doc.setFillColor(...GOLD_LIGHT);
  doc.rect(margin, y, 4, paybackH, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...GOLD_LIGHT);
  doc.text('ECONOMIC PAYBACK REALITY  |  COST OF WAITING VS. COST OF SOLVING', margin + 14, y + 17);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.7);
  doc.setTextColor(238, 242, 248);
  doc.text(paybackLines, margin + 14, y + 32);

  y += paybackH + 18;

  // 6 Silent Compounding Costs (Mapped to Today's 6 Leadership Realities + Research Citations)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...NAVY);
  doc.text('Six Silent Costs Compounding Beneath the Balance Sheet (Research-Backed)', margin, y);
  y += 14;

  const silentCosts = [
    {
      title: '1. Quiet Burnout & Cognitive Debt',
      lens: 'Executive Focus',
      body: 'Harvard Business Review (Porter & Nohria, 27-CEO longitudinal study) found executives lose most of their week to reactive coordination. UC Irvine research (Gloria Mark) confirms each interruption takes 23 minutes to recover deep focus - creating quiet burnout long before performance visibly slips.',
    },
    {
      title: '2. AI Judgment Gaps & Review Bottlenecks',
      lens: 'Delegation Fidelity',
      body: 'MIT Sloan Management Review and BCG (2024) show generative AI accelerates draft creation dramatically, yet without written human judgment criteria, teams escalate more outputs for founder sign-off - multiplying review queues instead of freeing leadership capacity.',
    },
    {
      title: '3. Regenerative Speed Collapse',
      lens: 'Decision Speed',
      body: 'McKinsey Global Survey data reports 61% of executive decision time is spent in low-effectiveness review loops. Teams mistake busy calendars for momentum, trading calm regenerative speed for chronic urgency.',
    },
    {
      title: '4. Fragile Trust & Influence Without Rank Drift',
      lens: 'Peer Accountability',
      body: 'Harvard Business School research (Amy Edmondson) demonstrates that psychological safety requires structural clarity. When peer ownership is vague, capable leaders protect their lanes and escalate horizontal disagreements upward.',
    },
    {
      title: '5. Stalled Pipelines & Institutional Valuation Drag',
      lens: 'Business Independence',
      body: 'Bain & Company (HBR) and Stanford GSB (Larcker & Tayan) confirm that enterprise resilience and institutional multiples hinge on leader-independent execution. When key deals or hires pause during founder travel, growth stalls silently.',
    },
    {
      title: '6. Quiet Disengagement of High-Agency Talent',
      lens: 'Retention & Bench Depth',
      body: 'Harvard Business Review (Leslie Perlow) and Gallup workplace studies show top performers rarely leave because expectations are high; they disengage when given heavy accountability without clear written authority to act.',
    },
  ];

  silentCosts.forEach((item) => {
    const textLines = doc.splitTextToSize(sanitizePdfText(item.body), contentWidth - 22);
    const boxH = 22 + textLines.length * 11.4 + 10;
    ensureSpace(boxH + 8);

    doc.setFillColor(...WHITE);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.55);
    doc.roundedRect(margin, y, contentWidth, boxH, 3, 3, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...NAVY);
    doc.text(sanitizePdfText(item.title), margin + 11, y + 15);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.3);
    doc.setTextColor(...GOLD);
    doc.text(sanitizePdfText(item.lens.toUpperCase()), pageWidth - margin - 11, y + 15, {
      align: 'right',
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...INK);
    doc.text(textLines, margin + 11, y + 29);

    y += boxH + 7;
  });

  // =========================================================================
  // SECTION 02: FORENSIC 5-DOMAIN + 6 SUB-LENS BREAKDOWN (PRIORITY ORDER)
  // =========================================================================
  addNewPage();

  drawSectionHeader(
    '02',
    'Precision 5-Domain & Leadership Sub-Lens Diagnostic',
    'Ordered from highest immediate leverage (lowest score) to strongest existing asset, so you know exactly where relief starts first without bloating your operating rhythm.'
  );

  sortedDomains.forEach((d, idx) => {
    const prof = getDomainProfile(d);
    const isUrgent = d.score < 10;
    const isModerate = d.score >= 10 && d.score < 16;
    const accent: RgbColor = isUrgent ? BURGUNDY : isModerate ? GOLD : EMERALD;
    const tierLabel = isUrgent
      ? 'PRIORITY 01 - IMMEDIATE LEVERAGE'
      : isModerate
      ? 'PRIORITY 02 - STRUCTURAL FRICTION'
      : 'STRONG ASSET - PROTECT & SCALE';

    const seeLines = doc.splitTextToSize(
      sanitizePdfText(`What We See Today: ${prof.whatWeSee}`),
      contentWidth - 24
    );
    const costLines = doc.splitTextToSize(
      sanitizePdfText(`90-Day Cost If Unchanged: ${prof.costIfUnchanged}`),
      contentWidth - 24
    );
    const solveLines = doc.splitTextToSize(
      sanitizePdfText(`How We Solve It With You: ${prof.howWeSolve}`),
      contentWidth - 24
    );

    const cardH =
      46 +
      seeLines.length * 11.4 +
      6 +
      costLines.length * 11.4 +
      6 +
      solveLines.length * 11.4 +
      14;

    ensureSpace(cardH + 10);

    doc.setFillColor(...IVORY);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.65);
    doc.roundedRect(margin, y, contentWidth, cardH, 4, 4, 'FD');
    doc.setFillColor(...accent);
    doc.rect(margin, y, 4, cardH, 'F');

    // Card Top Bar
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(...NAVY);
    doc.text(
      sanitizePdfText(`${idx + 1}. ${prof.canonicalName}  |  Sub-Lens: ${prof.subLens}`),
      margin + 13,
      y + 18
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...accent);
    doc.text(
      sanitizePdfText(
        `${d.score}/${d.maxScore}  |  ${d.lostHours.toFixed(1)} hrs/wk  |  ${fmtInr(
          d.annualCost
        )}/yr`
      ),
      pageWidth - margin - 12,
      y + 18,
      { align: 'right' }
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...accent);
    doc.text(tierLabel, margin + 13, y + 31);

    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.45);
    doc.line(margin + 13, y + 37, pageWidth - margin - 12, y + 37);

    let innerY = y + 50;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...INK);
    doc.text(seeLines, margin + 13, innerY);
    innerY += seeLines.length * 11.4 + 6;

    doc.setTextColor(105, 42, 48);
    doc.text(costLines, margin + 13, innerY);
    innerY += costLines.length * 11.4 + 6;

    doc.setTextColor(...EMERALD);
    doc.text(solveLines, margin + 13, innerY);

    y += cardH + 10;
  });

  // =========================================================================
  // SECTION 03: WHY NOW IS THE BEST TIME TO ONBOARD
  // =========================================================================
  addNewPage();

  drawSectionHeader(
    '03',
    'Why Now Is the Best Time to Onboard',
    'Most leaders consider waiting for a quieter quarter. In practice, operating complexity expands every month - making this quarter the lowest-cost, highest-leverage moment to install founder-independent architecture.'
  );

  const timingReasons = [
    {
      num: '01',
      title: 'Immediate Relief Begins Inside Weeks 1-2 (Not Day 90)',
      body: 'You do not wait three months to breathe again. Our Phase 0 Executive Audit identifies and offloads routine Tier-1 approval queues within your first 14 days, reclaiming 4-6 strategic hours weekly before deeper system work even peaks.',
    },
    {
      num: '02',
      title: 'AI-Era Speed Demands Written Human Judgment Now',
      body: 'Teams are adopting AI tools every week. Installing AI Judgment Guardrails and written decision bands today ensures technology amplifies executive quality rather than flooding your inbox with polished work that still requires your rewrite.',
    },
    {
      num: '03',
      title: 'Every Quarter of Delay Costs More Than the Build',
      body: `At your audited telemetry, postponing action by one quarter quietly absorbs ${fmtInr(
        exactQuarterlyCost
      )} in executive drag while entrenching informal escalations and quiet burnout across your leadership bench.`,
    },
    {
      num: '04',
      title: 'Zero-Guesswork Entry & Principal-Led Capacity',
      body: 'Every architecture build is led personally by Founder Suchita Sancheti (Computer Science Engineer & Industrial Psychologist) with zero junior analyst handoffs. Quarterly capacity is strictly capped, and Track 01 (14-Day Executive Operations Diagnostic) removes all guesswork before committing to 90 days.',
    },
    {
      num: '05',
      title: 'Fixed 90-Day Exit Engineered for Total Independence',
      body: 'Unlike open-ended retainers that thrive on dependency, our mandate ends cleanly on Day 90 after a live absence stress-test - leaving 100% of playbooks, authority charters, and scorecards permanently inside your enterprise.',
    },
  ];

  timingReasons.forEach((r) => {
    const rLines = doc.splitTextToSize(sanitizePdfText(r.body), contentWidth - 44);
    const rH = 22 + rLines.length * 11.5 + 10;
    ensureSpace(rH + 8);

    doc.setFillColor(...WHITE);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.6);
    doc.roundedRect(margin, y, contentWidth, rH, 3, 3, 'FD');

    doc.setFillColor(...NAVY);
    doc.roundedRect(margin + 10, y + 10, 22, 18, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...GOLD_LIGHT);
    doc.text(r.num, margin + 21, y + 22, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...NAVY);
    doc.text(sanitizePdfText(r.title), margin + 40, y + 19);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...INK);
    doc.text(rLines, margin + 40, y + 33);

    y += rH + 7;
  });

  y += 6;
  ensureSpace(190);

  // Objective Comparison of Your 4 Realistic Options (Classy, Zero Salaries)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...NAVY);
  doc.text('Honest Evaluation of Your Four Strategic Paths Forward', margin, y);
  y += 12;

  const paths = [
    {
      name: 'Option A: Continue Internally Without Structural Change',
      verdict: 'HIGHEST SILENT COST',
      color: BURGUNDY,
      bg: BURGUNDY_SOFT,
      desc: `Zero cash outlay today, yet preserves ${fmtInr(
        data.totalDelayCost
      )}/yr in measured operating drag, deepens quiet burnout, and keeps pipelines tied to personal bandwidth.`,
    },
    {
      name: 'Option B: Recruit a Senior Operating Executive First',
      verdict: 'LONG SEARCH & RAMP RISK',
      color: GOLD,
      bg: AMBER_SOFT,
      desc: 'Executive search, notice periods, and cultural ramp often consume 6-9 months. Without written decision rights and peer scorecards first, senior hires frequently inherit the same unwritten approval loops.',
    },
    {
      name: 'Option C: Mindset-Only Coaching or Strategy Slide Decks',
      verdict: 'INSIGHT WITHOUT ARCHITECTURE',
      color: MUTED,
      bg: STONE,
      desc: 'Valuable for personal reflection, yet rarely dismantles daily approval queues, installs AI judgment guardrails, or tests real operational continuity during founder absence.',
    },
    {
      name: 'Option D: 90-Day Operating Architecture Embedding (Recommended)',
      verdict: 'FASTEST PERMANENT ROI',
      color: EMERALD,
      bg: EMERALD_SOFT,
      desc: 'Re-architects decision rights, regenerative 14-day loops, and peer scorecards around your existing leaders in 90 days - proven live before clean Day-90 handover with 100% client-owned IP.',
    },
  ];

  paths.forEach((p) => {
    const pLines = doc.splitTextToSize(sanitizePdfText(p.desc), contentWidth - 24);
    const pH = 24 + pLines.length * 11.2 + 8;
    ensureSpace(pH + 6);

    doc.setFillColor(...p.bg);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.55);
    doc.roundedRect(margin, y, contentWidth, pH, 3, 3, 'FD');
    doc.setFillColor(...p.color);
    doc.rect(margin, y, 3.5, pH, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.7);
    doc.setTextColor(...NAVY);
    doc.text(sanitizePdfText(p.name), margin + 12, y + 15);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...p.color);
    doc.text(p.verdict, pageWidth - margin - 10, y + 15, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...INK);
    doc.text(pLines, margin + 12, y + 28);

    y += pH + 6;
  });

  // =========================================================================
  // SECTION 04: EXPANDED 90-DAY ARCHITECTURAL INSTALLATION ROADMAP (5 PHASES)
  // =========================================================================
  addNewPage();

  drawSectionHeader(
    '04',
    'Your Expanded 90-Day Architectural Installation Roadmap',
    'A week-by-week, five-phase blueprint tailored around your weakest operating domains and today\'s six leadership realities - engineered for immediate relief and permanent ownership.'
  );

  const roadmapPhases = [
    {
      phase: 'PHASE 0  |  WEEKS 1-2 (DAYS 1-14)',
      title: 'Executive Operating Audit & Immediate Calendar Relief',
      subLenses: 'Quiet Burnout  |  Baseline Autonomy Telemetry',
      milestones:
        'Week 1: Live 14-day audit of founder calendar, upward messages, and approval queues plus confidential 1-on-1 interviews with senior leaders. Week 2: Deliver Margin-Leak Map, objective Talent vs. Systems verdict, and execute emergency offload of top Tier-1 routine approvals.',
      deliverables:
        '5-Domain Executive Dossier, Priority 90-Day Evolution Sequence, Tier-1 Calendar Protection Protocol, Private Council Chamber Access.',
      targetShift:
        '4-6 hrs/wk reclaimed immediately; complete boardroom clarity on root structural causes with zero blame.',
      accent: NAVY,
    },
    {
      phase: 'PHASE 1  |  WEEKS 3-4 (DAYS 15-30)',
      title: 'Written Authority Matrix & AI Judgment Guardrails',
      subLenses: 'AI Judgment  |  Delegation Fidelity',
      milestones:
        'Week 3: Codify written INR 425000 to INR 4225000+ capital and operational decision thresholds for each senior role. Week 4: Install explicit Definition-of-Done standards and AI Judgment Guardrails separating AI-assisted drafting from accountable human sign-off.',
      deliverables:
        'Signed Boundary Covenants, Written Delegation Matrix, AI Judgment & Quality Standard Charter.',
      targetShift:
        '60%+ drop in routine permission requests and rework loops; managers decide cleanly within written limits.',
      accent: GOLD,
    },
    {
      phase: 'PHASE 2  |  WEEKS 5-7 (DAYS 31-50)',
      title: 'Regenerative Speed, Meeting Purge & 14-Day Autonomous Loops',
      subLenses: 'Regenerative Speed  |  Executive Focus',
      milestones:
        'Week 5: Retire up to 70% of recurring status meetings and overlapping review forums. Week 6: Launch asynchronous 14-Day Autonomous Execution Loops with single-threaded owners. Week 7: Activate 72-Hour Decision SLAs and exception-only executive reporting.',
      deliverables:
        '14-Day Async Sprint Architecture, 72-Hour Decision SLA Charter, Protected Founder Deep-Work Schedule.',
      targetShift:
        '12-15+ hrs/wk reclaimed; cross-functional decisions compress from 3-6 weeks to under 72 hours without team exhaustion.',
      accent: EMERALD,
    },
    {
      phase: 'PHASE 3  |  WEEKS 8-10 (DAYS 51-72)',
      title: 'Influence Without Rank, Strengthening Fragile Trust & Peer Scorecards',
      subLenses: 'Influence Without Rank  |  Fragile Trust  |  Peer Accountability',
      milestones:
        'Week 8: Deploy transparent weekly C-suite peer scorecards tracking outcomes rather than activity. Week 9: Install cross-functional handoff covenants and horizontal conflict-resolution rules so leaders exercise influence without escalating to CEO rank. Week 10: Calibrate peer reviews to replace fragile trust with predictable fairness.',
      deliverables:
        'Weekly Leadership Scorecard System, Cross-Functional Handoff Covenants, Horizontal Escalation & Trust Charter.',
      targetShift:
        'Substandard deliverables and peer trade-offs are resolved cleanly at the C-suite layer before reaching your desk.',
      accent: NAVY_MID,
    },
    {
      phase: 'PHASE 4  |  WEEKS 11-12 (DAYS 73-90)',
      title: 'Stalled Pipeline Independence, Absence Stress-Test & 100% IP Handover',
      subLenses: 'Stalled Pipelines  |  Business Independence',
      milestones:
        'Week 11: Decouple commercial pipelines, key client reviews, and senior hiring calibration from founder dependency. Week 12: Execute supervised Founder Absence Validation Protocol (14-to-30-day continuity verification), finalize playbook vault, and complete clean Day-90 advisory exit.',
      deliverables:
        'Business Continuity Playbook, Live Absence Stress-Test Audit Log, 100% Client-Owned IP Vault.',
      targetShift:
        '15-20+ hrs/wk permanently reclaimed; verified pipeline, hiring, and delivery continuity without daily founder presence.',
      accent: EMERALD,
    },
  ];

  roadmapPhases.forEach((p) => {
    const mLines = doc.splitTextToSize(sanitizePdfText(`Weekly Milestones: ${p.milestones}`), contentWidth - 24);
    const dLines = doc.splitTextToSize(sanitizePdfText(`Client-Owned Deliverables: ${p.deliverables}`), contentWidth - 24);
    const sLines = doc.splitTextToSize(sanitizePdfText(`Measurable Shift: ${p.targetShift}`), contentWidth - 24);

    const pH = 44 + mLines.length * 11.2 + 5 + dLines.length * 11.2 + 5 + sLines.length * 11.2 + 12;
    ensureSpace(pH + 9);

    doc.setFillColor(...WHITE);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.65);
    doc.roundedRect(margin, y, contentWidth, pH, 4, 4, 'FD');
    doc.setFillColor(...p.accent);
    doc.rect(margin, y, 4.5, pH, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...p.accent);
    doc.text(sanitizePdfText(p.phase), margin + 13, y + 14);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...GOLD);
    doc.text(sanitizePdfText(`SUB-LENSES: ${p.subLenses}`), pageWidth - margin - 11, y + 14, {
      align: 'right',
    });

    doc.setFont('times', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...NAVY);
    doc.text(sanitizePdfText(p.title), margin + 13, y + 29);

    doc.setDrawColor(235, 230, 220);
    doc.setLineWidth(0.45);
    doc.line(margin + 13, y + 35, pageWidth - margin - 11, y + 35);

    let py = y + 47;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...INK);
    doc.text(mLines, margin + 13, py);
    py += mLines.length * 11.2 + 5;

    doc.setTextColor(...NAVY_MID);
    doc.text(dLines, margin + 13, py);
    py += dLines.length * 11.2 + 5;

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...EMERALD);
    doc.text(sLines, margin + 13, py);

    y += pH + 9;
  });

  // FUTURE-PACING SNAPSHOT: WHAT YOUR WEEK FEELS LIKE AT DAY 30, 60, AND 90
  ensureSpace(125);
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...NAVY);
  doc.text('Future-Pacing Snapshot: What Your Operating Week Feels Like Ahead', margin, y);
  y += 10;

  const fpItems = [
    {
      day: 'DAY 30',
      headline: 'Calm Clarity Returns',
      body: 'Written authority bands and AI judgment standards are live. Your inbox is noticeably quieter, routine approvals stop landing on your desk, and 6-8 hrs/wk return immediately.',
    },
    {
      day: 'DAY 60',
      headline: 'Regenerative Momentum',
      body: '14-day autonomous loops and 72-hour decision SLAs run without your push. Leaders solve cross-functional issues horizontally with peer scorecards and restored trust.',
    },
    {
      day: 'DAY 90',
      headline: 'Verified Independence',
      body: 'Sales pipelines, hiring, and delivery hold steady through a live absence stress-test. You own 100% of the architecture IP and reclaim 15-20+ strategic hours every week.',
    },
  ];

  const fpGap = 10;
  const fpW = (contentWidth - fpGap * 2) / 3;
  const fpH = 92;

  fpItems.forEach((fp, i) => {
    const x = margin + i * (fpW + fpGap);
    doc.setFillColor(...IVORY);
    doc.setDrawColor(...GOLD);
    doc.setLineWidth(0.65);
    doc.roundedRect(x, y, fpW, fpH, 4, 4, 'FD');

    doc.setFillColor(...NAVY);
    doc.rect(x, y, fpW, 18, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...GOLD_LIGHT);
    doc.text(`${fp.day}  |  ${fp.headline.toUpperCase()}`, x + 8, y + 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...INK);
    const fLines = doc.splitTextToSize(sanitizePdfText(fp.body), fpW - 16);
    doc.text(fLines, x + 8, y + 31);
  });

  y += fpH + 14;

  // =========================================================================
  // SECTION 05: TRANSPARENT ONBOARDING PATHWAYS & NEXT 72-HOUR PROTOCOL
  // =========================================================================
  addNewPage();

  drawSectionHeader(
    '05',
    'Transparent Onboarding Pathways & Next 72-Hour Protocol',
    'Fixed INR scope, zero hidden hourly billing, 0% instalment flexibility on 90-day and quarterly tracks, and 100% client-owned IP. International clients checkout in USD, EUR, GBP, or AED (0% export GST).'
  );

  // Personalized Recommendation Banner
  const recommendedTrack =
    data.totalScore < 55
      ? 'RECOMMENDED FOR YOUR SCORE: Start with Track 01 (14-Day Executive Operations Diagnostic) or move directly into Track 02 (90-Day Operating Architecture Embedding) to stop daily drag fastest.'
      : data.totalScore < 80
      ? 'RECOMMENDED FOR YOUR SCORE: Start with Track 01 (14-Day Executive Operations Diagnostic - Solo or Group 3+ CXOs) to pinpoint your top two friction domains before 90-day embedding.'
      : 'RECOMMENDED FOR YOUR SCORE: Track 03 (Quarterly Fractional COO & Strategic Retainer) to safeguard autonomy, AI judgment standards, and board-level succession depth.';

  const recLines = doc.splitTextToSize(sanitizePdfText(recommendedTrack), contentWidth - 24);
  const recH = 18 + recLines.length * 11.5 + 8;

  doc.setFillColor(...EMERALD_SOFT);
  doc.setDrawColor(...EMERALD);
  doc.setLineWidth(0.8);
  doc.roundedRect(margin, y, contentWidth, recH, 4, 4, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...EMERALD);
  doc.text(recLines, margin + 12, y + 17);

  y += recH + 14;

  // Exact Pricing Catalog Cards (Strictly preserving catalog pricing & instalment terms)
  const tracks = [
    {
      tag: 'TRACK 01  |  14 DAYS  |  SINGLE FULL PAYMENT (NO INSTALMENTS)',
      name: 'Executive Operations Diagnostic (Solo Founder or Group 3+ CXOs)',
      fee: 'Solo CEO: INR 38450 (ex-GST)   |   Group 3+ CXOs: INR 89450 (ex-GST)',
      detail:
        'Full 5-Domain + 6 Sub-Lens Operating Audit, Margin-Leak Map, Talent vs. Systems Verdict, Written 90-Day Architecture Blueprint, Private Executive Debrief with Suchita Sancheti, and direct access to the private Council Chamber.',
      highlight: data.totalScore >= 55 && data.totalScore < 80,
    },
    {
      tag: 'TRACK 02  |  FLAGSHIP 90-DAY MANDATE  |  0% INSTALMENTS AVAILABLE',
      name: 'Operating Architecture Embedding (Complete 5-Phase Installation)',
      fee: 'INR 284650 (ex-GST)  |  3x Monthly (94884 / 94883 / 94883) or 2x 142325 or 25% Lock 71162.50',
      detail:
        'Direct principal-led installation by Suchita Sancheti (zero juniors): Written Delegation Charter, AI Judgment Guardrails, 70% Meeting Purge & 14-Day Loops, Weekly Peer Scorecards, Live 30-Day Absence Stress-Test, and 100% IP Handover on Day 90.',
      highlight: data.totalScore < 55,
    },
    {
      tag: 'TRACK 03  |  QUARTERLY MANDATE  |  0% INSTALMENTS AVAILABLE',
      name: 'Fractional COO & Strategic Retainer',
      fee: 'INR 205350 / Quarter (ex-GST)  |  3x Monthly 68450 or 2x 102675 or 30% Lock 61605',
      detail:
        'Ongoing Fractional COO counsel with Suchita Sancheti, bi-weekly C-suite scorecard enforcement, 4-hour emergency war-room response guarantee, quarterly succession & continuity audits, CXO hiring calibration, and priority Council Chamber access.',
      highlight: data.totalScore >= 80,
    },
  ];

  tracks.forEach((t) => {
    const dLines = doc.splitTextToSize(sanitizePdfText(t.detail), contentWidth - 24);
    const tH = 54 + dLines.length * 11.2 + 10;
    ensureSpace(tH + 8);

    doc.setFillColor(...(t.highlight ? IVORY : WHITE));
    doc.setDrawColor(...(t.highlight ? GOLD : BORDER));
    doc.setLineWidth(t.highlight ? 1.1 : 0.6);
    doc.roundedRect(margin, y, contentWidth, tH, 4, 4, 'FD');

    doc.setFillColor(...(t.highlight ? GOLD : NAVY));
    doc.rect(margin, y, 4, tH, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...(t.highlight ? GOLD : MUTED));
    doc.text(sanitizePdfText(t.tag), margin + 13, y + 15);

    doc.setFont('times', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...NAVY);
    doc.text(sanitizePdfText(t.name), margin + 13, y + 30);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...EMERALD);
    doc.text(sanitizePdfText(t.fee), margin + 13, y + 44);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.1);
    doc.setTextColor(...INK);
    doc.text(dLines, margin + 13, y + 58);

    y += tH + 8;
  });

  // Self-Paced Entry Mention
  ensureSpace(34);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.1);
  doc.setTextColor(...MUTED);
  doc.text(
    sanitizePdfText(
      'Prefer to test our architecture frameworks first? Deployable Executive Toolkits start at INR 6850 (Complete 3-Toolkit Executive Suite: INR 23662.50) at theunboundedleadership.com/shop - 100% credited toward any advisory mandate.'
    ),
    margin,
    y + 8,
    { maxWidth: contentWidth }
  );
  y += 30;

  // NEXT 72-HOUR DECISION PROTOCOL & DIRECT EXECUTIVE DESK
  ensureSpace(168);

  doc.setFillColor(...NAVY);
  doc.roundedRect(margin, y, contentWidth, 152, 5, 5, 'F');
  doc.setFillColor(...GOLD_LIGHT);
  doc.rect(margin, y, contentWidth, 3.5, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...GOLD_LIGHT);
  doc.text('YOUR NEXT 72-HOUR DECISION PROTOCOL  |  CHATHAM HOUSE CONFIDENTIAL', margin + 16, y + 22);

  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...WHITE);
  doc.text('Turn This Diagnostic Into Measured Relief This Week', margin + 16, y + 41);

  const steps = [
    'Step 1 (Today): Share Section 01 and Section 02 with one trusted co-founder or senior leader to align on your top two friction domains.',
    'Step 2 (Within 48 Hours): Book your private 20-minute Executive Debrief directly with Founder Suchita Sancheti - zero pitch deck, pure clarity on your numbers.',
    'Step 3 (Within 72 Hours): Lock your quarterly Track 01 (14-Day Executive Operations Diagnostic) or Track 02 (90-Day Embedding) start window while principal-led capacity is open.',
  ];

  let sy = y + 58;
  steps.forEach((st) => {
    const sLines = doc.splitTextToSize(sanitizePdfText(st), contentWidth - 32);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(225, 232, 242);
    doc.text(sLines, margin + 16, sy);
    sy += sLines.length * 11.2 + 4;
  });

  doc.setDrawColor(62, 82, 110);
  doc.setLineWidth(0.6);
  doc.line(margin + 16, y + 123, pageWidth - margin - 16, y + 123);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...GOLD_LIGHT);
  doc.text(
    'BOOK PRIVATE DEBRIEF: https://theunboundedleadership.com/booking   |   DIRECT: +91 9325346704   |   suchita@theunboundedleadership.com',
    margin + 16,
    y + 139
  );

  // =========================================================================
  // UNIFORM FOOTERS ON ALL PAGES
  // =========================================================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.5);
    doc.line(margin, pageHeight - 36, pageWidth - margin, pageHeight - 36);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(
      sanitizePdfText(
        `The Unbounded Leadership Co.  |  Suchita Sancheti  |  Confidential Executive Brief (${reportRef})`
      ),
      margin,
      pageHeight - 23
    );
    doc.text(
      `Page ${p} of ${totalPages}  |  theunboundedleadership.com`,
      pageWidth - margin,
      pageHeight - 23,
      { align: 'right' }
    );
  }

  const safeSlug = (data.companyName || data.executiveName || 'Executive')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);

  doc.save(`TULC-90-Day-Executive-Architecture-Report-${safeSlug || 'Brief'}.pdf`);
}

export function downloadAssessmentPdfReport(input: DownloadAssessmentPdfInput): void {
  const allDomains: PdfDomainBreakdown[] = input.domainResults.map((d) => ({
    domain: d.domainName,
    score: d.score,
    maxScore: d.maxScore,
    lostHours: d.lostHours,
    annualCost: d.delayCost,
    selectedLabel: d.selectedLabel,
  }));

  const weakestDomains = allDomains.filter((d) =>
    input.weakestDomains.includes(d.domain)
  );

  generateAssessmentPdf({
    executiveName: input.executiveName,
    companyName: input.companyName,
    executiveEmail: input.executiveEmail,
    totalScore: input.totalScore,
    statusTitle: input.statusLabel,
    verdictHeadline: input.verdictHeadline,
    totalLostHours: input.totalLostHours,
    totalTimeCost: input.totalTimeCost,
    totalDragCost: input.totalDragCost,
    totalDelayCost: input.totalDelayCost,
    weakestDomains: weakestDomains.length > 0 ? weakestDomains : allDomains.slice(0, 2),
    allDomains,
  });
}

