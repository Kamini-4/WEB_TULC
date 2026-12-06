import fs from 'node:fs';
import path from 'node:path';
import {
  getCanonicalRoutes,
  ROUTE_ALIASES,
  renderRouteHtml,
  loadLiveBlogPosts,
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
console.log('✔ dist/404.html & public/404.html created with noindex SPA fallback');

// 2. Ensure .nojekyll exists so GitHub Pages serves all assets verbatim
const nojekyllPath = path.join(DIST_DIR, '.nojekyll');
if (!fs.existsSync(nojekyllPath)) {
  fs.writeFileSync(nojekyllPath, '# Disable Jekyll processing on GitHub Pages\n');
}
console.log('✔ dist/.nojekyll verified for GitHub Pages compatibility');

// 3. Ensure CNAME exists for custom domain mapping
const cnamePath = path.join(DIST_DIR, 'CNAME');
if (!fs.existsSync(cnamePath)) {
  fs.writeFileSync(cnamePath, 'theunboundedleadership.com\n');
}
console.log('✔ dist/CNAME verified with domain theunboundedleadership.com');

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
  `✔ Pre-rendered ${canonicalRoutes.length} unique self-canonicalized subpages & article pages in dist/<route>/index.html`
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
  `✔ Pre-rendered ${aliasCount} alias routes with clean canonical consolidation to target subpages`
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
      `- Category: ${post.category} | Read Time: ${post.readTime} | Author: Suchita Sancheti`,
    ];
    if (post.aeoDirectAnswer?.coreDefinition) {
      lines.push(`- Direct Executive Answer: ${post.aeoDirectAnswer.coreDefinition}`);
    }
    if (post.aeoDirectAnswer?.executiveActionSnippet) {
      lines.push(`- Immediate Actionable Protocol: ${post.aeoDirectAnswer.executiveActionSnippet}`);
    }
    if (post.threeStepSolution) {
      lines.push('- How You Can Solve This Yourself (3-Step Playbook):');
      lines.push(
        `  1. ${post.threeStepSolution.step1.title}: ${post.threeStepSolution.step1.action} (Walk away with: ${post.threeStepSolution.step1.deliverable})`
      );
      lines.push(
        `  2. ${post.threeStepSolution.step2.title}: ${post.threeStepSolution.step2.action} (Walk away with: ${post.threeStepSolution.step2.deliverable})`
      );
      lines.push(
        `  3. ${post.threeStepSolution.step3.title}: ${post.threeStepSolution.step3.action} (Walk away with: ${post.threeStepSolution.step3.deliverable})`
      );
    }
    if (Array.isArray(post.keyTakeaways) && post.keyTakeaways.length > 0) {
      lines.push(`- Key Takeaways: ${post.keyTakeaways.join(' | ')}`);
    }
    if (post.introspectiveQuestion) {
      lines.push(`- Introspective Leadership Question: "${post.introspectiveQuestion}"`);
    }
    if (Array.isArray(post.faqItems) && post.faqItems.length > 0) {
      lines.push('- Dispatch FAQs:');
      for (const faq of post.faqItems) {
        lines.push(`  - Q: ${faq.question}`);
        lines.push(`    A: ${faq.answer}`);
      }
    }
    return lines.join('\n');
  });

  const section8Text = `\n---\n\n${section8Header}\n\nEvery executive dispatch below is published as full, crawlable plain-text HTML at its canonical URL, complete with practical self-implementation steps, empirical tables, architecture blueprints, and reader Q&A.\n\n${digestBlocks.join('\n\n')}\n`;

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
      `✔ Synced ${livePosts.length} plain-text dispatch answer extractions into public/llms-full.txt & dist/llms-full.txt`
    );
  }

  const publicKnowledgePath = path.resolve('public/ai-knowledge.json');
  if (fs.existsSync(publicKnowledgePath)) {
    const knowledgeObj = JSON.parse(fs.readFileSync(publicKnowledgePath, 'utf8'));
    knowledgeObj.lastUpdated = '2026-12-04';
    knowledgeObj.dispatches = livePosts.map((post, index) => ({
      number: index + 1,
      slug: post.slug,
      url: `${SITE_URL}/library/${post.slug}`,
      title: post.title,
      category: post.category,
      readTime: post.readTime,
      coreDefinition: post.aeoDirectAnswer?.coreDefinition || post.executiveSummary || post.subtitle,
      executiveActionSnippet: post.aeoDirectAnswer?.executiveActionSnippet || '',
      howToSolveSteps: post.threeStepSolution
        ? [
            {
              step: 1,
              title: post.threeStepSolution.step1.title,
              action: post.threeStepSolution.step1.action,
              deliverable: post.threeStepSolution.step1.deliverable,
            },
            {
              step: 2,
              title: post.threeStepSolution.step2.title,
              action: post.threeStepSolution.step2.action,
              deliverable: post.threeStepSolution.step2.deliverable,
            },
            {
              step: 3,
              title: post.threeStepSolution.step3.title,
              action: post.threeStepSolution.step3.action,
              deliverable: post.threeStepSolution.step3.deliverable,
            },
          ]
        : [],
      keyTakeaways: post.keyTakeaways || [],
      introspectiveQuestion: post.introspectiveQuestion || '',
      faqs: (post.faqItems || []).map((f) => ({
        question: f.question,
        answer: f.answer,
      })),
    }));
    const serializedKnowledge = `${JSON.stringify(knowledgeObj, null, 2)}\n`;
    fs.writeFileSync(publicKnowledgePath, serializedKnowledge, 'utf8');
    fs.writeFileSync(path.join(DIST_DIR, 'ai-knowledge.json'), serializedKnowledge, 'utf8');
    console.log(
      `✔ Synced ${livePosts.length} structured dispatch answer records into public/ai-knowledge.json & dist/ai-knowledge.json`
    );
  }
}

// 7. Ensure _redirects is present for Netlify & Cloudflare Pages
const redirectsPath = path.join(DIST_DIR, '_redirects');
fs.writeFileSync(redirectsPath, '/*    /index.html   200\n');
console.log('✔ dist/_redirects verified for Netlify/Cloudflare Pages');

// 8. Ensure .htaccess is present for Apache, LiteSpeed & Hostinger
const htaccessSource = path.resolve('public/.htaccess');
const htaccessDest = path.join(DIST_DIR, '.htaccess');
if (fs.existsSync(htaccessSource)) {
  fs.copyFileSync(htaccessSource, htaccessDest);
  console.log('✔ dist/.htaccess verified for Apache/Hostinger static hosting');
}

console.log('[STATIC_PREP_COMPLETE] All subpages, articles, and AI plain-text answer files synced cleanly.');
