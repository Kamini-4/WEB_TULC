import { jsPDF } from 'jspdf';
import type { BlogPost, ThreeStepItem } from '../data/blogData';

type RgbColor = [number, number, number];

const NAVY: RgbColor = [15, 28, 46]; // #0f1c2e
const NAVY_MID: RgbColor = [24, 44, 71]; // #182c47
const GOLD: RgbColor = [157, 123, 56]; // #9d7b38
const GOLD_LIGHT: RgbColor = [212, 175, 55]; // #d4af37
const GOLD_CREAM: RgbColor = [243, 229, 171]; // #f3e5ab
const EMERALD: RgbColor = [14, 90, 70]; // #0e5a46
const EMERALD_SOFT: RgbColor = [237, 246, 242]; // #edf6f2
const SLATE_SOFT: RgbColor = [238, 243, 249]; // #eef3f9
const AMBER_SOFT: RgbColor = [250, 246, 238]; // #faf6ee
const IVORY: RgbColor = [252, 251, 248]; // #fcfbf8
const BORDER: RgbColor = [216, 206, 190]; // #d8cebe
const INK: RgbColor = [23, 25, 31]; // #17191f
const BODY_TEXT: RgbColor = [62, 68, 81]; // #3e4451
const MUTED: RgbColor = [100, 110, 126]; // #646e7e
const WHITE: RgbColor = [255, 255, 255];

const PLAYFAIR_FONT_FAMILY = 'PlayfairDisplay';

interface PlayfairFontPack {
  normal: string;
  bold: string;
  italic: string;
  bolditalic: string;
}

let cachedPlayfairPack: PlayfairFontPack | null = null;
let playfairLoadPromise: Promise<PlayfairFontPack | null> | null = null;

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

async function fetchFontBase64(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Unable to fetch font: ${url} (${response.status})`);
  }
  const buffer = await response.arrayBuffer();
  return arrayBufferToBase64(buffer);
}

async function loadPlayfairFontPack(): Promise<PlayfairFontPack | null> {
  if (cachedPlayfairPack) return cachedPlayfairPack;
  if (playfairLoadPromise) return playfairLoadPromise;

  playfairLoadPromise = (async () => {
    try {
      const [normal, bold, italic, bolditalic] = await Promise.all([
        fetchFontBase64('/fonts/PlayfairDisplay-Regular.ttf'),
        fetchFontBase64('/fonts/PlayfairDisplay-Bold.ttf'),
        fetchFontBase64('/fonts/PlayfairDisplay-Italic.ttf'),
        fetchFontBase64('/fonts/PlayfairDisplay-BoldItalic.ttf'),
      ]);
      cachedPlayfairPack = { normal, bold, italic, bolditalic };
      return cachedPlayfairPack;
    } catch {
      return null;
    } finally {
      playfairLoadPromise = null;
    }
  })();

  return playfairLoadPromise;
}

async function registerPlayfairDisplayFont(doc: jsPDF): Promise<string> {
  const pack = await loadPlayfairFontPack();
  if (!pack) {
    return 'times';
  }

  try {
    doc.addFileToVFS('PlayfairDisplay-Regular.ttf', pack.normal);
    doc.addFont('PlayfairDisplay-Regular.ttf', PLAYFAIR_FONT_FAMILY, 'normal');

    doc.addFileToVFS('PlayfairDisplay-Bold.ttf', pack.bold);
    doc.addFont('PlayfairDisplay-Bold.ttf', PLAYFAIR_FONT_FAMILY, 'bold');

    doc.addFileToVFS('PlayfairDisplay-Italic.ttf', pack.italic);
    doc.addFont('PlayfairDisplay-Italic.ttf', PLAYFAIR_FONT_FAMILY, 'italic');

    doc.addFileToVFS('PlayfairDisplay-BoldItalic.ttf', pack.bolditalic);
    doc.addFont('PlayfairDisplay-BoldItalic.ttf', PLAYFAIR_FONT_FAMILY, 'bolditalic');

    doc.setFont(PLAYFAIR_FONT_FAMILY, 'normal');
    return PLAYFAIR_FONT_FAMILY;
  } catch {
    return 'times';
  }
}

/**
 * Sanitizes text for crisp PDF rendering (normalizes INR symbol, punctuation,
 * strips markdown emphasis and any unsupported emojis).
 */
function sanitizePdfText(raw: string): string {
  return String(raw || '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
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

function getParaParagraphs(post: BlogPost): string[] {
  if (post.paraParagraphs && post.paraParagraphs.length > 0) {
    return post.paraParagraphs.map(sanitizePdfText).filter(Boolean);
  }
  const p = post.paraStory;
  if (!p) return [];
  return [
    sanitizePdfText(`${p.point} ${p.action}`),
    sanitizePdfText(p.result),
    sanitizePdfText(p.ask),
  ].filter(Boolean);
}

export async function downloadDispatchPdf(post: BlogPost, blogNumber: number): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
    compress: true,
  });

  const pdfFont = await registerPlayfairDisplayFont(doc);

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const marginX = 44;
  const contentW = pageW - marginX * 2;
  const topStart = 58;
  const bottomLimit = pageH - 54;

  const numStr = String(blogNumber).padStart(2, '0');
  let y = 0;

  const setFill = (c: RgbColor) => doc.setFillColor(c[0], c[1], c[2]);
  const setDraw = (c: RgbColor) => doc.setDrawColor(c[0], c[1], c[2]);
  const setText = (c: RgbColor) => doc.setTextColor(c[0], c[1], c[2]);

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > bottomLimit) {
      doc.addPage();
      y = topStart;
    }
  };

  const drawSectionHeading = (
    eyebrow: string,
    title: string,
    accent: RgbColor = GOLD
  ) => {
    ensureSpace(48);
    y += 6;
    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(8);
    setText(accent);
    doc.text(sanitizePdfText(eyebrow).toUpperCase(), marginX, y);
    y += 14;

    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(14);
    setText(NAVY);
    const titleLines = doc.splitTextToSize(sanitizePdfText(title), contentW);
    doc.text(titleLines, marginX, y);
    y += titleLines.length * 17 + 4;

    setDraw(accent);
    doc.setLineWidth(1.2);
    doc.line(marginX, y, marginX + 54, y);
    setDraw(BORDER);
    doc.setLineWidth(0.5);
    doc.line(marginX + 54, y, pageW - marginX, y);
    y += 14;
  };

  const drawFlowingParagraph = (
    text: string,
    options?: {
      fontSize?: number;
      lineHeight?: number;
      color?: RgbColor;
      style?: 'normal' | 'bold' | 'italic' | 'bolditalic';
      x?: number;
      width?: number;
      gapAfter?: number;
    }
  ) => {
    const clean = sanitizePdfText(text);
    if (!clean) return;
    const fontSize = options?.fontSize ?? 10.5;
    const lineHeight = options?.lineHeight ?? 15.2;
    const color = options?.color ?? BODY_TEXT;
    const style = options?.style ?? 'normal';
    const x = options?.x ?? marginX;
    const width = options?.width ?? contentW;
    const gapAfter = options?.gapAfter ?? 8;

    doc.setFont(pdfFont, style);
    doc.setFontSize(fontSize);
    setText(color);

    const lines: string[] = doc.splitTextToSize(clean, width);
    for (const line of lines) {
      if (y + lineHeight > bottomLimit) {
        doc.addPage();
        y = topStart;
        doc.setFont(pdfFont, style);
        doc.setFontSize(fontSize);
        setText(color);
      }
      doc.text(line, x, y);
      y += lineHeight;
    }
    y += gapAfter;
  };

  const drawCalloutCard = (
    eyebrow: string,
    paragraphs: { text: string; bold?: boolean; italic?: boolean; color?: RgbColor }[],
    bgColor: RgbColor,
    accentColor: RgbColor,
    borderColor: RgbColor = BORDER,
    eyebrowColor: RgbColor = accentColor
  ) => {
    const padX = 14;
    const padY = 12;
    const innerW = contentW - padX * 2 - 4;

    let measuredH = padY * 2 + 13;
    const prepared: {
      lines: string[];
      style: 'normal' | 'bold' | 'italic' | 'bolditalic';
      color: RgbColor;
    }[] = [];

    for (const p of paragraphs) {
      const clean = sanitizePdfText(p.text);
      if (!clean) continue;
      const style: 'normal' | 'bold' | 'italic' | 'bolditalic' =
        p.bold && p.italic ? 'bolditalic' : p.bold ? 'bold' : p.italic ? 'italic' : 'normal';
      doc.setFont(pdfFont, style);
      doc.setFontSize(10);
      const lines: string[] = doc.splitTextToSize(clean, innerW);
      prepared.push({
        lines,
        style,
        color: p.color ?? INK,
      });
      measuredH += lines.length * 14.5 + 6;
    }

    if (measuredH < bottomLimit - topStart) {
      ensureSpace(measuredH + 10);
      setFill(bgColor);
      setDraw(borderColor);
      doc.setLineWidth(0.6);
      doc.rect(marginX, y, contentW, measuredH, 'FD');

      setFill(accentColor);
      doc.rect(marginX, y, 3.5, measuredH, 'F');

      let cursorY = y + padY + 8;
      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(8);
      setText(eyebrowColor);
      doc.text(sanitizePdfText(eyebrow).toUpperCase(), marginX + padX + 2, cursorY);
      cursorY += 14;

      for (const item of prepared) {
        doc.setFont(pdfFont, item.style);
        doc.setFontSize(10);
        setText(item.color);
        doc.text(item.lines, marginX + padX + 2, cursorY);
        cursorY += item.lines.length * 14.5 + 6;
      }

      y += measuredH + 12;
    } else {
      ensureSpace(40);
      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(8.5);
      setText(eyebrowColor);
      doc.text(sanitizePdfText(eyebrow).toUpperCase(), marginX, y);
      y += 14;
      for (const p of paragraphs) {
        const style: 'normal' | 'bold' | 'italic' | 'bolditalic' =
          p.bold && p.italic ? 'bolditalic' : p.bold ? 'bold' : p.italic ? 'italic' : 'normal';
        drawFlowingParagraph(p.text, {
          fontSize: 10,
          lineHeight: 14.5,
          color: p.color ?? INK,
          style,
          x: marginX + 10,
          width: contentW - 10,
        });
      }
      y += 6;
    }
  };

  // =========================================================================
  // 1. EXECUTIVE BLOG MASTHEAD BANNER (PAGE 1)
  // =========================================================================
  const titleText = sanitizePdfText(post.title);
  const subtitleText = sanitizePdfText(post.subtitle);

  doc.setFont(pdfFont, 'bold');
  doc.setFontSize(20);
  const titleLines: string[] = doc.splitTextToSize(titleText, contentW - 10);

  doc.setFont(pdfFont, 'italic');
  doc.setFontSize(11);
  const subtitleLines: string[] = doc.splitTextToSize(subtitleText, contentW - 10);

  const bannerH = 68 + titleLines.length * 24 + subtitleLines.length * 15 + 22;

  setFill(NAVY);
  doc.rect(0, 0, pageW, bannerH, 'F');

  // Gold accent strip along bottom of banner
  setFill(GOLD_LIGHT);
  doc.rect(0, bannerH - 3.5, pageW, 3.5, 'F');

  // Eyebrow bar
  doc.setFont(pdfFont, 'bold');
  doc.setFontSize(8);
  setText(GOLD_CREAM);
  doc.text(
    `THE UNBOUNDED LEADERSHIP CO.  |  EXECUTIVE BLOG ${numStr} OF 18`,
    marginX,
    30
  );

  doc.setFont(pdfFont, 'normal');
  doc.setFontSize(8);
  setText([203, 213, 225]);
  const metaRight = sanitizePdfText(`${post.category}  |  ${post.readTime}`);
  doc.text(metaRight, pageW - marginX, 30, { align: 'right' });

  setDraw([58, 78, 108]);
  doc.setLineWidth(0.5);
  doc.line(marginX, 39, pageW - marginX, 39);

  // Title
  let headerY = 62;
  doc.setFont(pdfFont, 'bold');
  doc.setFontSize(20);
  setText(WHITE);
  doc.text(titleLines, marginX, headerY);
  headerY += titleLines.length * 24 + 4;

  // Subtitle
  doc.setFont(pdfFont, 'italic');
  doc.setFontSize(11);
  setText([226, 232, 240]);
  doc.text(subtitleLines, marginX, headerY);

  y = bannerH + 20;

  // =========================================================================
  // 2. NECESSARY BOX 1: IN BRIEF & RESEARCH FOUNDATION
  // =========================================================================
  const briefParagraphs: { text: string; bold?: boolean; italic?: boolean; color?: RgbColor }[] = [];
  if (post.aeoDirectAnswer) {
    briefParagraphs.push({ text: post.aeoDirectAnswer.coreDefinition, bold: true, color: NAVY });
    briefParagraphs.push({
      text: `Core Shift: ${post.aeoDirectAnswer.executiveActionSnippet}`,
      color: BODY_TEXT,
    });
  }
  if (post.researchCitation) {
    briefParagraphs.push({
      text: `Evidence (${post.researchCitation.source} - ${post.researchCitation.paper}): ${post.researchCitation.finding}`,
      color: EMERALD,
    });
  }
  if (briefParagraphs.length > 0) {
    drawCalloutCard(
      'In Brief | Research Foundation',
      briefParagraphs,
      SLATE_SOFT,
      NAVY,
      [196, 210, 228],
      NAVY
    );
  }

  // =========================================================================
  // 3. FLOWING NEWSLETTER OPENING & OPERATING CONTEXT (UNBOXED)
  // =========================================================================
  if (post.conversationalLetter) {
    drawFlowingParagraph(post.conversationalLetter.salutation, {
      fontSize: 12,
      lineHeight: 16.5,
      color: NAVY,
      style: 'bold',
      gapAfter: 6,
    });
    drawFlowingParagraph(post.conversationalLetter.openingScene, {
      fontSize: 10.5,
      lineHeight: 15.4,
      color: BODY_TEXT,
      gapAfter: 7,
    });
    drawFlowingParagraph(post.conversationalLetter.heartfeltValidation, {
      fontSize: 10.5,
      lineHeight: 15.4,
      color: NAVY,
      style: 'bold',
      gapAfter: 10,
    });
  }

  if (post.controversialOpening) {
    ensureSpace(32);
    const quoteClean = sanitizePdfText(`"${post.controversialOpening}"`);
    doc.setFont(pdfFont, 'italic');
    doc.setFontSize(11);
    const qLines: string[] = doc.splitTextToSize(quoteClean, contentW - 14);
    const qBlockH = qLines.length * 16;
    ensureSpace(qBlockH + 8);
    setFill(GOLD);
    doc.rect(marginX, y - 10, 2.5, qBlockH + 2, 'F');
    setText(NAVY);
    doc.text(qLines, marginX + 12, y);
    y += qBlockH + 10;
  }

  // =========================================================================
  // 4. DIAGNOSTIC CONTEXT (UNBOXED)
  // =========================================================================
  drawSectionHeading('Diagnostic Context', 'Why This Bottleneck Emerges at Scale', GOLD);
  drawFlowingParagraph(post.problemDirectCallout, {
    fontSize: 10.5,
    lineHeight: 15.4,
    color: INK,
    gapAfter: 7,
  });
  if (post.mythBusted) {
    drawFlowingParagraph(`The Operating Misconception: ${post.mythBusted}`, {
      fontSize: 10.2,
      lineHeight: 15,
      color: BODY_TEXT,
      style: 'italic',
      gapAfter: 10,
    });
  }

  // =========================================================================
  // 5. CORE NEWSLETTER ESSAY SECTIONS
  // =========================================================================
  for (const section of post.bodySections) {
    drawSectionHeading('Briefing Analysis', section.heading, NAVY);
    if (section.subheading) {
      drawFlowingParagraph(section.subheading, {
        style: 'bold',
        fontSize: 9.5,
        lineHeight: 13.5,
        color: GOLD,
        gapAfter: 6,
      });
    }
    for (const para of section.content) {
      drawFlowingParagraph(para, {
        fontSize: 10.5,
        lineHeight: 15.4,
        color: BODY_TEXT,
        gapAfter: 8,
      });
    }
  }

  // =========================================================================
  // 6. IN PRACTICE: FIELD CASE NARRATIVE (FLOWING PROSE)
  // =========================================================================
  const paraParagraphs = getParaParagraphs(post);
  if (paraParagraphs.length > 0) {
    drawSectionHeading('In Practice | Field Case', 'How This Shift Unfolds in Practice', GOLD);

    for (let i = 0; i < paraParagraphs.length; i++) {
      const isFinalQuestion = i === paraParagraphs.length - 1;
      const paraText = paraParagraphs[i];
      if (isFinalQuestion) {
        doc.setFont(pdfFont, 'italic');
        doc.setFontSize(10.5);
        const lines: string[] = doc.splitTextToSize(paraText, contentW - 14);
        const blockH = lines.length * 15.4 + 4;
        ensureSpace(blockH + 8);
        setFill(GOLD);
        doc.rect(marginX, y - 10, 2.5, blockH, 'F');
        setText(NAVY);
        doc.text(lines, marginX + 12, y);
        y += blockH + 8;
      } else {
        drawFlowingParagraph(paraText, {
          fontSize: 10.5,
          lineHeight: 15.4,
          color: BODY_TEXT,
          gapAfter: 8,
        });
      }
    }
  }

  // =========================================================================
  // 7. EXECUTION ARCHITECTURE: THREE-STEP PROTOCOL (UNBOXED EDITORIAL FLOW)
  // =========================================================================
  drawSectionHeading(
    'Execution Architecture | The Three-Step Protocol',
    post.powerOfThreeTitle || 'Three Structural Shifts to Implement',
    EMERALD
  );

  drawFlowingParagraph(
    'Implement these moves sequentially over the next two to four weeks. Each step defines the operating method, the objective decision criteria to apply, and the exact communication framing your leadership bench needs to move independently.',
    {
      fontSize: 10,
      lineHeight: 14.5,
      color: MUTED,
      style: 'italic',
      gapAfter: 10,
    }
  );

  const steps: { num: string; item: ThreeStepItem; accent: RgbColor }[] = [
    { num: 'STEP 01', item: post.threeStepSolution.step1, accent: NAVY },
    { num: 'STEP 02', item: post.threeStepSolution.step2, accent: GOLD },
    { num: 'STEP 03', item: post.threeStepSolution.step3, accent: EMERALD },
  ];

  steps.forEach((step, idx) => {
    const titleClean = sanitizePdfText(step.item.title);
    const actionClean = sanitizePdfText(step.item.action);
    const scriptClean = step.item.workingScript ? sanitizePdfText(step.item.workingScript) : '';
    const deliverableClean = sanitizePdfText(step.item.deliverable);

    ensureSpace(58);
    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(8);
    setText(step.accent);
    doc.text(step.num, marginX, y);
    y += 13;

    drawFlowingParagraph(titleClean, {
      fontSize: 12,
      lineHeight: 16,
      color: NAVY,
      style: 'bold',
      gapAfter: 5,
    });

    drawFlowingParagraph(actionClean, {
      fontSize: 10.3,
      lineHeight: 15,
      color: BODY_TEXT,
      gapAfter: 7,
    });

    if (scriptClean) {
      doc.setFont(pdfFont, 'italic');
      doc.setFontSize(9.8);
      const scriptLines: string[] = doc.splitTextToSize(scriptClean, contentW - 14);
      const scriptH = scriptLines.length * 14 + 4;
      ensureSpace(scriptH + 8);
      setFill(GOLD_LIGHT);
      doc.rect(marginX, y - 9, 2, scriptH, 'F');
      setText(INK);
      doc.text(scriptLines, marginX + 12, y);
      y += scriptH + 6;
    }

    drawFlowingParagraph(`Expected Outcome: ${deliverableClean}`, {
      fontSize: 9.5,
      lineHeight: 13.8,
      color: EMERALD,
      style: 'bold',
      gapAfter: 8,
    });

    if (idx < steps.length - 1) {
      ensureSpace(14);
      setDraw(BORDER);
      doc.setLineWidth(0.5);
      doc.line(marginX, y, pageW - marginX, y);
      y += 14;
    }
  });

  // =========================================================================
  // 8. THE OPERATIONAL SHIFT IN PROSE (NO TABLES OR FLOWCHARTS)
  // =========================================================================
  const shiftNarrative: string[] =
    post.architectureShiftNarrative && post.architectureShiftNarrative.length > 0
      ? post.architectureShiftNarrative
      : post.diagram
        ? [
            post.diagram.caption,
            post.diagram.metricComparison
              .map(
                (row) =>
                  `On ${row.label.toLowerCase()}, organizations move from ${row.brokenState.toLowerCase()} to ${row.sovereignState.toLowerCase()}.`
              )
              .join(' '),
          ].filter(Boolean)
        : [];

  if (shiftNarrative.length > 0) {
    drawSectionHeading(
      'The Operational Shift | From Bottleneck to Design',
      'How the Operating Model Changes',
      NAVY
    );
    for (const para of shiftNarrative) {
      drawFlowingParagraph(para, {
        fontSize: 10.5,
        lineHeight: 15.4,
        color: BODY_TEXT,
        gapAfter: 8,
      });
    }
  }

  // =========================================================================
  // 9. CORE QUESTION, FIELD PERSPECTIVE & EXECUTIVE Q&A (UNBOXED)
  // =========================================================================
  if (post.theBigQuestion) {
    drawSectionHeading(
      'The Core Question',
      `"${post.theBigQuestion.question}"`,
      GOLD
    );
    drawFlowingParagraph(post.theBigQuestion.answer, {
      fontSize: 10.5,
      lineHeight: 15.4,
      color: BODY_TEXT,
      gapAfter: 6,
    });
    drawFlowingParagraph(`Immediate Action: ${post.theBigQuestion.actionableShift}`, {
      fontSize: 10,
      lineHeight: 14.5,
      color: NAVY,
      style: 'bold',
      gapAfter: 10,
    });
  }

  if (post.bookExcerpt) {
    drawSectionHeading('Executive Perspective', post.bookExcerpt.chapter, GOLD);
    drawFlowingParagraph(`"${post.bookExcerpt.passage}"`, {
      fontSize: 10.5,
      lineHeight: 15.4,
      color: INK,
      style: 'italic',
      x: marginX + 10,
      width: contentW - 10,
      gapAfter: 6,
    });
    drawFlowingParagraph(`Strategic Prompt: ${post.bookExcerpt.reflectionPrompt}`, {
      fontSize: 9.8,
      lineHeight: 14.2,
      color: BODY_TEXT,
      gapAfter: 10,
    });
  }

  if (post.faqItems && post.faqItems.length > 0) {
    drawSectionHeading(
      'Executive Q&A | Practical Questions',
      'Key Implementation Questions Answered',
      NAVY
    );
    for (const faq of post.faqItems) {
      ensureSpace(46);
      drawFlowingParagraph(`Q: ${faq.question}`, {
        style: 'bold',
        fontSize: 10.5,
        lineHeight: 14.8,
        color: NAVY,
        gapAfter: 3,
      });
      drawFlowingParagraph(faq.answer, {
        style: 'normal',
        fontSize: 10,
        lineHeight: 14.5,
        color: BODY_TEXT,
        x: marginX + 10,
        width: contentW - 10,
        gapAfter: 10,
      });
    }
  }

  // =========================================================================
  // 10. NECESSARY BOX 2: KEY TAKEAWAYS (POSITIONED AT THE VERY LAST)
  // =========================================================================
  if (post.keyTakeaways && post.keyTakeaways.length > 0) {
    const padX = 16;
    const innerW = contentW - padX * 2 - 24;
    const itemsPrepared = post.keyTakeaways.map((item) => {
      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(10.5);
      return doc.splitTextToSize(sanitizePdfText(item), innerW) as string[];
    });

    const promptText = post.introspectiveQuestion
      ? sanitizePdfText(`Decision Prompt: "${post.introspectiveQuestion}"`)
      : '';
    doc.setFont(pdfFont, 'italic');
    doc.setFontSize(9.8);
    const promptLines: string[] = promptText
      ? doc.splitTextToSize(promptText, contentW - padX * 2)
      : [];

    const boxHeaderH = 34;
    const itemsH = itemsPrepared.reduce(
      (sum, lines) => sum + Math.max(20, lines.length * 14.8) + 10,
      0
    );
    const promptH = promptLines.length > 0 ? promptLines.length * 14 + 14 : 0;
    const totalBoxH = boxHeaderH + itemsH + promptH + 14;

    ensureSpace(totalBoxH + 12);

    setFill(AMBER_SOFT);
    setDraw(GOLD_LIGHT);
    doc.setLineWidth(1.4);
    doc.rect(marginX, y, contentW, totalBoxH, 'FD');

    setFill(NAVY);
    doc.rect(marginX, y, contentW, boxHeaderH, 'F');
    setFill(GOLD_LIGHT);
    doc.rect(marginX, y + boxHeaderH - 2, contentW, 2, 'F');

    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(8.5);
    setText(GOLD_CREAM);
    doc.text('KEY TAKEAWAYS  |  CLOSING SYNTHESIS', marginX + padX, y + 14);

    doc.setFont(pdfFont, 'italic');
    doc.setFontSize(9.5);
    setText([226, 232, 240]);
    doc.text(
      'Essential principles and operating commitments distilled from this executive briefing.',
      marginX + padX,
      y + 27
    );

    let ky = y + boxHeaderH + 18;
    itemsPrepared.forEach((lines, idx) => {
      const badgeNum = String(idx + 1).padStart(2, '0');
      setFill(NAVY);
      doc.rect(marginX + padX, ky - 10, 18, 15, 'F');
      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(8);
      setText(GOLD_CREAM);
      doc.text(badgeNum, marginX + padX + 9, ky, { align: 'center' });

      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(10.5);
      setText(NAVY);
      doc.text(lines, marginX + padX + 26, ky);

      ky += Math.max(20, lines.length * 14.8) + 10;
    });

    if (promptLines.length > 0) {
      setDraw(BORDER);
      doc.setLineWidth(0.5);
      doc.line(marginX + padX, ky - 4, marginX + contentW - padX, ky - 4);
      doc.setFont(pdfFont, 'italic');
      doc.setFontSize(9.8);
      setText(INK);
      doc.text(promptLines, marginX + padX, ky + 10);
    }

    y += totalBoxH + 14;
  }

  // =========================================================================
  // 11. NECESSARY BOX 3: CLOSING BRIEFING NOTE & CONTACT STRIP
  // =========================================================================
  const closingText = sanitizePdfText(
    post.tulcSolutionCallout ||
      'Ready to formalize these decision boundaries and execution rhythms across your leadership bench? Initiate a confidential briefing with our Fractional COO advisory desk.'
  );
  doc.setFont(pdfFont, 'normal');
  doc.setFontSize(9.8);
  const closingLines: string[] = doc.splitTextToSize(closingText, contentW - 28);
  const closingH = 56 + closingLines.length * 14.2;

  ensureSpace(closingH + 10);
  setFill(NAVY);
  doc.rect(marginX, y, contentW, closingH, 'F');
  setFill(GOLD_LIGHT);
  doc.rect(marginX, y, contentW, 2.5, 'F');

  doc.setFont(pdfFont, 'bold');
  doc.setFontSize(8.5);
  setText(GOLD_CREAM);
  doc.text('THE UNBOUNDED LEADERSHIP CO.  |  EXECUTIVE ADVISORY DESK', marginX + 14, y + 18);

  doc.setFont(pdfFont, 'normal');
  doc.setFontSize(9.8);
  setText([226, 232, 240]);
  doc.text(closingLines, marginX + 14, y + 34);

  doc.setFont(pdfFont, 'bold');
  doc.setFontSize(8);
  setText(GOLD_CREAM);
  doc.text(
    'theunboundedleadership.com   |   suchita@theunboundedleadership.com   |   +91 9325346704',
    marginX + 14,
    y + closingH - 12
  );

  // =========================================================================
  // RUNNING HEADER (PAGES 2+) & FOOTER (ALL PAGES)
  // =========================================================================
  const totalPages = doc.getNumberOfPages();
  const shortTitle =
    titleText.length > 56 ? `${titleText.slice(0, 53).trim()}...` : titleText;

  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);

    if (p > 1) {
      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(7.5);
      setText(NAVY_MID);
      doc.text(`THE UNBOUNDED LEADERSHIP CO.  |  BLOG ${numStr}/18`, marginX, 28);

      doc.setFont(pdfFont, 'italic');
      doc.setFontSize(8);
      setText(MUTED);
      doc.text(shortTitle, pageW - marginX, 28, { align: 'right' });

      setDraw(BORDER);
      doc.setLineWidth(0.5);
      doc.line(marginX, 35, pageW - marginX, 35);
    }

    setDraw(BORDER);
    doc.setLineWidth(0.5);
    doc.line(marginX, pageH - 36, pageW - marginX, pageH - 36);

    doc.setFont(pdfFont, 'normal');
    doc.setFontSize(7.5);
    setText(MUTED);
    doc.text(
      `theunboundedleadership.com/library/${post.slug}`,
      marginX,
      pageH - 22
    );

    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(7.5);
    setText(NAVY);
    doc.text(`Page ${p} of ${totalPages}`, pageW - marginX, pageH - 22, {
      align: 'right',
    });
  }

  doc.save(`TULC-Blog-${numStr}-${post.slug}.pdf`);
}
