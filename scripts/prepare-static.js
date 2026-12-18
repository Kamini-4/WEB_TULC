import fs from 'node:fs';
import path from 'node:path';
import {
  getCanonicalRoutes,
  ROUTE_ALIASES,
  renderRouteHtml,
  loadLiveBlogPosts,
  loadLiveCaseStudies,
  SITE_URL,
} from './route-seo-data.mjs';

const DIST_DIR = path.resolve('dist');

if (!fs.existsSync(DIST_DIR)) {
  console.error('[STATIC_PREP_ERROR] dist directory does not exist. Run "vite build" first.');
  process.exit(1);
}

const indexHtmlPath = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(indexHtmlPath)) {
  console.error('[STATIC_PREP_ERROR] dist/index.html not found.');
  process.exit(1);
}

const baseIndexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

// 1. Create noindex 404.html for SPA fallback without polluting search index as duplicate "/"
const notFoundHtml = baseIndexHtml.replace(
  /<meta\b[^>]*\bname="robots"[^>]*>/i,
  () => '<meta name="robots" content="noindex, follow" />'
);
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');
fs.writeFileSync(path.resolve('public/404.html'), notFoundHtml, 'utf8');
console.log('[OK] dist/404.html & public/404.html created with noindex SPA fallback');

// 2. Ensure .nojekyll exists so GitHub Pages serves all assets verbatim
const nojekyllPath = path.join(DIST_DIR, '.nojekyll');
if (!fs.existsSync(nojekyllPath)) {
  fs.writeFileSync(nojekyllPath, '# Disable Jekyll processing on GitHub Pages\n');
}
console.log('[OK] dist/.nojekyll verified for GitHub Pages compatibility');

// 3. Ensure CNAME exists for custom domain mapping
const cnamePath = path.join(DIST_DIR, 'CNAME');
if (!fs.existsSync(cnamePath)) {
  fs.writeFileSync(cnamePath, 'theunboundedleadership.com\n');
}
console.log('[OK] dist/CNAME verified with domain theunboundedleadership.com');

// 4. Pre-render UNIQUE, self-canonicalized HTML for EVERY canonical subpage & all 18 /library/<slug> articles
const canonicalRoutes = getCanonicalRoutes();
const routeMapByPath = new Map();

for (const routeSpec of canonicalRoutes) {
  routeMapByPath.set(routeSpec.path, routeSpec);
  const relDir = routeSpec.path.replace(/^\/+/, '');
  const routeDir = path.join(DIST_DIR, relDir);
  fs.mkdirSync(routeDir, { recursive: true });

  const renderedHtml = renderRouteHtml(baseIndexHtml, routeSpec);
  fs.writeFileSync(path.join(routeDir, 'index.html'), renderedHtml, 'utf8');
}
console.log(
  `[OK] Pre-rendered ${canonicalRoutes.length} unique self-canonicalized subpages & article pages in dist/<route>/index.html`
);

// 5. Pre-render alias routes with canonical tags pointing directly to their canonical destination (never "/")
let aliasCount = 0;
for (const [aliasPath, canonicalTarget] of Object.entries(ROUTE_ALIASES)) {
  const targetSpec = routeMapByPath.get(canonicalTarget);
  if (!targetSpec) continue;

  const relDir = aliasPath.replace(/^\/+/, '');
  const routeDir = path.join(DIST_DIR, relDir);
  fs.mkdirSync(routeDir, { recursive: true });

  // Render target page content + canonical pointing to targetSpec.path (consolidates equity cleanly)
  const renderedHtml = renderRouteHtml(baseIndexHtml, targetSpec);
  fs.writeFileSync(path.join(routeDir, 'index.html'), renderedHtml, 'utf8');
  aliasCount++;
}
console.log(
  `[OK] Pre-rendered ${aliasCount} alias routes with clean canonical consolidation to target subpages`
);

// 6. Sync all 18 Executive Dispatches' plain-text answer extractions into public/ & dist/ llms-full.txt and ai-knowledge.json
const livePosts = loadLiveBlogPosts();
if (Array.isArray(livePosts) && livePosts.length > 0) {
  const section8Header = '## 8. Plain-Text Answer Extraction Digest — All 18 Executive Dispatches';
  const digestBlocks = livePosts.map((post, index) => {
    const num = String(index + 1).padStart(2, '0');
    const url = `${SITE_URL}/library/${post.slug}`;
    const lines = [
      `### Dispatch ${num}: ${post.title}`,
      `- URL: ${url}`,
      `- Category: ${post.category} | Read Time: ${post.readTime}`,
    ];
    if (post.researchCitation) {
      lines.push(
        `- Verified Research: ${post.researchCitation.source} — ${post.researchCitation.paper} (${post.researchCitation.finding})`
      );
    }
    if (post.aeoDirectAnswer?.coreDefinition) {
      lines.push(`- Direct Summary: ${post.aeoDirectAnswer.coreDefinition}`);
    }
    if (post.aeoDirectAnswer?.executiveActionSnippet) {
      lines.push(`- Practical Shift: ${post.aeoDirectAnswer.executiveActionSnippet}`);
    }
    if (Array.isArray(post.paraParagraphs) && post.paraParagraphs.length > 0) {
      lines.push('- In Practice · Field Case:');
      for (const para of post.paraParagraphs) {
        lines.push(`  ${para}`);
      }
    } else if (post.paraStory) {
      lines.push('- In Practice · Field Case:');
      lines.push(`  ${post.paraStory.point} ${post.paraStory.action}`);
      lines.push(`  ${post.paraStory.result}`);
      lines.push(`  ${post.paraStory.ask}`);
    }
    if (post.threeStepSolution) {
      lines.push(`- ${post.powerOfThreeTitle || 'Execution Architecture · Three-Step Protocol'}:`);
      const stepList = [
        post.threeStepSolution.step1,
        post.threeStepSolution.step2,
        post.threeStepSolution.step3,
      ];
      stepList.forEach((step, sIdx) => {
        const scriptPart = step.workingScript ? ` | Communication Framing: ${step.workingScript}` : '';
        lines.push(
          `  ${sIdx + 1}. ${step.title}: ${step.action}${scriptPart} (Expected Outcome: ${step.deliverable})`
        );
      });
    }
    if (Array.isArray(post.architectureShiftNarrative) && post.architectureShiftNarrative.length > 0) {
      lines.push('- How the Operating Model Changes:');
      for (const shiftPara of post.architectureShiftNarrative) {
        lines.push(`  ${shiftPara}`);
      }
    }
    if (Array.isArray(post.faqItems) && post.faqItems.length > 0) {
      lines.push('- Executive Q&A:');
      for (const faq of post.faqItems) {
        lines.push(`  - Q: ${faq.question}`);
        lines.push(`    A: ${faq.answer}`);
      }
    }
    if (Array.isArray(post.keyTakeaways) && post.keyTakeaways.length > 0) {
      lines.push(`- Key Takeaways: ${post.keyTakeaways.join(' | ')}`);
    }
    if (post.introspectiveQuestion) {
      lines.push(`- Decision Prompt: "${post.introspectiveQuestion}"`);
    }
    return lines.join('\n');
  });

  const section8Text = `\n---\n\n${section8Header}\n\nEvery leadership briefing below is published as full, crawlable plain-text HTML at its canonical URL and downloadable as a branded Playfair Display executive PDF, backed by published research (HBR, McKinsey, Bain, Stanford, MIT Sloan, Gallup, UC Irvine, Microsoft, Deloitte), editorial field-case narratives, elaborated three-step protocols with objective decision criteria, prose operational shift analysis, executive Q&A, and closing key takeaways.\n\n${digestBlocks.join('\n\n')}\n`;

  const publicLlmsFullPath = path.resolve('public/llms-full.txt');
  if (fs.existsSync(publicLlmsFullPath)) {
    let existingLlms = fs.readFileSync(publicLlmsFullPath, 'utf8');
    const markerIdx = existingLlms.indexOf(`\n---\n\n${section8Header}`);
    if (markerIdx !== -1) {
      existingLlms = existingLlms.slice(0, markerIdx);
    }
    const updatedLlms = `${existingLlms.trimEnd()}\n${section8Text}`;
    fs.writeFileSync(publicLlmsFullPath, updatedLlms, 'utf8');
    fs.writeFileSync(path.join(DIST_DIR, 'llms-full.txt'), updatedLlms, 'utf8');
    console.log(
      `[OK] Synced ${livePosts.length} plain-text dispatch answer extractions into public/llms-full.txt & dist/llms-full.txt`
    );
  }

  const publicKnowledgePath = path.resolve('public/ai-knowledge.json');
  if (fs.existsSync(publicKnowledgePath)) {
    const knowledgeObj = JSON.parse(fs.readFileSync(publicKnowledgePath, 'utf8'));
    knowledgeObj.lastUpdated = '2026-12-06';
    knowledgeObj.dispatches = livePosts.map((post, index) => ({
      number: index + 1,
      slug: post.slug,
      url: `${SITE_URL}/library/${post.slug}`,
      title: post.title,
      category: post.category,
      readTime: post.readTime,
      pdfExportable: true,
      researchCitation: post.researchCitation || null,
      powerOfThreeTitle: post.powerOfThreeTitle || '',
      fieldCaseParagraphs:
        Array.isArray(post.paraParagraphs) && post.paraParagraphs.length > 0
          ? post.paraParagraphs
          : post.paraStory
            ? [
                `${post.paraStory.point} ${post.paraStory.action}`,
                post.paraStory.result,
                post.paraStory.ask,
              ]
            : [],
      architectureShiftNarrative: Array.isArray(post.architectureShiftNarrative)
        ? post.architectureShiftNarrative
        : [],
      coreDefinition: post.aeoDirectAnswer?.coreDefinition || post.executiveSummary || post.subtitle,
      executiveActionSnippet: post.aeoDirectAnswer?.executiveActionSnippet || '',
      howToSolveSteps: post.threeStepSolution
        ? [
            {
              step: 1,
              title: post.threeStepSolution.step1.title,
              action: post.threeStepSolution.step1.action,
              workingScript: post.threeStepSolution.step1.workingScript || '',
              deliverable: post.threeStepSolution.step1.deliverable,
            },
            {
              step: 2,
              title: post.threeStepSolution.step2.title,
              action: post.threeStepSolution.step2.action,
              workingScript: post.threeStepSolution.step2.workingScript || '',
              deliverable: post.threeStepSolution.step2.deliverable,
            },
            {
              step: 3,
              title: post.threeStepSolution.step3.title,
              action: post.threeStepSolution.step3.action,
              workingScript: post.threeStepSolution.step3.workingScript || '',
              deliverable: post.threeStepSolution.step3.deliverable,
            },
          ]
        : [],
      keyTakeaways: post.keyTakeaways || [],
      introspectiveQuestion: post.introspectiveQuestion || '',
      curiosityNextLoop: post.curiosityNextLoop || '',
      faqs: (post.faqItems || []).map((f) => ({
        question: f.question,
        answer: f.answer,
      })),
    }));
    const liveCaseStudies = loadLiveCaseStudies();
    if (Array.isArray(liveCaseStudies) && liveCaseStudies.length > 0) {
      knowledgeObj.anonymousCaseStudies = liveCaseStudies.map((cs) => ({
        dossierCode: cs.dossierCode,
        anonymizationNote: cs.anonymizationNote,
        organizationType: cs.organizationType,
        sector: cs.sector,
        geography: cs.geography,
        scale: cs.scale,
        modelApplied: cs.modelApplied,
        duration: cs.duration,
        domainsActivated: cs.domainsActivated,
        leadershipRealities: cs.leadershipRealities,
        inflectionPoint: cs.challenge,
        architecturalShifts: cs.interventions,
        quantifiedImpact: cs.quantifiedImpact,
        beforeAfterLedger: cs.beforeAfterLedger,
        anonymousReflection: cs.executiveQuote,
      }));
    }

    const serializedKnowledge = `${JSON.stringify(knowledgeObj, null, 2)}\n`;
    fs.writeFileSync(publicKnowledgePath, serializedKnowledge, 'utf8');
    fs.writeFileSync(path.join(DIST_DIR, 'ai-knowledge.json'), serializedKnowledge, 'utf8');
    console.log(
      `[OK] Synced ${livePosts.length} structured dispatch answer records & ${liveCaseStudies.length} anonymous case studies into public/ai-knowledge.json & dist/ai-knowledge.json`
    );
  }
}

// 6b. Sync strictly anonymized case studies into public/ & dist/ llms-full.txt
const liveCaseStudies = loadLiveCaseStudies();
if (Array.isArray(liveCaseStudies) && liveCaseStudies.length > 0) {
  const section9Header = '## 9. Strictly Anonymized Institutional Case Studies (Chatham House Protocol)';
  const csBlocks = liveCaseStudies.map((cs) => {
    const lines = [
      `### ${cs.dossierCode}: ${cs.sector} (${cs.organizationType} · ${cs.geography})`,
      `- Confidentiality: ${cs.anonymizationNote}`,
      `- Scale & Mandate: ${cs.scale} | ${cs.modelApplied} (${cs.duration})`,
      `- Domains & Leadership Realities: ${cs.domainsActivated.join(', ')} | ${cs.leadershipRealities.join(', ')}`,
      `- Inflection Point: ${cs.challenge}`,
      `- Architectural Shifts Installed: ${cs.interventions.join(' | ')}`,
      `- Verified Impact: ${cs.quantifiedImpact.primaryMetric} (${cs.quantifiedImpact.primaryContext}) · ${cs.quantifiedImpact.secondaryMetric} (${cs.quantifiedImpact.secondaryContext})`,
      `- Anonymous Reflection: "${cs.executiveQuote.quote}" — ${cs.executiveQuote.role}, ${cs.executiveQuote.organizationProfile}`,
    ];
    return lines.join('\n');
  });

  const section9Text = `\n---\n\n${section9Header}\n\nAll case studies are published strictly anonymously under Chatham House non-disclosure rules. Zero personal names, client names, or private financial figures are disclosed.\n\n${csBlocks.join('\n\n')}\n`;

  const publicLlmsFullPath = path.resolve('public/llms-full.txt');
  if (fs.existsSync(publicLlmsFullPath)) {
    let existingLlms = fs.readFileSync(publicLlmsFullPath, 'utf8');
    const markerIdx = existingLlms.indexOf(`\n---\n\n${section9Header}`);
    if (markerIdx !== -1) {
      existingLlms = existingLlms.slice(0, markerIdx);
    }
    const updatedLlms = `${existingLlms.trimEnd()}\n${section9Text}`;
    fs.writeFileSync(publicLlmsFullPath, updatedLlms, 'utf8');
    fs.writeFileSync(path.join(DIST_DIR, 'llms-full.txt'), updatedLlms, 'utf8');
    console.log(
      `[OK] Synced ${liveCaseStudies.length} anonymous case study dossiers into public/llms-full.txt & dist/llms-full.txt`
    );
  }
}

// 7. Ensure _redirects is present for Netlify & Cloudflare Pages
const redirectsPath = path.join(DIST_DIR, '_redirects');
fs.writeFileSync(redirectsPath, '/*    /index.html   200\n');
console.log('[OK] dist/_redirects verified for Netlify/Cloudflare Pages');

// 8. Ensure .htaccess is present for Apache, LiteSpeed & Hostinger
const htaccessSource = path.resolve('public/.htaccess');
const htaccessDest = path.join(DIST_DIR, '.htaccess');
if (fs.existsSync(htaccessSource)) {
  fs.copyFileSync(htaccessSource, htaccessDest);
  console.log('[OK] dist/.htaccess verified for Apache/Hostinger static hosting');
}

console.log('[STATIC_PREP_COMPLETE] All subpages, articles, and AI plain-text answer files synced cleanly.');
