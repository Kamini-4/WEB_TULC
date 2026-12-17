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
  // 2. IN BRIEF · RESEARCH SUMMARY (AEO DIRECT ANSWER)
  // =========================================================================
  if (post.aeoDirectAnswer) {
    drawCalloutCard(
      'In Brief | Research Summary',
      [
        { text: post.aeoDirectAnswer.coreDefinition, bold: true, color: NAVY },
        {
          text: `Practical Shift: ${post.aeoDirectAnswer.executiveActionSnippet}`,
          color: BODY_TEXT,
        },
      ],
      SLATE_SOFT,
      NAVY,
      [196, 210, 228],
      NAVY
    );
  }

  // =========================================================================
  // 3. VERIFIED RESEARCH FOUNDATION
  // =========================================================================
  if (post.researchCitation) {
    drawCalloutCard(
      `Verified Research Foundation | ${post.researchCitation.source}`,
      [
        { text: `Study: ${post.researchCitation.paper}`, bold: true, color: EMERALD },
        { text: post.researchCitation.finding, color: INK },
      ],
      EMERALD_SOFT,
      EMERALD,
      [182, 216, 204],
      EMERALD
    );
  }

  // =========================================================================
  // 4. START WITH WHY · WARM BLOG OPENING
  // =========================================================================
  if (post.conversationalLetter) {
    drawCalloutCard(
      'Start With Why | Personal Reflection',
      [
        { text: post.conversationalLetter.salutation, bold: true, italic: true, color: NAVY },
        { text: post.conversationalLetter.openingScene, color: BODY_TEXT },
        { text: post.conversationalLetter.heartfeltValidation, italic: true, color: GOLD },
      ],
      AMBER_SOFT,
      GOLD,
      BORDER,
      GOLD
    );
  }

  if (post.controversialOpening) {
    drawFlowingParagraph(`"${post.controversialOpening}"`, {
      fontSize: 11,
      lineHeight: 16,
      color: NAVY,
      style: 'italic',
      x: marginX + 12,
      width: contentW - 12,
      gapAfter: 12,
    });
  }

  // =========================================================================
  // 5. WHY THIS PATTERN EMERGES & ASSUMPTION WORTH QUESTIONING
  // =========================================================================
  drawCalloutCard(
    'Why This Pattern Emerges Naturally',
    [
      { text: post.problemDirectCallout, color: INK },
      ...(post.mythBusted
        ? [
            {
              text: `An Assumption Worth Questioning: ${post.mythBusted}`,
              italic: true,
              color: BODY_TEXT,
            },
          ]
        : []),
    ],
    IVORY,
    GOLD,
    BORDER,
    GOLD
  );

  // =========================================================================
  // 6. CORE EDITORIAL NARRATIVE SECTIONS
  // =========================================================================
  for (const section of post.bodySections) {
    drawSectionHeading('Research Perspective', section.heading, NAVY);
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
  // 7. FIELD STORY — POINT, ACTION, RESULT & ASK (PARAGRAPH TEXT FORMAT)
  // =========================================================================
  const paraParagraphs = getParaParagraphs(post);
  if (paraParagraphs.length > 0) {
    drawSectionHeading(
      'Field Story | Point, Action, Result & Ask',
      'How This Shift Unfolds in Practice',
      GOLD
    );

    const storyPadX = 14;
    const storyInnerW = contentW - storyPadX - 10;

    for (let i = 0; i < paraParagraphs.length; i++) {
      const isAskParagraph = i === paraParagraphs.length - 1;
      const paraText = paraParagraphs[i];
      doc.setFont(pdfFont, isAskParagraph ? 'italic' : 'normal');
      doc.setFontSize(10.5);
      const lines: string[] = doc.splitTextToSize(paraText, storyInnerW);
      const blockH = lines.length * 15.4 + 8;

      ensureSpace(blockH + 6);
      setFill(isAskParagraph ? AMBER_SOFT : IVORY);
      doc.rect(marginX, y - 10, contentW, blockH + 4, 'F');
      setFill(isAskParagraph ? GOLD : NAVY);
      doc.rect(marginX, y - 10, 3, blockH + 4, 'F');

      doc.setFont(pdfFont, isAskParagraph ? 'italic' : 'normal');
      doc.setFontSize(10.5);
      setText(isAskParagraph ? NAVY : INK);
      doc.text(lines, marginX + storyPadX, y + 2);
      y += blockH + 8;
    }
    y += 4;
  }

  // =========================================================================
  // 8. THE POWER OF 3 — THREE SUPPORTIVE SHIFTS
  // =========================================================================
  drawSectionHeading(
    'The Power of 3 | Three Supportive Shifts',
    post.powerOfThreeTitle || 'Three Practical Shifts to Ease Your Week',
    EMERALD
  );

  const steps: { num: string; item: ThreeStepItem; accent: RgbColor; bg: RgbColor }[] = [
    { num: 'STEP 01', item: post.threeStepSolution.step1, accent: NAVY, bg: SLATE_SOFT },
    { num: 'STEP 02', item: post.threeStepSolution.step2, accent: GOLD, bg: AMBER_SOFT },
    { num: 'STEP 03', item: post.threeStepSolution.step3, accent: EMERALD, bg: EMERALD_SOFT },
  ];

  for (const step of steps) {
    const padX = 14;
    const innerW = contentW - padX * 2 - 4;

    const titleClean = sanitizePdfText(step.item.title);
    const actionClean = sanitizePdfText(step.item.action);
    const scriptClean = step.item.workingScript ? sanitizePdfText(step.item.workingScript) : '';
    const deliverableClean = sanitizePdfText(step.item.deliverable);

    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(12);
    const stepTitleLines: string[] = doc.splitTextToSize(titleClean, innerW - 60);

    doc.setFont(pdfFont, 'normal');
    doc.setFontSize(10);
    const actionLines: string[] = doc.splitTextToSize(actionClean, innerW);

    doc.setFont(pdfFont, 'italic');
    doc.setFontSize(9.5);
    const scriptLines: string[] = scriptClean
      ? doc.splitTextToSize(scriptClean, innerW - 18)
      : [];

    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(9);
    const deliverableLines: string[] = doc.splitTextToSize(
      `What You Gain: ${deliverableClean}`,
      innerW
    );

    const scriptBoxH = scriptLines.length > 0 ? scriptLines.length * 13.5 + 24 : 0;
    const cardH =
      22 +
      stepTitleLines.length * 15 +
      14 +
      actionLines.length * 14.5 +
      (scriptBoxH > 0 ? scriptBoxH + 10 : 0) +
      10 +
      deliverableLines.length * 12.8 +
      14;

    ensureSpace(cardH + 10);

    setFill(step.bg);
    setDraw(BORDER);
    doc.setLineWidth(0.6);
    doc.rect(marginX, y, contentW, cardH, 'FD');

    setFill(step.accent);
    doc.rect(marginX, y, 4, cardH, 'F');

    let cy = y + 18;

    // Step Badge + Title
    setFill(step.accent);
    doc.rect(marginX + padX, cy - 10, 48, 15, 'F');
    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(7.5);
    setText(WHITE);
    doc.text(step.num, marginX + padX + 24, cy, { align: 'center' });

    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(12);
    setText(NAVY);
    doc.text(stepTitleLines, marginX + padX + 56, cy);
    cy += Math.max(16, stepTitleLines.length * 15) + 6;

    // Supportive Action
    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(7.5);
    setText(step.accent);
    doc.text('A GENTLE WAY TO PRACTICE THIS:', marginX + padX, cy);
    cy += 12;

    doc.setFont(pdfFont, 'normal');
    doc.setFontSize(10);
    setText(INK);
    doc.text(actionLines, marginX + padX, cy);
    cy += actionLines.length * 14.5 + 8;

    // Working Script Callout
    if (scriptLines.length > 0) {
      setFill(WHITE);
      setDraw(BORDER);
      doc.setLineWidth(0.5);
      doc.rect(marginX + padX, cy - 6, innerW, scriptBoxH, 'FD');
      setFill(GOLD);
      doc.rect(marginX + padX, cy - 6, 2.5, scriptBoxH, 'F');

      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(7.5);
      setText(GOLD);
      doc.text('WHAT TO WRITE OR SAY:', marginX + padX + 10, cy + 6);

      doc.setFont(pdfFont, 'italic');
      doc.setFontSize(9.5);
      setText(BODY_TEXT);
      doc.text(scriptLines, marginX + padX + 10, cy + 19);

      cy += scriptBoxH + 8;
    }

    // Deliverable
    setDraw(BORDER);
    doc.setLineWidth(0.4);
    doc.line(marginX + padX, cy - 4, marginX + padX + innerW, cy - 4);
    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(8.5);
    setText(step.accent);
    doc.text(deliverableLines, marginX + padX, cy + 8);

    y += cardH + 12;
  }

  const firstStepText =
    post.theBigQuestion?.actionableShift || post.aeoDirectAnswer?.executiveActionSnippet;
  if (firstStepText) {
    drawCalloutCard(
      'One Calm Shift Whenever You Feel Ready',
      [{ text: firstStepText, bold: true, color: NAVY }],
      IVORY,
      GOLD_LIGHT,
      BORDER,
      GOLD
    );
  }

  // =========================================================================
  // 9. OBSERVED RESEARCH SHIFTS TABLE
  // =========================================================================
  if (post.diagram && post.diagram.metricComparison.length > 0) {
    drawSectionHeading(
      'Research Benchmarks',
      'Observed Shifts: Current Pattern vs. Evolved Design',
      NAVY
    );

    if (post.diagram.caption) {
      drawFlowingParagraph(post.diagram.caption, {
        fontSize: 9.5,
        lineHeight: 13.5,
        color: MUTED,
        style: 'italic',
        gapAfter: 8,
      });
    }

    const col1W = contentW * 0.28;
    const col2W = contentW * 0.36;
    const col3W = contentW * 0.36;

    ensureSpace(34);
    setFill(NAVY);
    doc.rect(marginX, y, contentW, 22, 'F');
    doc.setFont(pdfFont, 'bold');
    doc.setFontSize(8);
    setText(GOLD_CREAM);
    doc.text('PERFORMANCE DIMENSION', marginX + 8, y + 14);
    doc.text('CURRENT PATTERN', marginX + col1W + 8, y + 14);
    doc.text('EVOLVED DESIGN', marginX + col1W + col2W + 8, y + 14);
    y += 22;

    post.diagram.metricComparison.forEach((row, idx) => {
      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(8.5);
      const c1: string[] = doc.splitTextToSize(sanitizePdfText(row.label), col1W - 14);

      doc.setFont(pdfFont, 'italic');
      doc.setFontSize(9.2);
      const c2: string[] = doc.splitTextToSize(sanitizePdfText(row.brokenState), col2W - 14);

      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(9.2);
      const c3: string[] = doc.splitTextToSize(sanitizePdfText(row.sovereignState), col3W - 14);

      const maxLines = Math.max(c1.length, c2.length, c3.length);
      const rowH = Math.max(24, maxLines * 13.2 + 10);

      ensureSpace(rowH + 4);
      setFill(idx % 2 === 0 ? WHITE : IVORY);
      setDraw(BORDER);
      doc.setLineWidth(0.4);
      doc.rect(marginX, y, contentW, rowH, 'FD');

      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(8.5);
      setText(NAVY);
      doc.text(c1, marginX + 8, y + 14);

      doc.setFont(pdfFont, 'italic');
      doc.setFontSize(9.2);
      setText(BODY_TEXT);
      doc.text(c2, marginX + col1W + 8, y + 14);

      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(9.2);
      setText(EMERALD);
      doc.text(c3, marginX + col1W + col2W + 8, y + 14);

      y += rowH;
    });

    y += 14;
  }

  // =========================================================================
  // 10. HIGHLIGHTED KEY TAKEAWAYS (POSITIONED LATER — GOLD HIGHLIGHT BOX)
  // =========================================================================
  if (post.keyTakeaways && post.keyTakeaways.length > 0) {
    const padX = 16;
    const innerW = contentW - padX * 2 - 24;
    const itemsPrepared = post.keyTakeaways.map((item) => {
      doc.setFont(pdfFont, 'bold');
      doc.setFontSize(10.5);
      return doc.splitTextToSize(sanitizePdfText(item), innerW) as string[];
    });

    const boxHeaderH = 34;
    const itemsH = itemsPrepared.reduce(
      (sum, lines) => sum + Math.max(20, lines.length * 14.8) + 10,
      0
    );
    const totalBoxH = boxHeaderH + itemsH + 14;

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
    doc.text('HIGHLIGHTED KEY TAKEAWAYS  |  WORTH KEEPING', marginX + padX, y + 14);

    doc.setFont(pdfFont, 'italic');
    doc.setFontSize(9.5);
    setText([226, 232, 240]);
    doc.text(
      'Essential principles distilled from the field story and supportive steps above.',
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

    y += totalBoxH + 14;
  }

  // =========================================================================
  // 11. A QUIET QUESTION TO SIT WITH & READER Q&A
  // =========================================================================
  if (post.introspectiveQuestion) {
    drawCalloutCard(
      'A Quiet Question to Sit With',
      [
        { text: `"${post.introspectiveQuestion}"`, bold: true, italic: true, color: EMERALD },
        {
          text: 'Notice your first calm instinct. One gentle shift often brings welcome relief to everyone.',
          color: BODY_TEXT,
        },
      ],
      EMERALD_SOFT,
      EMERALD,
      [182, 216, 204],
      EMERALD
    );
  }

  if (post.faqItems && post.faqItems.length > 0) {
    drawSectionHeading(
      'Reader Questions & Practical Answers',
      'Common Questions When Applying This Shift',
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
  // 12. CLOSING NOTE & CONTACT STRIP
  // =========================================================================
  const closingText = sanitizePdfText(
    post.tulcSolutionCallout ||
      'Want a calm partner to help embed these operating rhythms with your team? Reach out whenever the timing feels right.'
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
  doc.text('THE UNBOUNDED LEADERSHIP CO.  |  IMPLEMENTATION SUPPORT', marginX + 14, y + 18);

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
