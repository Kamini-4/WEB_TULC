import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

export const SITE_URL = 'https://theunboundedleadership.com';
export const DEFAULT_IMAGE = `${SITE_URL}/assets/tulc-gold-navy-crest.jpg`;
export const LAST_MODIFIED_ISO = '2026-12-06T00:00:00+00:00';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripInlineMarkdown(str) {
  return String(str || '').replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1');
}

let cachedBlogPosts = null;
let cachedFaqItems = null;
let cachedCaseStudies = null;

/**
 * Loads the live BLOG_POSTS array directly from src/data/blogData.ts + blogInsights.ts
 * using TypeScript's transpiler so pre-rendered article pages never drift from the live React app.
 */
export function loadLiveBlogPosts() {
  if (cachedBlogPosts) return cachedBlogPosts;

  try {
    const require = createRequire(import.meta.url);
    const ts = require('typescript');

    const transpileFile = (relPath) => {
      const fullPath = path.resolve(relPath);
      const src = fs.readFileSync(fullPath, 'utf8');
      return ts.transpileModule(src, {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2020,
        },
      }).outputText;
    };

    const runMod = (jsCode, reqFn) => {
      const mod = { exports: {} };
      new Function('exports', 'require', 'module', jsCode)(mod.exports, reqFn, mod);
      return mod.exports;
    };

    const insightsExports = runMod(transpileFile('src/data/blogInsights.ts'), () => {
      throw new Error('Unexpected import in blogInsights.ts');
    });
    const part1Exports = runMod(transpileFile('src/data/dispatchesPart1.ts'), () => {
      throw new Error('Unexpected import in dispatchesPart1.ts');
    });
    const part2Exports = runMod(transpileFile('src/data/dispatchesPart2.ts'), () => {
      throw new Error('Unexpected import in dispatchesPart2.ts');
    });
    const guidesPart1Exports = runMod(transpileFile('src/data/dispatchGuidesPart1.ts'), () => {
      throw new Error('Unexpected import in dispatchGuidesPart1.ts');
    });
    const guidesPart2Exports = runMod(transpileFile('src/data/dispatchGuidesPart2.ts'), () => {
      throw new Error('Unexpected import in dispatchGuidesPart2.ts');
    });

    const blogExports = runMod(transpileFile('src/data/blogData.ts'), (specifier) => {
      if (specifier === './blogInsights') return insightsExports;
      if (specifier === './dispatchesPart1') return part1Exports;
      if (specifier === './dispatchesPart2') return part2Exports;
      if (specifier === './dispatchGuidesPart1') return guidesPart1Exports;
      if (specifier === './dispatchGuidesPart2') return guidesPart2Exports;
      throw new Error(`Unexpected import in blogData.ts: ${specifier}`);
    });

    cachedBlogPosts = Array.isArray(blogExports.BLOG_POSTS) ? blogExports.BLOG_POSTS : [];
    return cachedBlogPosts;
  } catch (err) {
    console.warn('[SEO_PRERENDER_WARN] Failed to load live blogData.ts:', err.message);
    return [];
  }
}

/**
 * Loads all 27 live FAQ items directly from src/data/faqData.ts so /faq static HTML
 * and FAQPage JSON-LD always contain 100% of verified institutional answers.
 */
export function loadLiveFaqItems() {
  if (cachedFaqItems) return cachedFaqItems;

  try {
    const require = createRequire(import.meta.url);
    const ts = require('typescript');

    const faqPath = path.resolve('src/data/faqData.ts');
    const faqSrc = fs.readFileSync(faqPath, 'utf8');

    const faqJs = ts.transpileModule(faqSrc, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
      },
    }).outputText;

    const faqMod = { exports: {} };
    new Function('exports', 'module', faqJs)(faqMod.exports, faqMod);

    cachedFaqItems = Array.isArray(faqMod.exports.FAQ_ITEMS) ? faqMod.exports.FAQ_ITEMS : [];
    return cachedFaqItems;
  } catch (err) {
    console.warn('[SEO_PRERENDER_WARN] Failed to load live faqData.ts:', err.message);
    return [];
  }
}

/**
 * Loads all live strictly anonymized case studies directly from src/data/caseStudiesData.ts
 * so /case-studies static HTML and AI discovery files stay 100% synchronized and redacted.
 */
export function loadLiveCaseStudies() {
  if (cachedCaseStudies) return cachedCaseStudies;

  try {
    const require = createRequire(import.meta.url);
    const ts = require('typescript');

    const csPath = path.resolve('src/data/caseStudiesData.ts');
    const csSrc = fs.readFileSync(csPath, 'utf8');

    const csJs = ts.transpileModule(csSrc, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
      },
    }).outputText;

    const csMod = { exports: {} };
    new Function('exports', 'module', csJs)(csMod.exports, csMod);

    cachedCaseStudies = Array.isArray(csMod.exports.ANONYMOUS_CASE_STUDIES)
      ? csMod.exports.ANONYMOUS_CASE_STUDIES
      : [];
    return cachedCaseStudies;
  } catch (err) {
    console.warn('[SEO_PRERENDER_WARN] Failed to load live caseStudiesData.ts:', err.message);
    return [];
  }
}

const SHARED_NAV_HTML = `
      <header style="position: sticky; top: 0; z-index: 50; background: #f8f6f0; border-bottom: 1px solid rgba(229,222,207,0.88); color: #17181c;">
        <div style="max-width: 1440px; margin: 0 auto; padding: 0 1.25rem; height: 68px; display: flex; align-items: center; justify-content: space-between; gap: 1rem;">
          <a href="/" style="display: flex; align-items: center; gap: 0.75rem; color: #17181c; text-decoration: none; font-weight: 700; font-family: 'Playfair Display', Georgia, serif; font-size: 1rem;">
            <img
              src="/assets/tulc-gold-navy-crest.webp"
              alt="The Unbounded Leadership Co."
              width="48"
              height="36"
              style="height: 36px; width: auto; border-radius: 3px; border: 1px solid rgba(157,123,56,0.7); background: #0a1122; padding: 2px; object-fit: contain;"
            />
            <span>The Unbounded Leadership Co.</span>
          </a>
          <nav aria-label="Main Navigation" style="display: flex; gap: 1.25rem; flex-wrap: wrap; align-items: center; font-size: 0.875rem; font-weight: 600;">
            <a href="/" style="color: #484b54; text-decoration: none;">Overview</a>
            <a href="/assessment" style="color: #484b54; text-decoration: none;">Assessment &amp; Model</a>
            <a href="/case-studies" style="color: #484b54; text-decoration: none;">Case Studies</a>
            <a href="/services" style="color: #484b54; text-decoration: none;">Services</a>
            <a href="/contact" style="color: #484b54; text-decoration: none;">Contact</a>
            <a href="/portal" style="color: #17181c; background: #faf6ee; border: 1px solid rgba(157,123,56,0.6); padding: 0.45rem 0.75rem; border-radius: 3px; text-decoration: none; font-family: monospace; font-size: 0.75rem; font-weight: 700; text-transform: uppercase;">Portal</a>
            <a href="/assessment" style="color: #f8f6f0; background: #17181c; border: 1px solid rgba(157,123,56,0.4); padding: 0.5rem 0.9rem; border-radius: 3px; text-decoration: none; font-size: 0.75rem; font-weight: 700; text-transform: uppercase;">60-Sec Assessment</a>
          </nav>
        </div>
        <div style="background: linear-gradient(to right, #0d1526, #101e33, #0d1526); border-bottom: 1px solid rgba(212,175,55,0.3); padding: 0.65rem 1.25rem; color: #f8f6f0; font-size: 0.8rem;">
          <div style="max-width: 1440px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem;">
            <a href="/" style="color: #ebd071; text-decoration: none; font-weight: 700;">&larr; Back to Overview</a>
            <div style="display: flex; gap: 1rem; flex-wrap: wrap; font-family: monospace; font-size: 0.75rem; color: #cbd5e1;">
              <span>Phone: <a href="tel:+919325346704" style="color: #ebd071; font-weight: bold;">+91 9325346704</a></span>
              <span>Email: <a href="mailto:suchita@theunboundedleadership.com" style="color: #ebd071; font-weight: bold;">suchita@theunboundedleadership.com</a></span>
            </div>
          </div>
        </div>
      </header>`;

const SHARED_FOOTER_HTML = `
      <footer style="padding: 2.5rem 1.5rem; background: #0f1014; color: #c8c2b6; border-top: 2px solid #d4af37; font-size: 0.85rem;">
        <div style="display: flex; gap: 1.25rem; flex-wrap: wrap; margin-bottom: 1rem;">
          <a href="/" style="color: #d4af37;">Home</a>
          <a href="/assessment" style="color: #d4af37;">60-Sec Assessment</a>
          <a href="/domains" style="color: #d4af37;">5-Domain Model</a>
          <a href="/services" style="color: #d4af37;">Services</a>
          <a href="/shop" style="color: #d4af37;">Toolkits</a>
          <a href="/case-studies" style="color: #d4af37;">Case Studies</a>
          <a href="/comparison" style="color: #d4af37;">Comparison Ledger</a>
          <a href="/briefing" style="color: #d4af37;">Briefing</a>
          <a href="/library" style="color: #d4af37;">Insights</a>
          <a href="/about" style="color: #d4af37;">About</a>
          <a href="/faq" style="color: #d4af37;">FAQ (27 Q&amp;As)</a>
          <a href="/booking" style="color: #d4af37;">Booking</a>
          <a href="/contact" style="color: #d4af37;">Contact</a>
          <a href="/privacy" style="color: #d4af37;">Privacy Policy</a>
        </div>
        <p>© 2026 The Unbounded Leadership Co. Founded by Suchita Sancheti. All rights reserved.</p>
      </footer>`;

const VISION_MISSION_HTML = `
          <section style="margin-top: 2rem; margin-bottom: 2rem;">
            <h2>Executive Vision, Mission &amp; Governance Philosophy</h2>
            <h3>Our Executive Vision — Perpetual Autonomy</h3>
            <p><strong>Enterprises Operating Beyond Founder Dependency.</strong> "A business world where great enterprises outlive the mortal stamina of their founders, executing with autonomous precision and moral gravity in perpetuity."</p>
            <h3>Our Executive Mission — 90-Day Mandate</h3>
            <p><strong>Permanent Founder Decoupling Within 90 Days.</strong> "To systematically liberate visionary builders from daily operational drag by codifying executive decision boundaries into an autonomous operating architecture that endures."</p>
            <h3>The Governance Philosophy: Systems Engineering Meets Stewardship</h3>
            <ol style="padding-left: 1.5rem;">
              <li><strong>Architectural Rigor (Suchita Sancheti):</strong> Treating the leadership operating system as an engineering substrate. If an enterprise requires the founder's daily intervention to function, its architecture has simply been outgrown. We replace tacit instincts with invariant protocols.</li>
              <li><strong>Executive Stewardship &amp; Governance Psychology:</strong> Aligning founder psychology with board governance. Decoupling requires intentional transition — shifting from tactical identity into high-altitude stewardship and compounding enterprise valuation.</li>
            </ol>
            <h3>Verified Institutional Metrics</h3>
            <ul>
              <li><strong>90 Days:</strong> Strict Runway with definitive Day-90 exit date</li>
              <li><strong>20+ Hrs:</strong> Weekly strategic founder bandwidth reclaimed</li>
              <li><strong>30%+ Bump:</strong> Enterprise valuation multiple expansion by removing key-person risk</li>
              <li><strong>100.00%:</strong> Client IP owned forever (custom playbooks, delegation charters, and SOPs)</li>
            </ul>
          </section>`;

const COMPARISON_TABLE_HTML = `
          <section id="comparison" style="margin-top: 2rem; margin-bottom: 2rem;">
            <h2>The Executive Decoupling Ledger: The Unbounded Leadership Co. vs. Traditional Advisory Firms</h2>
            <table style="width: 100%; border-collapse: collapse; margin-top: 1rem; text-align: left;">
              <caption style="text-align: left; font-weight: bold; margin-bottom: 0.5rem;">Side-by-side comparison of The Unbounded Leadership Co. (Suchita Sancheti) versus traditional consulting firms and executive coaches across five strategic dimensions.</caption>
              <thead>
                <tr style="border-bottom: 2px solid #0f1c2e; background: #f0eade;">
                  <th scope="col" style="padding: 0.75rem;">Strategic Dimension</th>
                  <th scope="col" style="padding: 0.75rem;">Other Advisory Firms &amp; Coaches</th>
                  <th scope="col" style="padding: 0.75rem;">The Unbounded Leadership Co. (Suchita Sancheti)</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom: 1px solid #d8cebe;">
                  <th scope="row" style="padding: 0.75rem;">Primary Deliverable &amp; Outcome</th>
                  <td style="padding: 0.75rem;"><strong>200-Slide Deck &amp; Theory:</strong> Unimplemented advice; you stay trapped in the daily firefighting machinery.</td>
                  <td style="padding: 0.75rem;"><strong>Codified Decoupled OS in 90 Days:</strong> Autonomous infrastructure installed directly into your team with strict exit date.</td>
                </tr>
                <tr style="border-bottom: 1px solid #d8cebe;">
                  <th scope="row" style="padding: 0.75rem;">Your Weekly Operational Drag</th>
                  <td style="padding: 0.75rem;"><strong>+6–10 hrs/wk Added Overhead:</strong> More status check-ins and homework that add work just managing the consultants.</td>
                  <td style="padding: 0.75rem;"><strong>Reclaims 20+ Hours Every Week:</strong> Dismantles 70% of consensus meetings with 14-day asynchronous execution loops.</td>
                </tr>
                <tr style="border-bottom: 1px solid #d8cebe;">
                  <th scope="row" style="padding: 0.75rem;">Enterprise Valuation Impact</th>
                  <td style="padding: 0.75rem;"><strong>Zero Multiple Impact:</strong> Acquirers and PE still penalize valuation due to heavy key-person dependency.</td>
                  <td style="padding: 0.75rem;"><strong>30%–100%+ Multiple Expansion:</strong> Eliminates founder dependency, unlocking institutional-grade capital and top-quartile exit valuation.</td>
                </tr>
                <tr style="border-bottom: 1px solid #d8cebe;">
                  <th scope="row" style="padding: 0.75rem;">Engagement Runway &amp; Dependency</th>
                  <td style="padding: 0.75rem;"><strong>Indefinite &amp; Open-Ended:</strong> Incentivized to stay forever by billing hourly or monthly without finishing.</td>
                  <td style="padding: 0.75rem;"><strong>Strict 90 Days With Exit Date:</strong> We build your self-running system, train your leads, and exit completely.</td>
                </tr>
                <tr style="border-bottom: 1px solid #d8cebe;">
                  <th scope="row" style="padding: 0.75rem;">Who Sits In Your Boardroom</th>
                  <td style="padding: 0.75rem;"><strong>Junior Analysts &amp; Associates:</strong> Sold by senior partners, but handed off to inexperienced recent graduates.</td>
                  <td style="padding: 0.75rem;"><strong>Founder Suchita Sancheti Directly:</strong> Zero juniors. Direct 1-on-1 strategic immersion with proven enterprise architect.</td>
                </tr>
              </tbody>
            </table>
          </section>`;

function wrapPageBody(mainInnerHtml) {
  return `${SHARED_NAV_HTML}
      <main style="padding: 2.5rem 1.5rem; max-width: 1200px; margin: 0 auto; line-height: 1.7; color: #17181c;">
        ${mainInnerHtml}
      </main>
${SHARED_FOOTER_HTML}`;
}

function buildBreadcrumbSchema(canonicalPath, pageName, parent) {
  const items = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
  ];
  if (parent) {
    items.push({ '@type': 'ListItem', position: 2, name: parent.name, item: `${SITE_URL}${parent.path}` });
    items.push({ '@type': 'ListItem', position: 3, name: pageName, item: `${SITE_URL}${canonicalPath}` });
  } else {
    items.push({ '@type': 'ListItem', position: 2, name: pageName, item: `${SITE_URL}${canonicalPath}` });
  }
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items,
  };
}

/**
 * Primary canonical route definitions (every subpage in sitemap.xml).
 */
export function getCanonicalRoutes() {
  const posts = loadLiveBlogPosts();
  const faqItems = loadLiveFaqItems();
  const caseStudies = loadLiveCaseStudies();

  const caseStudyRowsHtml = caseStudies
    .map(
      (cs) => `
              <tr style="border-bottom: 1px solid #d8cebe;">
                <th scope="row" style="padding: 0.65rem;">${escapeHtml(cs.dossierCode)} · ${escapeHtml(cs.sector)} (${escapeHtml(cs.organizationType)} · ${escapeHtml(cs.geography)})</th>
                <td style="padding: 0.65rem;">${escapeHtml(cs.modelApplied)}</td>
                <td style="padding: 0.65rem;"><strong>${escapeHtml(cs.quantifiedImpact.primaryMetric)}</strong> ${escapeHtml(cs.quantifiedImpact.primaryContext)}</td>
                <td style="padding: 0.65rem;"><strong>${escapeHtml(cs.quantifiedImpact.secondaryMetric)}</strong> ${escapeHtml(cs.quantifiedImpact.secondaryContext)}</td>
              </tr>`
    )
    .join('');

  const caseStudySectionsHtml = caseStudies
    .map(
      (cs) => `
          <section style="margin-bottom: 1.75rem; padding: 1.25rem; border: 1px solid #dfd7c8; border-left: 4px solid #0f1c2e; background: #ffffff;">
            <p style="font-size: 0.8rem; color: #9d7b38; font-weight: bold; margin: 0 0 0.25rem 0;">${escapeHtml(cs.dossierCode)} · Strictly Anonymous (Identity Protected Under NDA) · ${escapeHtml(cs.geography)} · ${escapeHtml(cs.scale)}</p>
            <h2 style="margin: 0 0 0.5rem 0;">${escapeHtml(cs.sector)} — ${escapeHtml(cs.organizationType)}</h2>
            <p><strong>Mandate Track:</strong> ${escapeHtml(cs.modelApplied)} (${escapeHtml(cs.duration)}) | <strong>Leadership Realities:</strong> ${escapeHtml(cs.leadershipRealities.join(', '))}</p>
            <p><strong>Inflection Point:</strong> ${escapeHtml(cs.challenge)}</p>
            <p><strong>Architectural Shifts Installed:</strong> ${escapeHtml(cs.interventions.join('; '))}.</p>
            <blockquote>"${escapeHtml(cs.executiveQuote.quote)}" — ${escapeHtml(cs.executiveQuote.role)}, ${escapeHtml(cs.executiveQuote.organizationProfile)}</blockquote>
          </section>`
    )
    .join('');

  const libraryLinksHtml = posts
    .map(
      (p) => `
            <li style="margin-bottom: 1rem;">
              <h3 style="margin: 0 0 0.25rem 0; font-size: 1.15rem;">
                <a href="/library/${escapeHtml(p.slug)}" style="color: #17181c; text-decoration: underline;">${escapeHtml(p.title)}</a>
              </h3>
              <p style="margin: 0; font-size: 0.95rem; color: #4e5159;">
                <strong>${escapeHtml(p.category)}</strong> (${escapeHtml(p.readTime)}) — ${escapeHtml(p.executiveSummary || p.subtitle)}
              </p>
            </li>`
    )
    .join('');

  const allFaqsHtml = faqItems
    .map(
      (faq) => `
            <article id="${escapeHtml(faq.id)}" itemscope itemprop="mainEntity" itemtype="https://schema.org/Question" style="margin-bottom: 1.25rem; padding: 1rem 1.25rem; border: 1px solid #dfd7c8; border-left: 4px solid #0f1c2e; background: #ffffff;">
              <p style="font-size: 0.8rem; color: #9d7b38; font-weight: bold; margin: 0 0 0.25rem 0;">
                Question ${escapeHtml(faq.number)} · ${escapeHtml(faq.categoryLabel)}
              </p>
              <details open>
                <summary style="cursor: pointer; list-style: none;">
                  <h2 itemprop="name" style="font-size: 1.15rem; margin: 0 0 0.5rem 0; color: #0f1c2e; display: inline;">${escapeHtml(faq.question)}</h2>
                </summary>
                <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer" style="margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px solid #efe9dc;">
                  <p itemprop="text" class="faq-answer-text" style="margin: 0; color: #2b2f38;">${escapeHtml(faq.answer)}</p>
                </div>
              </details>
            </article>`
    )
    .join('');

  const primaryPages = [
    {
      path: '/assessment',
      name: '60-Second Executive Dependency Assessment',
      title: '60-Second Executive Dependency Assessment | The Unbounded Leadership Co.',
      description:
        'Take the free 60-second Executive Dependency Assessment by Suchita Sancheti. Score autonomy 0-100 across 5 domains and today\'s 6 leadership realities (AI judgment, influence without rank, quiet burnout, fragile trust, stalled pipelines, regenerative speed), quantify daily & annual INR cost of inaction, and download your expanded 5-phase 90-day Executive Architecture PDF report.',
      keywords:
        'founder dependency assessment, executive autonomy test, CEO bottleneck audit, AI judgment, influence without rank, quiet burnout, fragile trust, stalled pipelines, regenerative speed, 60-second leadership assessment, 90-day roadmap PDF, Suchita Sancheti',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">Free Executive Diagnostic · Instant 0–100 Score · Expanded 5-Phase 90-Day PDF Report</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">60-Second Executive Dependency Assessment</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.25rem;">
            Measure how much of your company's daily execution still routes through the founder's desk — covering today's six leadership realities (<strong>AI judgment</strong>, <strong>influence without rank</strong>, <strong>quiet burnout</strong>, <strong>fragile trust</strong>, <strong>stalled pipelines</strong>, and <strong>regenerative speed</strong>) inside five crisp domains without bloating diagnostic clarity. Complete 5 focused questions in under 60 seconds to receive your 0–100 Executive Autonomy Score, daily/monthly/quarterly/annual cost of inaction in INR (modeled at ₹5429.15/hr across 48 operating weeks), and a tailored downloadable multi-page Executive Architecture PDF Report.
          </p>

          <h2 style="font-size: 1.5rem; margin-top: 1.75rem;">5-Domain + 6 Contemporary Sub-Lens Scoring Rubric</h2>
          <table style="width: 100%; border-collapse: collapse; margin: 1rem 0 1.5rem 0; text-align: left;">
            <caption style="text-align: left; font-weight: bold; margin-bottom: 0.5rem;">The five operational domains and six contemporary leadership sub-lenses scored in the 60-Second Executive Dependency Assessment.</caption>
            <thead>
              <tr style="border-bottom: 2px solid #0f1c2e; background: #f0eade;">
                <th scope="col" style="padding: 0.65rem;">Domain &amp; Contemporary Sub-Lens</th>
                <th scope="col" style="padding: 0.65rem;">Diagnostic Focus</th>
                <th scope="col" style="padding: 0.65rem;">What We See Today</th>
                <th scope="col" style="padding: 0.65rem;">Autonomous Benchmark</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #d8cebe;">
                <th scope="row" style="padding: 0.65rem;">01 · Executive Focus<br/><small>Sub-Lens: Quiet Burnout</small></th>
                <td style="padding: 0.65rem;">Founder calendar sovereignty &amp; cognitive clarity</td>
                <td style="padding: 0.65rem;">Constant pings &amp; routine approvals creating quiet burnout</td>
                <td style="padding: 0.65rem;">15–20+ strategic hours reclaimed weekly</td>
              </tr>
              <tr style="border-bottom: 1px solid #d8cebe;">
                <th scope="row" style="padding: 0.65rem;">02 · Delegation Fidelity<br/><small>Sub-Lens: AI Judgment</small></th>
                <td style="padding: 0.65rem;">Written authority bands &amp; AI judgment review guardrails</td>
                <td style="padding: 0.65rem;">Managers escalate minor calls or submit AI drafts needing founder rework</td>
                <td style="padding: 0.65rem;">Written ₹425000–₹4225000+ authority matrices &amp; AI guardrails</td>
              </tr>
              <tr style="border-bottom: 1px solid #d8cebe;">
                <th scope="row" style="padding: 0.65rem;">03 · Decision Speed<br/><small>Sub-Lens: Regenerative Speed</small></th>
                <td style="padding: 0.65rem;">Cycle time from issue identification to sustainable execution</td>
                <td style="padding: 0.65rem;">3–6 week consensus committee drift &amp; frantic meeting overload</td>
                <td style="padding: 0.65rem;">72-hour decision SLAs &amp; regenerative 14-day autonomous loops</td>
              </tr>
              <tr style="border-bottom: 1px solid #d8cebe;">
                <th scope="row" style="padding: 0.65rem;">04 · Peer Accountability<br/><small>Sub-Lens: Influence Without Rank &amp; Fragile Trust</small></th>
                <td style="padding: 0.65rem;">Horizontal C-suite alignment without CEO rank mediation</td>
                <td style="padding: 0.65rem;">Fragile trust drives turf protection &amp; upward escalations</td>
                <td style="padding: 0.65rem;">Weekly peer scorecards &amp; horizontal handoff covenants</td>
              </tr>
              <tr style="border-bottom: 1px solid #d8cebe;">
                <th scope="row" style="padding: 0.65rem;">05 · Business Independence<br/><small>Sub-Lens: Stalled Pipelines</small></th>
                <td style="padding: 0.65rem;">Commercial pipeline, hiring &amp; delivery continuity during absence</td>
                <td style="padding: 0.65rem;">Stalled pipelines, paused hires, and halted approvals when founder travels</td>
                <td style="padding: 0.65rem;">Validated live 30-day founder absence stress-test</td>
              </tr>
            </tbody>
          </table>

          <h2 style="font-size: 1.5rem; margin-top: 1.75rem;">Expanded 5-Phase 90-Day Architectural Roadmap (Included in PDF)</h2>
          <ol style="padding-left: 1.5rem; margin-bottom: 1.5rem;">
            <li><strong>Phase 0 (Weeks 1–2 · Days 1–14):</strong> Forensic Operating Audit &amp; Immediate Calendar Relief — trace live approval queues, ease quiet burnout, and offload Tier-1 routine sign-offs to reclaim 4–6 hrs/wk inside 14 days.</li>
            <li><strong>Phase 1 (Weeks 3–4 · Days 15–30):</strong> Written Authority Matrix &amp; AI Judgment Guardrails — deploy ₹425000–₹4225000+ decision limits and written AI-era review standards to eliminate rework.</li>
            <li><strong>Phase 2 (Weeks 5–7 · Days 31–50):</strong> Regenerative Speed, Meeting Purge &amp; 14-Day Autonomous Loops — retire up to 70% of status meetings and lock 72-hour decision SLAs without exhaustion.</li>
            <li><strong>Phase 3 (Weeks 8–10 · Days 51–72):</strong> Influence Without Rank, Strengthening Fragile Trust &amp; Peer Scorecards — establish weekly C-suite peer scorecards and horizontal handoff agreements.</li>
            <li><strong>Phase 4 (Weeks 11–12 · Days 73–90):</strong> Stalled Pipeline Independence, Live Absence Stress-Test &amp; 100% IP Handover — validate revenue, hiring, and delivery continuity live and exit cleanly on Day 90.</li>
          </ol>
          <p>
            Ready for a full leadership team forensic audit? Explore <a href="/services">Track 01 · Mandate Forensic Diagnostic</a> (Solo CEO ₹38450 | Group 3+ CXOs ₹89450, including Council Chamber access) or inspect the <a href="/domains">5-Domain Operating Model</a>.
          </p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            name: '60-Second Executive Dependency Assessment',
            url: `${SITE_URL}/assessment`,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'All',
            description:
              'Free 5-domain founder dependency audit covering today\'s 6 leadership realities (AI judgment, influence without rank, quiet burnout, fragile trust, stalled pipelines, regenerative speed). Scores executive autonomy 0 to 100, quantifies daily/monthly/quarterly/annual INR cost of inaction, and exports an expanded 5-phase 90-day Executive Architecture PDF report.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
            provider: { '@id': `${SITE_URL}/#organization` },
          },
          buildBreadcrumbSchema('/assessment', '60-Second Executive Dependency Assessment'),
        ],
      },
    },
    {
      path: '/domains',
      name: '5-Domain Executive Operating Model',
      title: 'The 5-Domain Executive Operating Model | The Unbounded Leadership Co.',
      description:
        'Explore the 5 operational domains and today\'s 6 contemporary leadership sub-lenses — AI judgment, influence without rank, quiet burnout, fragile trust, stalled pipelines, and regenerative speed — installed in 90 days.',
      keywords:
        '5-domain operating model, executive operating system, AI judgment, influence without rank, quiet burnout, fragile trust, stalled pipelines, regenerative speed, decision rights framework, delegation fidelity, peer accountability, business independence, leadership architecture',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">Proprietary Operating Architecture · 5 Domains + 6 Contemporary Sub-Lenses</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">The 5-Domain Executive Operating Model</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">
            When scaling companies stall, the root cause is rarely strategy or talent — it is operating architecture. The Unbounded Leadership Co. covers today's six leadership realities (<strong>AI judgment</strong>, <strong>influence without rank</strong>, <strong>quiet burnout</strong>, <strong>fragile trust</strong>, <strong>stalled pipelines</strong>, and <strong>regenerative speed</strong>) inside five crisp structural domains without losing diagnostic depth or bloating your operating rhythm.
          </p>
          <ol style="padding-left: 1.5rem;">
            <li style="margin-bottom: 1rem;"><h2>1. Executive Focus — Sub-Lens: Quiet Burnout &amp; Cognitive Clarity</h2><p>Eliminates daily firefighting, constant interruptions, and quiet burnout so founders reclaim 15–20+ strategic hours every week.</p></li>
            <li style="margin-bottom: 1rem;"><h2>2. Delegation Fidelity — Sub-Lens: AI Judgment &amp; Written Authority</h2><p>Replaces verbal delegation with written ₹425000–₹4225000+ authority limits and explicit AI judgment guardrails for zero founder rework.</p></li>
            <li style="margin-bottom: 1rem;"><h2>3. Decision Speed — Sub-Lens: Regenerative Speed &amp; 72-Hour Velocity</h2><p>Installs single-threaded ownership, 72-hour decision SLAs, and sustainable 14-day autonomous loops that replace frantic meeting overload with regenerative speed.</p></li>
            <li style="margin-bottom: 1rem;"><h2>4. Peer Accountability — Sub-Lens: Influence Without Rank &amp; Strengthening Fragile Trust</h2><p>Establishes weekly leadership scorecards and cross-functional handoff covenants so peers exercise influence without rank and strengthen fragile trust without CEO mediation.</p></li>
            <li style="margin-bottom: 1rem;"><h2>5. Business Independence — Sub-Lens: Stalled Pipelines &amp; Sovereign Continuity</h2><p>Eliminates stalled pipelines during executive travel and validates sales, hiring, and client delivery through a live 30-day founder absence stress-test.</p></li>
          </ol>
          <p style="margin-top: 1.5rem;">
            Benchmark your company across all five domains and six leadership realities in 60 seconds on our <a href="/assessment">Free Executive Assessment</a> or review <a href="/services">90-Day Embedding &amp; Fractional COO tracks</a>.
          </p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'The 5-Domain Executive Operating Model',
            url: `${SITE_URL}/domains`,
            description:
              'The 5-domain leadership architecture methodology developed by Suchita Sancheti covering AI judgment, influence without rank, quiet burnout, fragile trust, stalled pipelines, and regenerative speed.',
          },
          buildBreadcrumbSchema('/domains', '5-Domain Operating Model'),
        ],
      },
    },
    {
      path: '/services',
      name: 'Services & Transparent Pricing',
      title: 'Leadership Architecture Services & Pricing | The Unbounded Leadership Co.',
      description:
        'Fixed INR & global FX pricing: Mandate Forensic Diagnostic (Solo CEO ₹38450 | Group 3+ CXOs ₹89450 with Council Chamber access), 90-Day Operating Architecture Embedding (₹284650), Fractional COO Retainer (₹205350/Qtr with 0% instalments), and Advisory Conclave (₹24850).',
      keywords:
        'Fractional COO pricing India, executive leadership diagnostic pricing, 90-day organizational transformation, CXO cohort assessment, leadership consulting Mumbai Bengaluru, Suchita Sancheti',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">Fixed Scope · Transparent INR &amp; International FX Checkout</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">Leadership Architecture Services &amp; Partnership Tracks</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">
            Every mandate at The Unbounded Leadership Co. has a fixed timeline, measurable execution deliverables, and transparent India INR and global USD, EUR, GBP, and AED pricing.
          </p>

          <section style="margin-bottom: 2rem;">
            <h2>Track 01 · Mandate Forensic Diagnostic (14 Days — 1 Founder or 3+ Leaders Together)</h2>
            <p><strong>Solo CEO / Founder Diagnostic:</strong> ₹38450 (ex-GST) | <strong>Group CXO Cohort Diagnostic (3+ Leaders):</strong> ₹89450 (ex-GST) — single full payment (no instalments). Includes direct access to the private Council Chamber.</p>
            <h3>Key Outcomes</h3>
            <ul>
              <li>Know with certainty whether drag stems from systems design, role boundaries, or talent capacity.</li>
              <li>Unlock direct access to the private Council Chamber for peer-level founder sparring.</li>
              <li>Quantify exact weekly founder hours and annual margin leaking through approval queues.</li>
              <li>Align 1 founder or 3+ senior leaders around one shared elevation priority with zero politics.</li>
            </ul>
            <h3>What We Deliver</h3>
            <ul>
              <li>Built for 1 solo founder or a group of 3+ senior leaders (CEO &amp; CXOs) together</li>
              <li>Included access to the private Council Chamber (Chatham House peer sparring room)</li>
              <li>Full 5-Domain Forensic Audit of calendars, approval queues &amp; decision bottlenecks</li>
              <li>Founder Dependency &amp; Margin-Leak Map detailing weekly hours &amp; stalled execution</li>
              <li>Role Ownership &amp; Talent vs. Systems Verdict across senior leadership</li>
              <li>Written 90-Day Architecture Blueprint ranked by fastest cash, time &amp; execution impact</li>
              <li>Private closed-door executive debrief directly with Suchita Sancheti</li>
            </ul>
          </section>

          <section style="margin-bottom: 2rem;">
            <h2>Track 02 · Operating Architecture Embedding (Flagship 90-Day Transformation)</h2>
            <p><strong>₹284650 (ex-GST)</strong> — 0% markup instalment options: 3 monthly instalments (₹94884 + ₹94883 + ₹94883), 2 bi-monthly instalments of ₹142325, or 25% kickoff lock ₹71162.50.</p>
            <h3>Key Outcomes</h3>
            <ul>
              <li>Reclaim 15–20 hours every week from routine firefighting, approvals &amp; team hand-holding.</li>
              <li>Cut cross-functional decisions from 4–6 weeks of committee drag down to 72 hours.</li>
              <li>Replace circular status meetings with self-run 14-day leadership delivery sprints.</li>
              <li>Prove company scales without the founder via a live 30-day absence test before Day-90 exit.</li>
            </ul>
            <h3>What We Deliver</h3>
            <ul>
              <li>Direct principal-led operating build with Suchita Sancheti (zero junior handoffs)</li>
              <li>Written Delegation Charter &amp; single-owner spend and decision limits across leaders</li>
              <li>Meeting Purge &amp; 14-Day Autonomous Execution Loops eliminating 70% of status syncs</li>
              <li>Weekly C-Suite Peer Scorecards &amp; Accountability Cadence (no upward escalation)</li>
              <li>Live 30-Day Founder Absence Stress-Test across sales, hiring &amp; client delivery</li>
              <li>Direct leadership bench calibration so managers own outcomes cleanly end-to-end</li>
              <li>100% ownership handover of custom playbooks, SOPs &amp; governance trackers on Day 90</li>
            </ul>
          </section>

          <section style="margin-bottom: 2rem;">
            <h2>Track 03 · Fractional COO &amp; Strategic Retainer (Quarterly Mandate)</h2>
            <p><strong>₹205350 / Quarter (ex-GST)</strong> (₹821400/year) — 0% markup instalment options: 3 monthly instalments of ₹68450, 2 bi-monthly instalments of ₹102675, or 30% quarter lock deposit of ₹61605.</p>
            <h3>Key Outcomes</h3>
            <ul>
              <li>Maintain high execution speed through rapid scaling, new markets, or org transitions.</li>
              <li>Pressure-test high-stakes hires, restructures &amp; board calls with an unbiased operator.</li>
              <li>Prevent old founder-bottleneck habits and meeting bloat from creeping back in.</li>
              <li>Protect succession depth and board confidence without a permanent full-time COO hire.</li>
            </ul>
            <h3>What We Deliver</h3>
            <ul>
              <li>Ongoing Fractional COO counsel directly with Suchita Sancheti</li>
              <li>Bi-weekly C-suite operating cadence, scorecard &amp; accountability enforcement</li>
              <li>4-hour emergency war-room response guarantee for critical crises or impasses</li>
              <li>Quarterly in-camera succession, org-health &amp; key-person dependency audits</li>
              <li>Senior CXO hiring bar calibration, role charters &amp; 90-day onboarding reviews</li>
              <li>Pre-board operating pack review &amp; confidential strategic sparring before key meetings</li>
              <li>Priority access to the private Council Chamber &amp; peer executive roundtables</li>
            </ul>
          </section>

          <section style="margin-bottom: 2rem;">
            <h2>Executive Advisory Board Conclave</h2>
            <p><strong>₹24850 per seat (ex-GST)</strong> — Curated peer boardroom roundtable under Chatham House non-disclosure rules, 60-minute pre-briefing with Suchita Sancheti, and confidential peer dossier.</p>
          </section>

          ${COMPARISON_TABLE_HTML}

          <p>
            Looking for self-paced playbooks? Visit the <a href="/shop">Executive Toolkits Store</a> (100% credited toward future mandates) or <a href="/booking">schedule a private executive briefing</a>.
          </p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'Leadership Architecture Services & Pricing',
            url: `${SITE_URL}/services`,
            mainEntity: { '@id': `${SITE_URL}/#offer-catalog` },
          },
          buildBreadcrumbSchema('/services', 'Services & Pricing'),
        ],
      },
    },
    {
      path: '/shop',
      name: 'Executive Toolkits & Blueprints',
      title: 'Executive Toolkits & Delegation Blueprints | The Unbounded Leadership Co.',
      description:
        'Codified executive operating playbooks: The ₹425000 Delegation Matrix (₹6850), 14-Day Autonomous Execution Loop (₹9850), Complete Founder Decoupling Suite (₹14850), and Complete 3-Toolkit Bundle (₹23662.50). 100% credited toward future mandates.',
      keywords:
        'delegation matrix template, founder decoupling playbook, executive operating system toolkit, 14-day execution loop, leadership SOP templates India',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">Instant Digital Access · 100% Credited Toward Future Mandates</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">Executive Blueprints &amp; Systems Toolkits</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">
            Battle-tested governance blueprints, delegation covenants, and execution templates extracted directly from 90-day client engagements. Available in India INR and international USD, EUR, GBP, and AED checkout.
          </p>
          <ul>
            <li style="margin-bottom: 1rem;"><h2>The ₹425000 Delegation Matrix — ₹6850</h2><p>Written financial and operational decision-rights framework empowering managers to approve and execute without founder bottlenecks. Includes 1-Page Delegation Rulebook, Reversible Capital Decision Matrix, and Emergency Escalation &amp; Audit Protocol.</p></li>
            <li style="margin-bottom: 1rem;"><h2>The 14-Day Autonomous Execution Loop — ₹9850</h2><p>Sprint cadence, scorecard architecture, and 72-hour SLA protocols that replace endless status meetings with measurable delivery. Includes Meeting-Free 14-Day Delivery Sprint Template, Asynchronous Weekly Check-In Protocol, and Single-Point Ownership &amp; Status Rubric.</p></li>
            <li style="margin-bottom: 1rem;"><h2>The Complete Founder Decoupling Suite — ₹14850</h2><p>End-to-end 90-day founder transition architecture, C-suite hiring rubrics, and 30-day absence stress-test playbooks. Includes 30-Day Founder Absence Runbook, C-Suite Governance Charter &amp; Decision Map, and Executive Authority &amp; Risk Firewall Kit.</p></li>
            <li style="margin-bottom: 1rem;"><h2>The Complete 3-Toolkit Sovereign Suite (25% Bundle Savings) — ₹23662.50</h2><p>All three institutional toolkits combined at 25% savings (₹7887.50 saved) with 100% credit toward any diagnostic or 90-day advisory mandate.</p></li>
          </ul>
          <p>Explore full <a href="/services">Advisory &amp; Fractional COO Services</a> or take the <a href="/assessment">Free 60-Second Assessment</a>.</p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: 'Executive Blueprints & Systems Toolkits',
            url: `${SITE_URL}/shop`,
            description:
              'Digital executive toolkits for delegation governance, autonomous 14-day execution loops, and founder decoupling.',
          },
          buildBreadcrumbSchema('/shop', 'Executive Toolkits'),
        ],
      },
    },
    {
      path: '/about',
      name: 'About Suchita Sancheti & The Firm',
      title: 'About Suchita Sancheti & The Unbounded Leadership Co.',
      description:
        'Meet Suchita Sancheti — Computer Science Engineer, Industrial Psychologist, and Founder of The Unbounded Leadership Co. Explore our Vision, Mission, Governance Philosophy, and Executive Decoupling Comparison Ledger.',
      keywords:
        'Suchita Sancheti, The Unbounded Leadership Co., Enterprise Architect, Fractional COO India, Industrial Psychologist leadership consultant, Vision Mission leadership architecture',
      image: `${SITE_URL}/suchita-sancheti.jpg`,
      type: 'profile',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">Founder &amp; Enterprise Architect · The Fractional COO &amp; Decoupling Standard</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">About Suchita Sancheti &amp; The Unbounded Leadership Co.</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.25rem;">
            Suchita Sancheti is a Computer Science Engineer, Industrial Psychologist, and Founder of The Unbounded Leadership Co. She combines systems engineering discipline with organizational psychology to re-architect leadership operating systems for high-growth founders, CEOs, and C-suite teams across India, Dubai, London, Zurich, Singapore, and North America.
          </p>
          <h2>Four Concrete Sovereign Commitments</h2>
          <ul>
            <li>Direct 1-on-1 engagement (Zero junior staff handoffs)</li>
            <li>Strict 90-day runway with definitive exit date</li>
            <li>Patent-Pending L.O.S.-P721 Operating Diagnostic™</li>
            <li>In-Camera Board Privilege &amp; Chatham House Protocol</li>
          </ul>
          ${VISION_MISSION_HTML}
          ${COMPARISON_TABLE_HTML}
          <p style="margin-top: 1.25rem;">
            Read Suchita's <a href="/library">18 Executive Blog Articles</a>, view <a href="/case-studies">Anonymous Client Case Studies</a>, or <a href="/contact">initiate a confidential inquiry</a>.
          </p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfilePage',
            name: 'About Suchita Sancheti & The Unbounded Leadership Co.',
            url: `${SITE_URL}/about`,
            mainEntity: { '@id': `${SITE_URL}/#suchita-sancheti` },
          },
          buildBreadcrumbSchema('/about', 'About Suchita Sancheti'),
        ],
      },
    },
    {
      path: '/comparison',
      name: 'Executive Decoupling Comparison Ledger',
      title: 'The Executive Decoupling Ledger: TULC vs. Traditional Advisory Firms | The Unbounded Leadership Co.',
      description:
        'Side-by-side comparison of The Unbounded Leadership Co. (Suchita Sancheti) versus traditional consulting firms and executive coaches across deliverables, weekly operational drag, enterprise valuation multiple, runway, and boardroom seniority.',
      keywords:
        'The Unbounded Leadership Co. vs consulting firms, leadership architecture vs executive coaching, Fractional COO comparison, founder decoupling ROI, valuation multiple expansion',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">Institutional Benchmark · Tangible Executive Outcomes</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">The Executive Decoupling Ledger: TULC vs. Traditional Advisory Firms &amp; Coaches</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.25rem;">
            Unlike conventional management consultancies that leave behind 200-slide theoretical decks or open-ended executive coaches who bill indefinitely without rewriting org mechanics, The Unbounded Leadership Co. installs a codified autonomous operating system in a strict 90-day mandate.
          </p>
          ${COMPARISON_TABLE_HTML}
          ${VISION_MISSION_HTML}
          <p>
            See where your enterprise stands today with the <a href="/assessment">Free 60-Second Assessment</a> or review <a href="/services">Fixed-Scope Partnership Tracks</a>.
          </p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'The Executive Decoupling Ledger: TULC vs. Traditional Advisory Firms',
            url: `${SITE_URL}/comparison`,
            description:
              'Direct side-by-side matrix comparing The Unbounded Leadership Co. (Suchita Sancheti) against traditional advisory firms and executive coaches across five boardroom dimensions.',
          },
          {
            '@type': 'Table',
            about: 'Comparison between The Unbounded Leadership Co. and Traditional Advisory Firms & Executive Coaches',
            name: 'The Executive Decoupling Ledger',
          },
          buildBreadcrumbSchema('/comparison', 'Executive Decoupling Comparison Ledger'),
        ],
      },
    },
    {
      path: '/case-studies',
      name: 'Anonymous Institutional Case Studies',
      title: 'Anonymous Case Studies & Redacted Dossiers | The Unbounded Leadership Co.',
      description:
        'Strictly anonymized institutional case studies under Chatham House protocol showing verified 90-day leadership architecture shifts across quiet burnout, AI judgment, regenerative speed, fragile trust, influence without rank, and stalled pipelines.',
      keywords:
        'anonymous case studies, redacted leadership dossiers, founder decoupling results, Fractional COO outcomes, 90-day transformation metrics, Chatham House executive case studies',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">Strictly Anonymous · Chatham House Protocol · 6 Redacted Dossiers</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">Anonymous Institutional Case Studies &amp; Redacted Dossiers</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">
            Every mandate at The Unbounded Leadership Co. operates under strict mutual non-disclosure and in-camera boardroom privilege. All client names, personal identities, and private financial figures are permanently redacted—preserving only the verified operating shifts across our 5 domains and today's 6 leadership realities.
          </p>

          <table style="width: 100%; border-collapse: collapse; margin: 1rem 0 2rem 0; text-align: left;">
            <caption style="text-align: left; font-weight: bold; margin-bottom: 0.5rem;">Summary of anonymized 90-day leadership architecture shifts across six redacted mandates.</caption>
            <thead>
              <tr style="border-bottom: 2px solid #0f1c2e; background: #f0eade;">
                <th scope="col" style="padding: 0.65rem;">Redacted Dossier &amp; Sector</th>
                <th scope="col" style="padding: 0.65rem;">Mandate Track</th>
                <th scope="col" style="padding: 0.65rem;">Primary Outcome</th>
                <th scope="col" style="padding: 0.65rem;">Secondary Outcome</th>
              </tr>
            </thead>
            <tbody>
              ${caseStudyRowsHtml}
            </tbody>
          </table>

          ${caseStudySectionsHtml}

          <p style="margin-top: 1.25rem;">
            Benchmark your organization in 60 seconds with the <a href="/assessment">Free Executive Assessment</a>, review <a href="/services">Partnership Tracks</a>, or <a href="/contact">request a private NDA reference briefing</a>.
          </p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: 'Anonymous Institutional Case Studies & Redacted Dossiers',
            url: `${SITE_URL}/case-studies`,
            description:
              'Strictly anonymized institutional case studies under Chatham House protocol documenting 90-day leadership architecture shifts.',
          },
          buildBreadcrumbSchema('/case-studies', 'Anonymous Case Studies'),
        ],
      },
    },
    {
      path: '/briefing',
      name: 'Executive Video Briefing',
      title: 'Executive Video Briefing by Suchita Sancheti | The Unbounded Leadership Co.',
      description:
        'Watch the direct founder video briefing by Suchita Sancheti on the 90-day founder decoupling architecture, Executive Decoupling + Fractional COO Architecture, and how leadership teams scale without approval bottlenecks.',
      keywords:
        'executive video briefing, Suchita Sancheti briefing, 90-day founder decoupling methodology, sovereign operating architecture',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">Direct Founder Briefing · Suchita Sancheti</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">When You Scale Without Architecture, You Just Scale Your Personal Exhaustion.</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">
            An unvarnished boardroom briefing by Suchita Sancheti explaining our governing formula: <strong>Executive Decoupling + Fractional COO Architecture</strong>. We cultivate high-conviction senior leadership ownership while hard-coding decision thresholds, risk boundaries, and capital signing limits so founders reclaim 15+ hours weekly and eliminate late-night escalations.
          </p>
          <p>
            After watching the briefing, take the <a href="/assessment">60-Second Executive Assessment</a> or <a href="/booking">reserve a confidential 20-minute dialogue</a>.
          </p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'Executive Video Briefing by Suchita Sancheti',
            url: `${SITE_URL}/briefing`,
            description:
              'Direct founder briefing on 90-day decoupling methodology and executive operating architecture.',
          },
          buildBreadcrumbSchema('/briefing', 'Executive Video Briefing'),
        ],
      },
    },
    {
      path: '/library',
      name: 'Executive Blog',
      title: 'Executive Blog | 18 Leadership Articles | The Unbounded Leadership Co.',
      description:
        'Read 18 research-backed executive blog articles by Suchita Sancheti on easing founder dependency, delegation architecture, decision clarity, and sustainable leadership.',
      keywords:
        'executive leadership blog, founder dependency articles, delegation architecture essays, CEO burnout relief, Suchita Sancheti blog',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">18 Research-Backed Blog Articles by Suchita Sancheti</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">Executive Blog &amp; Leadership Reflections</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">
            Warm, research-backed blog articles, PARA stories, and gentle 3-step frameworks for Series A/B fintech, enterprise tech, and semiconductor founders scaling $10M–$100M+ companies.
          </p>
          <ol style="padding-left: 1.5rem;">
            ${libraryLinksHtml}
          </ol>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: 'Executive Blog — 18 Leadership Articles',
            url: `${SITE_URL}/library`,
            description:
              '18 executive blog articles by Suchita Sancheti on leadership architecture, delegation governance, and calm founder autonomy.',
            hasPart: posts.map((p) => ({
              '@type': 'Article',
              headline: p.title,
              url: `${SITE_URL}/library/${p.slug}`,
            })),
          },
          buildBreadcrumbSchema('/library', 'Executive Blog'),
        ],
      },
    },
    {
      path: '/faq',
      name: 'Corporate FAQ & Leadership Architecture Guide',
      title: 'Corporate FAQ & Leadership Architecture Guide (27 Answers) | The Unbounded Leadership Co.',
      description:
        'Official 27-question institutional guide on founder dependency, leadership architecture, decision rights, global organizational alignment, Solo vs Group CXO diagnostics, and Fractional COO outcomes by Suchita Sancheti.',
      keywords:
        'leadership architecture FAQ, founder dependency questions, Fractional COO FAQ India, 90-day transformation FAQ, decision rights FAQ, Suchita Sancheti FAQ',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">${faqItems.length} Verified Institutional Answers · Schema.org FAQPage Validated</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">Leadership Architecture &amp; Governance FAQ</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.75rem;">
            Twenty-seven definitive institutional answers addressing founder dependency, decision bottlenecks, global alignment, and self-sustaining organizational structures by Suchita Sancheti and The Unbounded Leadership Co.
          </p>
          <section aria-label="All 27 Frequently Asked Questions">
            ${allFaqsHtml}
          </section>
          <p style="margin-top: 1.5rem;">Still have a specific boardroom question? <a href="/contact">Contact the Advisory Desk</a> or <a href="/booking">schedule a 20-minute briefing</a>.</p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'Leadership Architecture & Governance FAQ (27 Verified Answers)',
            url: `${SITE_URL}/faq`,
          },
          {
            '@type': 'FAQPage',
            '@id': `${SITE_URL}/faq#faqpage`,
            name: 'Leadership Architecture & Governance FAQ',
            mainEntity: faqItems.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          },
          buildBreadcrumbSchema('/faq', 'Corporate FAQ'),
        ],
      },
    },
    {
      path: '/contact',
      name: 'Confidential Advisory Desk',
      title: 'Contact Advisory Desk | The Unbounded Leadership Co.',
      description:
        'Initiate a confidential executive mandate dialogue under Chatham House non-disclosure rules. Direct phone (+91 9325346704) and advisory desk email (suchita@theunboundedleadership.com).',
      keywords:
        'contact Suchita Sancheti, Fractional COO inquiry India, executive advisory desk, confidential mandate inquiry, The Unbounded Leadership Co. contact',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">Chatham House Protocol · In-Camera Privilege Enforced</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">Contact the Confidential Advisory Desk</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">
            All executive inquiries, diagnostic briefings, and boardroom consultations are handled directly under strict confidentiality.
          </p>
          <ul>
            <li><strong>Direct Executive Line:</strong> <a href="tel:+919325346704">+91 9325346704</a></li>
            <li><strong>Advisory Desk Email:</strong> <a href="mailto:suchita@theunboundedleadership.com">suchita@theunboundedleadership.com</a></li>
            <li><strong>Headquarters &amp; Global Practice:</strong> Mumbai &amp; Bengaluru, India — serving leadership teams worldwide (Dubai, London, Zurich, Singapore, North America).</li>
          </ul>
          <p style="margin-top: 1.25rem;">Prefer to lock a time directly? Use our <a href="/booking">Executive Scheduling Desk</a>.</p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ContactPage',
            name: 'Contact Advisory Desk — The Unbounded Leadership Co.',
            url: `${SITE_URL}/contact`,
            mainEntity: { '@id': `${SITE_URL}/#organization` },
          },
          buildBreadcrumbSchema('/contact', 'Contact'),
        ],
      },
    },
    {
      path: '/booking',
      name: 'Schedule Private Executive Briefing',
      title: 'Schedule Private Executive Briefing | The Unbounded Leadership Co.',
      description:
        'Reserve a confidential 20-minute executive briefing directly with Suchita Sancheti under Chatham House non-disclosure rules.',
      keywords:
        'book executive briefing, schedule consultation Suchita Sancheti, Fractional COO discovery call, CEO advisory booking',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">Direct Executive Calendar · Zero Intermediary Triage</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">Schedule a Private 20-Min Executive Briefing</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">
            Reserve a confidential 20-minute briefing directly with Suchita Sancheti to review your leadership bottlenecks, diagnostic scope (Solo CEO or Group 3+ CXOs), or 90-day operating system embedding timeline under Chatham House privilege.
          </p>
          <p>
            Before our call, you can optionally complete the <a href="/assessment">Free 60-Second Executive Assessment</a> or review <a href="/services">Transparent Track Pricing</a>.
          </p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'Schedule Private Executive Briefing',
            url: `${SITE_URL}/booking`,
          },
          buildBreadcrumbSchema('/booking', 'Schedule Briefing'),
        ],
      },
    },
    {
      path: '/privacy',
      name: 'Privacy Policy & Data Covenant',
      title: 'Privacy Policy & Data Covenant | The Unbounded Leadership Co.',
      description:
        'Institutional privacy policy, Chatham House confidentiality covenants, and GDPR/CCPA data protection standards for The Unbounded Leadership Co.',
      keywords:
        'The Unbounded Leadership Co. privacy policy, Chatham House confidentiality, executive advisory data governance',
      image: DEFAULT_IMAGE,
      type: 'website',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">Institutional Governance &amp; Confidentiality</p>
          <h1 style="font-size: 2.3rem; font-weight: bold; margin: 0.5rem 0 1rem;">Privacy Policy &amp; Institutional Data Covenant</h1>
          <p style="font-size: 1.1rem; margin-bottom: 1.25rem;">
            The Unbounded Leadership Co. enforces Chatham House confidentiality, mutual NDAs, GDPR Article 17 / CCPA right to erasure, and zero third-party data resale across all executive assessments, inquiries, and advisory engagements.
          </p>
          <p>For data access or deletion requests, email <a href="mailto:privacy@theunboundedleadership.com">privacy@theunboundedleadership.com</a> or <a href="mailto:suchita@theunboundedleadership.com">suchita@theunboundedleadership.com</a>.</p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'Privacy Policy & Data Covenant',
            url: `${SITE_URL}/privacy`,
          },
          buildBreadcrumbSchema('/privacy', 'Privacy Policy'),
        ],
      },
    },
    {
      path: '/portal',
      name: 'Institutional Clearance Portal',
      title: 'Institutional Clearance & Client Portal | The Unbounded Leadership Co.',
      description:
        'Authorized client portal for active retainer partners, board directors, and 90-day executive architecture cohorts at The Unbounded Leadership Co.',
      keywords: 'client portal, executive retainer access, The Unbounded Leadership Co. portal',
      image: DEFAULT_IMAGE,
      type: 'website',
      robots: 'noindex, follow',
      bodyHtml: wrapPageBody(`
        <article>
          <h1 style="font-size: 2.2rem; font-weight: bold; margin: 0.5rem 0 1rem;">Institutional Clearance &amp; Client Portal</h1>
          <p>Authorized access gateway for active 90-day embedding and Fractional COO retainer partners. Prospective clients may <a href="/contact">initiate a confidential inquiry</a> or explore <a href="/services">Partnership Tracks</a>.</p>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'Institutional Clearance & Client Portal',
            url: `${SITE_URL}/portal`,
          },
          buildBreadcrumbSchema('/portal', 'Client Portal'),
        ],
      },
    },
  ];

  // Dynamically generate full pre-rendered SEO/GEO/AEO route specs for all 18 live dispatches
  // including EVERY section, case analysis, 3-step blueprint, ASCII flow diagram, metric table, Big Question & Book Excerpt
  const articlePages = posts.map((post) => {
    const canonicalPath = `/library/${post.slug}`;
    const articleImage = post.imageUrl
      ? post.imageUrl.startsWith('http')
        ? post.imageUrl
        : `${SITE_URL}${post.imageUrl}`
      : DEFAULT_IMAGE;

    const conversationalLetterHtml = post.conversationalLetter
      ? `
          <section style="margin: 1.5rem 0; padding: 1.25rem; background: #0c0d14; color: #f4ecd8; border-left: 4px solid #d4af37;">
            <h2 style="font-size: 1.15rem; color: #ebd071; margin: 0 0 0.5rem 0;">Start With Why · ${escapeHtml(post.conversationalLetter.salutation)}</h2>
            <p style="margin: 0 0 0.5rem 0;">${escapeHtml(post.conversationalLetter.openingScene)}</p>
            <p style="margin: 0; font-style: italic; color: #f3e5ab;">${escapeHtml(post.conversationalLetter.heartfeltValidation)}</p>
          </section>`
      : '';

    const researchCitationHtml = post.researchCitation
      ? `
          <section style="margin: 1.5rem 0; padding: 1.15rem; background: #edf6f2; color: #0e221d; border-left: 4px solid #0e5a46;">
            <h2 style="font-size: 1.1rem; color: #0e5a46; margin: 0 0 0.35rem 0;">Verified Research Foundation · ${escapeHtml(post.researchCitation.source)}</h2>
            <p style="margin: 0 0 0.35rem 0; font-size: 0.9rem;"><strong>Study:</strong> ${escapeHtml(post.researchCitation.paper)}</p>
            <p style="margin: 0; font-weight: bold;">${escapeHtml(post.researchCitation.finding)}</p>
          </section>`
      : '';

    const sectionsHtml = (post.bodySections || [])
      .map(
        (sec) => `
          <section style="margin-top: 1.5rem;">
            <h2 style="font-size: 1.45rem; font-weight: bold; margin-bottom: 0.5rem;">${escapeHtml(sec.heading)}</h2>
            ${sec.subheading ? `<h3 style="font-size: 1rem; color: #9d7b38; margin-bottom: 0.5rem;">${escapeHtml(sec.subheading)}</h3>` : ''}
            ${(sec.content || []).map((p) => `<p style="margin-bottom: 0.85rem;">${escapeHtml(stripInlineMarkdown(p))}</p>`).join('')}
          </section>`
      )
      .join('');

    const problemMythHtml =
      post.problemDirectCallout || post.mythBusted
        ? `
          <section style="margin-top: 1.5rem; padding: 1.25rem; background: #faf6ee; border-left: 4px solid #8c6723;">
            ${
              post.problemDirectCallout
                ? `<h2 style="font-size: 1.2rem; margin-top: 0; color: #684d17;">Why This Pattern Emerges Naturally</h2>
            <p>${escapeHtml(post.problemDirectCallout)}</p>`
                : ''
            }
            ${
              post.mythBusted
                ? `<p style="margin-bottom: 0;"><strong>An Assumption Worth Questioning:</strong> ${escapeHtml(post.mythBusted)}</p>`
                : ''
            }
          </section>`
        : '';

    const resolvedParaParagraphs =
      Array.isArray(post.paraParagraphs) && post.paraParagraphs.length > 0
        ? post.paraParagraphs
        : post.paraStory
          ? [
              `${post.paraStory.point} ${post.paraStory.action}`,
              post.paraStory.result,
              post.paraStory.ask,
            ]
          : [];

    const paraStoryHtml = resolvedParaParagraphs.length
      ? `
          <section style="margin-top: 1.75rem; padding: 1.35rem; background: #faf8f4; color: #17181c; border: 1px solid #d8cebe; border-left: 4px solid #0f1c2e;">
            <h2 style="font-size: 1.3rem; color: #0f1c2e; margin-top: 0;">Field Narrative · How This Shift Unfolds in Practice</h2>
            ${resolvedParaParagraphs
              .map((para, idx) => {
                const isAsk = idx === resolvedParaParagraphs.length - 1;
                return isAsk
                  ? `<p style="margin: 0.9rem 0 0 0; padding: 0.85rem 1rem; background: #f5efe0; border-left: 4px solid #9d7b38; font-style: italic; color: #0f1c2e;">${escapeHtml(para)}</p>`
                  : `<p style="margin: 0 0 0.85rem 0; line-height: 1.7;">${escapeHtml(para)}</p>`;
              })
              .join('')}
          </section>`
      : '';

    const renderStepItemHtml = (stepNum, step) => `
              <li style="margin-bottom: 1.15rem; list-style: none; padding: 1rem; background: #ffffff; border: 1px solid #d8cebe; border-left: 4px solid #0e5a46;">
                <p style="margin: 0 0 0.45rem 0; font-weight: bold; color: #0f1c2e;">Step 0${stepNum}: ${escapeHtml(step.title)}</p>
                <p style="margin: 0 0 0.55rem 0; line-height: 1.65;">${escapeHtml(step.action)}</p>
                ${
                  step.workingScript
                    ? `<p style="margin: 0 0 0.55rem 0; padding: 0.65rem 0.85rem; background: #faf6ee; border-left: 3px solid #9d7b38; font-style: italic;"><strong>What to Write or Say:</strong> ${escapeHtml(step.workingScript)}</p>`
                    : ''
                }
                <p style="margin: 0; font-size: 0.92rem; color: #0e5a46;"><strong>What You Gain:</strong> ${escapeHtml(step.deliverable)}</p>
              </li>`;

    const threeStepHtml = post.threeStepSolution
      ? `
          <section class="article-how-to" style="margin-top: 1.75rem; padding: 1.35rem; background: #fcfbf8; color: #17181c; border-top: 4px solid #0e221d; border: 1px solid #d8cebe;">
            <h2 style="font-size: 1.35rem; color: #0f1c2e; margin-top: 0;">${escapeHtml(post.powerOfThreeTitle || 'The Power of 3 · Three Supportive Shifts')}</h2>
            <p style="margin-bottom: 1rem;">Move at a pace that fits your week—each step below offers gentle phrasing and a simple rhythm you can adapt naturally with your team.</p>
            <ol style="padding-left: 0; margin-bottom: 0;">
              ${renderStepItemHtml(1, post.threeStepSolution.step1)}
              ${renderStepItemHtml(2, post.threeStepSolution.step2)}
              ${renderStepItemHtml(3, post.threeStepSolution.step3)}
            </ol>
          </section>`
      : '';

    const diagramHtml = post.diagram
      ? `
          <figure style="margin: 1.75rem 0; padding: 1.25rem; background: #0b1322; color: #f8f6f0; border: 1px solid #2b3f5e;">
            <h2 style="font-size: 1.3rem; color: #ebd071; margin-top: 0;">Visual Shift Blueprint &amp; Research Benchmarks</h2>
            <figcaption style="font-style: italic; color: #cbd5e1; margin-bottom: 0.75rem;">${escapeHtml(post.diagram.caption)}</figcaption>
            <pre aria-label="Operating Shift Diagram" style="overflow-x: auto; padding: 1rem; background: #070b14; color: #ebd071; font-size: 0.85rem; line-height: 1.5;">${escapeHtml((post.diagram.asciiFlow || '').trim())}</pre>
            ${
              Array.isArray(post.diagram.metricComparison) && post.diagram.metricComparison.length > 0
                ? `
            <table style="width: 100%; border-collapse: collapse; margin-top: 1rem; text-align: left; color: #f8f6f0;">
              <caption style="text-align: left; font-weight: bold; margin-bottom: 0.5rem; color: #cbd5e1;">Observed Research Shifts for ${escapeHtml(post.title)}</caption>
              <thead>
                <tr style="border-bottom: 1px solid #334155;">
                  <th scope="col" style="padding: 0.5rem;">Performance Dimension</th>
                  <th scope="col" style="padding: 0.5rem;">Current Pattern</th>
                  <th scope="col" style="padding: 0.5rem;">Evolved Design</th>
                </tr>
              </thead>
              <tbody>
                ${post.diagram.metricComparison
                  .map(
                    (row) => `
                <tr style="border-bottom: 1px solid #1e293b;">
                  <th scope="row" style="padding: 0.5rem;">${escapeHtml(row.label)}</th>
                  <td style="padding: 0.5rem;">${escapeHtml(row.brokenState)}</td>
                  <td style="padding: 0.5rem; color: #ebd071; font-weight: bold;">${escapeHtml(row.sovereignState)}</td>
                </tr>`
                  )
                  .join('')}
              </tbody>
            </table>`
                : ''
            }
          </figure>`
      : '';

    const bigQuestionHtml = post.theBigQuestion
      ? `
          <section style="margin-top: 1.75rem; padding: 1.25rem; background: #141416; color: #f8f6f0; border: 2px solid #d4af37;">
            <h2 style="font-size: 1.3rem; color: #ebd071; margin-top: 0;">The Deeper Question: "${escapeHtml(post.theBigQuestion.question)}"</h2>
            <p>${escapeHtml(post.theBigQuestion.answer)}</p>
            <p style="margin-bottom: 0;"><strong>Gentle Shift:</strong> ${escapeHtml(post.theBigQuestion.actionableShift)}</p>
          </section>`
      : '';

    const bookExcerptHtml = post.bookExcerpt
      ? `
          <section style="margin-top: 1.75rem; padding: 1.25rem; background: #faf6ee; border-left: 4px solid #9d7b38;">
            <h2 style="font-size: 1.2rem; margin-top: 0;">${escapeHtml(post.bookExcerpt.chapter)}</h2>
            <blockquote style="font-style: italic; margin: 0.5rem 0;">"${escapeHtml(post.bookExcerpt.passage)}"</blockquote>
            <p style="margin-bottom: 0;"><strong>Reflection:</strong> ${escapeHtml(post.bookExcerpt.reflectionPrompt)}</p>
          </section>`
      : '';

    const takeawaysHtml = (post.keyTakeaways || []).length
      ? `
          <section class="article-takeaways" style="margin-top: 1.75rem; padding: 1.35rem; background: #faf6ee; border: 2px solid #d4af37;">
            <h2 style="font-size: 1.3rem; margin-top: 0; color: #0f1c2e;">Highlighted Key Takeaways · Worth Keeping</h2>
            <ul style="padding-left: 1.25rem; margin-bottom: 0;">
              ${post.keyTakeaways.map((t) => `<li style="margin-bottom: 0.5rem; font-weight: bold; color: #0f1c2e;">${escapeHtml(t)}</li>`).join('')}
            </ul>
            ${post.introspectiveQuestion ? `<p style="margin-top: 1rem; font-style: italic;"><strong>A Quiet Question to Sit With:</strong> "${escapeHtml(post.introspectiveQuestion)}"</p>` : ''}
          </section>`
      : '';

    const faqHtml = (post.faqItems || []).length
      ? `
          <section style="margin-top: 1.75rem;" itemscope itemtype="https://schema.org/FAQPage">
            <h2 style="font-size: 1.35rem;">Reader Questions &amp; Practical Answers</h2>
            <dl>
              ${post.faqItems
                .map(
                  (f) => `
                <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
                  <dt itemprop="name" style="font-weight: bold; margin-top: 0.9rem;">${escapeHtml(f.question)}</dt>
                  <dd itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer" style="margin: 0.25rem 0 0.75rem 0;"><span class="faq-answer-text" itemprop="text">${escapeHtml(f.answer)}</span></dd>
                </div>`
                )
                .join('')}
            </dl>
          </section>`
      : '';

    const directAnswerHtml = post.aeoDirectAnswer
      ? `
          <div class="article-direct-answer" style="background: #eef3f9; border-left: 4px solid #0f1c2e; padding: 1.15rem; margin: 1.25rem 0;">
            <p style="font-weight: bold; margin: 0 0 0.5rem 0;">${escapeHtml(post.aeoDirectAnswer.coreDefinition)}</p>
            <p style="margin: 0; font-size: 0.95rem; color: #334155;"><strong>Practical Shift:</strong> ${escapeHtml(post.aeoDirectAnswer.executiveActionSnippet)}</p>
          </div>`
      : '';

    const newsletterClosingHtml = `
          <section style="margin-top: 1.75rem; padding: 1.25rem; background: #0b1322; color: #f8f6f0; border-left: 4px solid #d4af37;">
            <h2 style="font-size: 1.2rem; color: #ebd071; margin-top: 0;">Blog Closing &amp; Next Thread</h2>
            <p style="margin: 0 0 0.75rem 0;">You do not have to untangle everything at once. Choosing just one small idea from above and trying it kindly with your team brings noticeable relief within days.</p>
            ${post.curiosityNextLoop ? `<p style="margin: 0 0 0.75rem 0; font-style: italic; color: #f3e5ab;"><strong>Coming Up Next:</strong> ${escapeHtml(post.curiosityNextLoop)}</p>` : ''}
            <p style="margin: 0; color: #cbd5e1;"><strong>Need help implementing and embedding this?</strong> ${escapeHtml(post.tulcSolutionCallout || 'Want calm support embedding these rhythms with your team? We are ready whenever you wish.')}</p>
          </section>`;

    const graphNodes = [
      {
        '@type': 'Article',
        '@id': `${SITE_URL}${canonicalPath}#article`,
        headline: post.title,
        description: post.executiveSummary || post.subtitle,
        image: articleImage,
        datePublished: '2026-08-01T08:00:00+00:00',
        dateModified: LAST_MODIFIED_ISO,
        articleSection: post.category,
        keywords: (post.keywords || []).join(', '),
        inLanguage: 'en',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: [
            '.article-direct-answer',
            '.article-how-to',
            '.article-takeaways',
            '.faq-answer-text',
          ],
        },
        author: { '@id': `${SITE_URL}/#suchita-sancheti` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${SITE_URL}${canonicalPath}`,
        },
      },
      buildBreadcrumbSchema(canonicalPath, post.title, {
        name: 'Executive Blog',
        path: '/library',
      }),
    ];

    if (post.threeStepSolution) {
      graphNodes.push({
        '@type': 'HowTo',
        name: post.powerOfThreeTitle || `Practical 3-Step Guide: ${post.title}`,
        description: post.executiveSummary || post.subtitle,
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: post.threeStepSolution.step1.title,
            text: `${post.threeStepSolution.step1.action} Outcome: ${post.threeStepSolution.step1.deliverable}`,
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: post.threeStepSolution.step2.title,
            text: `${post.threeStepSolution.step2.action} Outcome: ${post.threeStepSolution.step2.deliverable}`,
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: post.threeStepSolution.step3.title,
            text: `${post.threeStepSolution.step3.action} Outcome: ${post.threeStepSolution.step3.deliverable}`,
          },
        ],
      });
    }

    if (post.diagram && Array.isArray(post.diagram.metricComparison) && post.diagram.metricComparison.length > 0) {
      graphNodes.push({
        '@type': 'Dataset',
        name: `Observed Research Shifts — ${post.title}`,
        description: post.diagram.caption,
        creator: { '@id': `${SITE_URL}/#suchita-sancheti` },
        variableMeasured: post.diagram.metricComparison.map(
          (row) => `${row.label}: Current Pattern (${row.brokenState}) vs. Evolved Design (${row.sovereignState})`
        ),
      });
    }

    if (post.faqItems && post.faqItems.length > 0) {
      graphNodes.push({
        '@type': 'FAQPage',
        mainEntity: post.faqItems.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      });
    }

    return {
      path: canonicalPath,
      name: post.title,
      title: `${post.title} | The Unbounded Leadership Co.`,
      description: post.executiveSummary || post.subtitle,
      keywords: (post.keywords || []).join(', '),
      image: articleImage,
      type: 'article',
      bodyHtml: wrapPageBody(`
        <article>
          <p style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; color: #9d7b38; font-weight: bold;">
            ${escapeHtml(post.category)} · ${escapeHtml(post.readTime)} · Executive Blog
          </p>
          <h1 style="font-size: 2.2rem; font-weight: bold; margin: 0.5rem 0 0.75rem; line-height: 1.2;">${escapeHtml(post.title)}</h1>
          <p style="font-size: 1.1rem; font-style: italic; color: #57534e; margin-bottom: 1.25rem;">${escapeHtml(post.subtitle)}</p>
          ${post.imageUrl ? `<img src="${escapeHtml(post.imageUrl)}" alt="${escapeHtml(post.title)}" style="width: 100%; max-height: 420px; object-fit: cover; margin-bottom: 1.25rem;" />` : ''}
          ${directAnswerHtml}
          ${conversationalLetterHtml}
          ${post.controversialOpening ? `<blockquote style="margin: 1.25rem 0; padding-left: 1rem; border-left: 3px solid #9d7b38; font-style: italic;">"${escapeHtml(post.controversialOpening)}"</blockquote>` : ''}
          ${researchCitationHtml}
          ${problemMythHtml}
          ${sectionsHtml}
          ${paraStoryHtml}
          ${threeStepHtml}
          ${diagramHtml}
          ${bigQuestionHtml}
          ${bookExcerptHtml}
          ${takeawaysHtml}
          ${faqHtml}
          ${newsletterClosingHtml}
          <nav aria-label="Blog Navigation" style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #ded6c5; display: flex; gap: 1.5rem; flex-wrap: wrap;">
            <a href="/library" style="color: #9d7b38; font-weight: bold;">← All 18 Blog Articles</a>
            <a href="/assessment" style="color: #17181c; font-weight: bold;">Take Free 60-Second Assessment →</a>
            <a href="/services" style="color: #17181c; font-weight: bold;">Explore Advisory Services →</a>
          </nav>
        </article>
      `),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': graphNodes,
      },
    };
  });

  return [...primaryPages, ...articlePages];
}

/**
 * Alias routes that resolve to a canonical subpage.
 * Each alias emits <link rel="canonical" href="https://theunboundedleadership.com<CANONICAL>">
 * so duplicate URLs consolidate link equity cleanly to the single canonical URL.
 */
export const ROUTE_ALIASES = {
  '/diagnostic': '/assessment',
  '/audit': '/assessment',
  '/simple-test': '/assessment',
  '/founder-assessment': '/assessment',
  '/deep-assessment': '/assessment',
  '/forensic-diagnostic': '/assessment',
  '/war-room': '/assessment',
  '/5-domains': '/domains',
  '/framework': '/domains',
  '/methodology': '/domains',
  '/partnerships': '/services',
  '/retainer': '/services',
  '/mandates': '/services',
  '/products': '/shop',
  '/toolkits': '/shop',
  '/vault': '/shop',
  '/store': '/shop',
  '/documents': '/shop',
  '/publications': '/shop',
  '/blueprints': '/shop',
  '/dispatches': '/library',
  '/blogs': '/library',
  '/blog': '/library',
  '/articles': '/library',
  '/article': '/library',
  '/dispatch': '/library',
  '/video': '/briefing',
  '/founder-briefing': '/briefing',
  '/founder': '/about',
  '/vision-mission': '/about',
  '/inquiry': '/contact',
  '/intake': '/contact',
  '/calendly': '/booking',
  '/calendar': '/booking',
  '/schedule': '/booking',
  '/clearance': '/portal',
  '/client-portal': '/portal',
  '/proof': '/case-studies',
  '/outcomes': '/case-studies',
  '/faqs': '/faq',
  '/questions': '/faq',
  '/terms': '/privacy',
  '/privacy-policy': '/privacy',
};

/**
 * Transforms an HTML template (either dist/index.html or root index.html)
 * into a route-specific, self-canonicalized, crawler-ready HTML document.
 */
export function renderRouteHtml(templateHtml, routeSpec) {
  const canonicalUrl = `${SITE_URL}${routeSpec.path}`;
  const titleEsc = escapeHtml(routeSpec.title);
  const descEsc = escapeHtml(routeSpec.description);
  const keywordsEsc = escapeHtml(routeSpec.keywords || '');
  const imageEsc = escapeHtml(routeSpec.image || DEFAULT_IMAGE);
  const ogType = escapeHtml(routeSpec.type || 'website');
  const robotsContent = escapeHtml(
    routeSpec.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  );

  let html = templateHtml;

  // Replace <title>
  html = html.replace(/<title>[^<]*<\/title>/i, () => `<title>${titleEsc}</title>`);

  // Replace meta tags using strict single-tag regexes ([^>]*) so adjacent tags are never consumed
  html = html.replace(
    /<meta\b[^>]*\bname="title"[^>]*>/i,
    () => `<meta name="title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\b[^>]*\bname="description"[^>]*>/i,
    () => `<meta name="description" content="${descEsc}" />`
  );
  if (keywordsEsc) {
    html = html.replace(
      /<meta\b[^>]*\bname="keywords"[^>]*>/i,
      () => `<meta name="keywords" content="${keywordsEsc}" />`
    );
  }
  html = html.replace(
    /<meta\b[^>]*\bname="robots"[^>]*>/i,
    () => `<meta name="robots" content="${robotsContent}" />`
  );

  // Replace canonical URL (CRITICAL: self-referencing canonical, never "/")
  html = html.replace(
    /<link\b[^>]*\brel="canonical"[^>]*>/i,
    () => `<link rel="canonical" href="${canonicalUrl}" />`
  );

  // Replace Open Graph tags
  html = html.replace(
    /<meta\b[^>]*\bproperty="og:type"[^>]*>/i,
    () => `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\b[^>]*\bproperty="og:url"[^>]*>/i,
    () => `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\b[^>]*\bproperty="og:title"[^>]*>/i,
    () => `<meta property="og:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\b[^>]*\bproperty="og:description"[^>]*>/i,
    () => `<meta property="og:description" content="${descEsc}" />`
  );
  html = html.replace(
    /<meta\b[^>]*\bproperty="og:image"[^>]*>/i,
    () => `<meta property="og:image" content="${imageEsc}" />`
  );

  // Replace Twitter tags
  html = html.replace(
    /<meta\b[^>]*\bname="twitter:url"[^>]*>/i,
    () => `<meta name="twitter:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\b[^>]*\bname="twitter:title"[^>]*>/i,
    () => `<meta name="twitter:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\b[^>]*\bname="twitter:description"[^>]*>/i,
    () => `<meta name="twitter:description" content="${descEsc}" />`
  );
  html = html.replace(
    /<meta\b[^>]*\bname="twitter:image"[^>]*>/i,
    () => `<meta name="twitter:image" content="${imageEsc}" />`
  );

  // Append route-specific JSON-LD right before </head>
  if (routeSpec.jsonLd) {
    const safeJsonLd = JSON.stringify(routeSpec.jsonLd).replace(/</g, '\\u003c');
    const routeJsonLdScript = `    <script type="application/ld+json" id="route-prerender-jsonld">${safeJsonLd}</script>\n  </head>`;
    html = html.replace(/<\/head>/i, () => routeJsonLdScript);
  }

  // Replace pre-rendered body content inside <div id="root">...</div> (works for both dev and Vite dist builds)
  if (routeSpec.bodyHtml) {
    html = html.replace(
      /<div id="root">[\s\S]*?<\/footer>\s*<\/div>/i,
      () => `<div id="root">${routeSpec.bodyHtml}\n    </div>`
    );
  }

  return html;
}
