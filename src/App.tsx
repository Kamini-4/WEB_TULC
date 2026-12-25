import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VideoBriefingSection } from './components/VideoBriefingSection';
import { AboutSection } from './components/AboutSection';
import { PartnershipPathways } from './components/PartnershipPathways';
import { ConfidentialInquiry } from './components/ConfidentialInquiry';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { SEOHead } from './components/SEOHead';
import { PartnershipModelId, PartnershipPathway } from './types';
import { ArrowLeft, Loader2, Copy, CheckCircle2 } from 'lucide-react';
import { SimpleNeedsTest } from './components/SimpleNeedsTest';
import { DomainPreviewBanner } from './components/DomainPreviewBanner';
import { InstitutionalCaseStudies } from './components/InstitutionalCaseStudies';
import { ShopDocument } from './components/ExecutiveShop';
import { ExecutiveNextStepGuide } from './components/ExecutiveNextStepGuide';
import { PageScrollNavigator } from './components/PageScrollNavigator';

// Dynamic Code Splitting for Secondary Routes Only
const ExecutiveShop = lazy(() =>
  import('./components/ExecutiveShop').then((m) => ({ default: m.ExecutiveShop }))
);
const BlogSection = lazy(() =>
  import('./components/BlogSection').then((m) => ({ default: m.BlogSection }))
);
const PrivacyPolicy = lazy(() =>
  import('./components/PrivacyPolicy').then((m) => ({ default: m.PrivacyPolicy }))
);
const InstitutionalPortal = lazy(() =>
  import('./components/InstitutionalPortal').then((m) => ({
    default: m.InstitutionalPortal,
  }))
);
const CalendlyBookingView = lazy(() =>
  import('./components/CalendlyBookingView').then((m) => ({
    default: m.CalendlyBookingView,
  }))
);
const FAQPage = lazy(() =>
  import('./components/FAQPage').then((m) => ({ default: m.FAQPage }))
);
const ExecutiveFocusBlueprint = lazy(() =>
  import('./components/ExecutiveFocusBlueprint').then((m) => ({
    default: m.ExecutiveFocusBlueprint,
  }))
);

export type AppView =
  | 'home'
  | 'test'
  | 'library'
  | 'about'
  | 'shop'
  | 'case-studies'
  | 'privacy'
  | 'contact'
  | 'portal'
  | 'briefing'
  | 'partnerships'
  | 'booking'
  | 'faq';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [assessmentTab, setAssessmentTab] = useState<'assessment' | 'model'>('assessment');
  const [selectedPartnership, setSelectedPartnership] = useState<PartnershipModelId>('retainer');
  const [inquiryContext, setInquiryContext] = useState<string>('');
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const copyPageUrl = (path: string) => {
    try {
      const fullUrl = `${window.location.origin}${path}`;
      navigator.clipboard.writeText(fullUrl);
      setCopiedPath(path);
      setTimeout(() => setCopiedPath(null), 2000);
    } catch {
      setCopiedPath(path);
      setTimeout(() => setCopiedPath(null), 2000);
    }
  };

  // Map clean URL paths to unified view modes (diagnostic & operational model consolidated into 'test')
  const resolveRouteFromLocation = (): {
    view: AppView;
    tab: 'assessment' | 'model';
  } => {
    const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    const rawHash = window.location.hash.replace('#', '').toLowerCase();
    const route = rawPath || rawHash;

    if (
      route === 'assessment' ||
      route === 'simple-test' ||
      route === 'audit' ||
      route === 'founder-assessment' ||
      route === 'diagnostic' ||
      route === 'deep-assessment' ||
      route === 'forensic-diagnostic' ||
      route === 'war-room'
    ) {
      return { view: 'test', tab: 'assessment' };
    } else if (route === 'domains' || route === '5-domains' || route === 'framework') {
      return { view: 'test', tab: 'model' };
    } else if (
      route === 'shop' ||
      route === 'store' ||
      route === 'documents' ||
      route === 'publications' ||
      route === 'blueprints' ||
      route === 'toolkits'
    ) {
      return { view: 'shop', tab: 'assessment' };
    } else if (
      route === 'blog' ||
      route === 'blogs' ||
      route === 'library' ||
      route === 'dispatches' ||
      route === 'articles' ||
      route.startsWith('library/') ||
      route.startsWith('blogs/') ||
      route.startsWith('blog/') ||
      route.startsWith('articles/') ||
      route.startsWith('article/') ||
      route.startsWith('dispatches/') ||
      route.startsWith('dispatch/')
    ) {
      return { view: 'library', tab: 'assessment' };
    } else if (route === 'about' || route === 'vision-mission' || route === 'founder' || route === 'comparison') {
      return { view: 'about', tab: 'assessment' };
    } else if (route === 'briefing' || route === 'video' || route === 'founder-briefing') {
      return { view: 'briefing', tab: 'assessment' };
    } else if (route === 'partnerships' || route === 'services' || route === 'retainer') {
      return { view: 'partnerships', tab: 'assessment' };
    } else if (route === 'privacy' || route === 'privacy-policy' || route === 'terms') {
      return { view: 'privacy', tab: 'assessment' };
    } else if (route === 'contact' || route === 'inquiry') {
      return { view: 'contact', tab: 'assessment' };
    } else if (
      route === 'booking' ||
      route === 'schedule' ||
      route === 'calendly' ||
      route === 'calendar'
    ) {
      return { view: 'booking', tab: 'assessment' };
    } else if (
      route === 'portal' ||
      route === 'clearance' ||
      route === 'client-portal' ||
      route === 'gate'
    ) {
      return { view: 'portal', tab: 'assessment' };
    } else if (route === 'proof' || route === 'case-studies') {
      return { view: 'case-studies', tab: 'assessment' };
    } else if (route === 'faq' || route === 'faqs' || route === 'questions') {
      return { view: 'faq', tab: 'assessment' };
    }
    return { view: 'home', tab: 'assessment' };
  };

  useEffect(() => {
    const handleUrlChange = () => {
      const { view, tab } = resolveRouteFromLocation();
      setCurrentView(view);
      setAssessmentTab(tab);

      const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();

      if (rawPath === 'comparison' || rawPath === 'outcomes') {
        setTimeout(() => {
          const el = document.getElementById('comparison');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return;
      }

      if (window.location.hash && !window.location.hash.startsWith('#faq-')) {
        const hash = window.location.hash.replace('#', '').toLowerCase();
        let cleanPath = '/';
        if (
          hash === 'assessment' ||
          hash === 'simple-test' ||
          hash === 'audit' ||
          hash === 'founder-assessment' ||
          hash === 'diagnostic' ||
          hash === 'war-room'
        ) {
          cleanPath = '/assessment';
        } else if (hash === 'domains' || hash === '5-domains' || hash === 'framework') {
          cleanPath = '/domains';
        } else if (
          hash === 'shop' ||
          hash === 'store' ||
          hash === 'publications' ||
          hash === 'blueprints' ||
          hash === 'toolkits'
        ) {
          cleanPath = '/shop';
        } else if (
          hash === 'blogs' ||
          hash === 'library' ||
          hash === 'dispatches' ||
          hash === 'articles'
        ) {
          cleanPath = '/library';
        } else if (hash === 'about' || hash === 'vision-mission' || hash === 'founder') {
          cleanPath = '/about';
        } else if (hash === 'briefing' || hash === 'video' || hash === 'founder-briefing') {
          cleanPath = '/briefing';
        } else if (hash === 'partnerships' || hash === 'services' || hash === 'retainer') {
          cleanPath = '/services';
        } else if (hash === 'privacy' || hash === 'privacy-policy' || hash === 'terms') {
          cleanPath = '/privacy';
        } else if (hash === 'contact' || hash === 'inquiry') {
          cleanPath = '/contact';
        } else if (
          hash === 'booking' ||
          hash === 'schedule' ||
          hash === 'calendly' ||
          hash === 'calendar'
        ) {
          cleanPath = '/booking';
        } else if (
          hash === 'portal' ||
          hash === 'clearance' ||
          hash === 'client-portal' ||
          hash === 'gate'
        ) {
          cleanPath = '/portal';
        } else if (hash === 'proof' || hash === 'case-studies') {
          cleanPath = '/case-studies';
        } else if (hash === 'faq' || hash === 'faqs' || hash === 'questions') {
          cleanPath = '/faq';
        } else if (hash === 'comparison' || hash === 'outcomes') {
          cleanPath = '/comparison';
        }

        try {
          window.history.replaceState(null, '', cleanPath);
        } catch {}
      }

      if (window.location.hash && window.location.hash.startsWith('#faq-')) {
        const targetId = window.location.hash.replace('#', '');
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    handleUrlChange();
    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  const navigateTo = (target: string) => {
    let targetPath = '/';
    let targetView: AppView = 'home';
    let targetTab: 'assessment' | 'model' = 'assessment';
    let shouldScrollToSection: string | null = null;

    if (target === 'top' || target === 'home') {
      targetView = 'home';
      targetPath = '/';
    } else if (
      target === 'assessment' ||
      target === 'test' ||
      target === 'simple-test' ||
      target === 'audit' ||
      target === 'founder-assessment' ||
      target === 'diagnostic' ||
      target === 'deep-assessment' ||
      target === 'forensic-diagnostic' ||
      target === 'war-room'
    ) {
      targetView = 'test';
      targetPath = '/assessment';
      targetTab = 'assessment';
    } else if (target === 'domains' || target === '5-domains' || target === 'framework') {
      targetView = 'test';
      targetPath = '/domains';
      targetTab = 'model';
    } else if (
      target === 'blog' ||
      target === 'blogs' ||
      target === 'library' ||
      target === 'dispatches' ||
      target === 'articles'
    ) {
      targetView = 'library';
      targetPath = '/library';
    } else if (target === 'about' || target === 'founder') {
      targetView = 'about';
      targetPath = '/about';
    } else if (target === 'briefing' || target === 'video' || target === 'founder-briefing') {
      targetView = 'briefing';
      targetPath = '/briefing';
    } else if (target === 'partnerships' || target === 'services' || target === 'retainer') {
      targetView = 'partnerships';
      targetPath = '/services';
    } else if (
      target === 'comparison' ||
      target === 'outcomes' ||
      target === 'versus' ||
      target === 'table'
    ) {
      targetView = 'home';
      targetPath = '/';
      shouldScrollToSection = 'comparison';
    } else if (
      target === 'shop' ||
      target === 'store' ||
      target === 'publications' ||
      target === 'blueprints' ||
      target === 'toolkits'
    ) {
      targetView = 'shop';
      targetPath = '/shop';
    } else if (target === 'privacy' || target === 'privacy-policy' || target === 'terms') {
      targetView = 'privacy';
      targetPath = '/privacy';
    } else if (target === 'contact' || target === 'inquiry') {
      targetView = 'contact';
      targetPath = '/contact';
    } else if (
      target === 'booking' ||
      target === 'schedule' ||
      target === 'calendly' ||
      target === 'calendar'
    ) {
      targetView = 'booking';
      targetPath = '/booking';
    } else if (
      target === 'portal' ||
      target === 'clearance' ||
      target === 'client-portal' ||
      target === 'gate'
    ) {
      targetView = 'portal';
      targetPath = '/portal';
    } else if (target === 'proof' || target === 'case-studies') {
      targetView = 'case-studies';
      targetPath = '/case-studies';
    } else if (target === 'faq' || target === 'faqs' || target === 'questions') {
      targetView = 'faq';
      targetPath = '/faq';
    } else {
      targetView = 'home';
      targetPath = '/';
      shouldScrollToSection = target;
    }

    setCurrentView(targetView);
    setAssessmentTab(targetTab);

    try {
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState(null, '', targetPath);
      }
    } catch {}

    if (shouldScrollToSection) {
      setTimeout(() => {
        const el = document.getElementById(shouldScrollToSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenConsultationWithModel = (model: PartnershipPathway) => {
    setSelectedPartnership(model.id);
    setInquiryContext(`Partnership Track Selected: ${model.name} (${model.cadence})`);
    navigateTo('contact');
  };

  const handleConsultationRequestFromDiagnostic = (data: Record<string, unknown>) => {
    setInquiryContext(
      `Diagnostic Outcome Calibration: Priority domain flagged as ${
        String(data.priorityDomain || 'Executive Focus')
      } (Score: ${String(data.score ?? 'N/A')}/100). Requesting confidential review.`
    );
    navigateTo('contact');
  };

  const handleConsultationRequestFromBlog = (articleTitle?: string) => {
    setInquiryContext(
      articleTitle
        ? `Executive Blog Inquiry: Follow-up regarding blog article "${articleTitle}".`
        : 'Executive Blog Inquiry: General blog inquiry.'
    );
    navigateTo('contact');
  };

  const handleInquireDocument = (doc: ShopDocument) => {
    setInquiryContext(
      `Institutional Publication Order: Requesting official copy of "${doc.title}" (${doc.priceFormatted} · 100% credited toward retainer/assessment).`
    );
    navigateTo('contact');
  };

  const handleReferenceBriefingFromCaseStudy = (dossierLabel?: string) => {
    setInquiryContext(
      dossierLabel
        ? `Private NDA Reference Briefing: Requesting confidential dialogue regarding anonymous dossier "${dossierLabel}".`
        : 'Private NDA Reference Briefing: Requesting confidential discussion and anonymized mandate references under Chatham House rules.'
    );
    navigateTo('contact');
  };

  const renderSubpageBreadcrumb = (title: string, subtitle: string, directPath?: string) => {
    const isCopied = directPath ? copiedPath === directPath : false;
    return (
      <div className="bg-gradient-to-r from-[#0d1526] via-[#101e33] to-[#0d1526] border-b border-[#d4af37]/30 py-2.5 px-3 sm:px-6 lg:px-8 text-[#f8f6f0]">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={() => navigateTo('home')}
              aria-label="Go back to Home"
              title="Go back to Home"
              className="p-2 -ml-1 rounded-full text-[#ebd071] hover:text-[#ffffff] hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-center min-w-[40px] min-h-[40px] shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            {directPath && (
              <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                <span className="hidden md:inline text-[11px] font-mono text-[#94a3b8] shrink-0">
                  Direct link:
                </span>
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-xs bg-[#172844] border border-[#d4af37]/50 text-[#ebd071] truncate max-w-[150px] sm:max-w-[260px]">
                  {directPath}
                </span>
                <button
                  onClick={() => copyPageUrl(directPath)}
                  title={`Copy direct link for ${directPath}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-medium rounded-xs bg-white/10 hover:bg-[#d4af37] text-[#f8f6f0] hover:text-[#0d1526] border border-white/15 transition-colors cursor-pointer min-h-[30px] shrink-0"
                >
                  {isCopied ? (
                    <>
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-300 font-bold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span className="hidden min-[380px]:inline">Copy Link</span>
                      <span className="min-[380px]:hidden">Copy</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
          <div className="text-left sm:text-right sm:ml-auto min-w-0">
            <span className="text-xs font-bold text-[#ebd071] uppercase tracking-wider">{title}</span>
            <span className="hidden md:inline text-xs text-[#cbd5e1] ml-2 font-mono">
              · {subtitle}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-dvh w-full overflow-x-clip bg-[#f8f6f0] text-[#17181c] flex flex-col font-serif selection:bg-[#17181c] selection:text-[#f8f6f0] pb-[calc(4rem+env(safe-area-inset-bottom,0px))] md:pb-0">
      <Header
        onNavigate={navigateTo}
        onLaunchDiagnostic={() => {
          if (currentView === 'home') {
            const el = document.getElementById('assessment-hub');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
              return;
            }
          }
          navigateTo('test');
        }}
        currentView={currentView}
      />

      <main className="flex-1 w-full min-w-0">
        {/* 1. STREAMLINED LANDING PAGE */}
        {currentView === 'home' && (
          <>
            <SEOHead
              title="Fractional COO & Leadership Consulting | Unbounded Leadership"
              description="Scale beyond founder dependency in 90 days. Fractional COO and leadership architecture by Suchita Sancheti to reclaim 15+ hrs/wk and speed up decisions."
              canonicalPath="/"
              keywords="fractional COO India, founder dependency consulting, leadership consulting Mumbai, executive coaching Bengaluru, family offices India, growth-stage startups India, 90-day operating system"
            />

            <HeroSection
              onLaunchDiagnostic={() => {
                const el = document.getElementById('assessment-hub');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigateTo('test');
                }
              }}
              onExplorePartnerships={() => {
                const el = document.getElementById('partnerships');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigateTo('partnerships');
                }
              }}
            />

            {/* Official Founder Stage Banner + Animated Where-To-Go-Next 4-Step Rail */}
            <ExecutiveNextStepGuide
              onWatchBriefing={() => {
                document.getElementById('briefing')?.scrollIntoView({ behavior: 'smooth' });
              }}
              onStartAssessment={() => {
                const el = document.getElementById('assessment-hub');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigateTo('test');
                }
              }}
              onViewDomains={() => {
                const el = document.getElementById('domains-preview');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigateTo('domains');
                }
              }}
              onExploreServices={() => {
                const el = document.getElementById('partnerships');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigateTo('partnerships');
                }
              }}
            />

            {/* Direct Founder Video Briefing (Now Live on Homepage) */}
            <VideoBriefingSection
              onOpenConsultation={() => navigateTo('contact')}
              onTakeTest={() => {
                const el = document.getElementById('assessment-hub');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigateTo('test');
                }
              }}
            />

            {/* Unified 60-Sec Diagnostic & 5-Domain Operational Model */}
            <SimpleNeedsTest
              key={`home-${assessmentTab}`}
              initialViewTab={assessmentTab}
              onConsultationRequest={handleConsultationRequestFromDiagnostic}
              onExplorePartnerships={() => navigateTo('partnerships')}
            />

            {/* 5 Core Leadership Systems Overview (Homepage H2 + 5 Searchable Pillar H3s) */}
            <DomainPreviewBanner
              onOpenDomains={() => navigateTo('domains')}
              onTakeTest={() => {
                const el = document.getElementById('assessment-hub');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigateTo('test');
                }
              }}
            />

            <AboutSection onOpenConsultation={() => navigateTo('contact')} />

            <InstitutionalCaseStudies
              previewMode
              onViewAllCaseStudies={() => navigateTo('case-studies')}
              onLaunchAssessment={() => {
                const el = document.getElementById('assessment-hub');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigateTo('test');
                }
              }}
              onRequestReferenceBriefing={handleReferenceBriefingFromCaseStudy}
            />

            <div id="partnerships" className="scroll-mt-16">
              <PartnershipPathways
                selectedModelId={selectedPartnership}
                onSelectModel={(id) => setSelectedPartnership(id)}
                onOpenConsultationWithModel={handleOpenConsultationWithModel}
              />
            </div>

            <ConfidentialInquiry
              initialPartnership={selectedPartnership}
              initialContext={inquiryContext}
            />
          </>
        )}

        {/* 2. UNIFIED ASSESSMENT & OPERATIONAL MODEL VIEW */}
        {currentView === 'test' && (
          <div>
            <SEOHead
              title={
                assessmentTab === 'model'
                  ? '5-Domain Leadership Operating Model | TULC'
                  : '60-Second Founder Dependency Assessment | TULC'
              }
              description={
                assessmentTab === 'model'
                  ? 'Explore our 5 canonical domains: Executive Focus, Delegation Fidelity, Decision Speed, Peer Accountability, and Business Independence.'
                  : 'Score executive autonomy 0–100 across 5 core leadership domains, calculate weekly delay costs, and export a 90-day roadmap PDF.'
              }
              canonicalPath={assessmentTab === 'model' ? '/domains' : '/assessment'}
              keywords="5-domain operating model, founder dependency assessment, fractional COO India, executive focus, delegation fidelity, decision speed, peer accountability, business independence"
            />
            {renderSubpageBreadcrumb(
              assessmentTab === 'model'
                ? '5-Domain Executive Operating Model'
                : '60-Sec Assessment & Operational Model',
              assessmentTab === 'model'
                ? 'Executive Focus · Delegation · Decision Speed · Peer Accountability · Independence'
                : 'Instant Score · Cost of Inaction · 5-Phase 90-Day PDF Report',
              assessmentTab === 'model' ? '/domains' : '/assessment'
            )}
            <SimpleNeedsTest
              key={`view-${assessmentTab}`}
              initialViewTab={assessmentTab}
              onConsultationRequest={handleConsultationRequestFromDiagnostic}
              onExplorePartnerships={() => navigateTo('partnerships')}
            />
          </div>
        )}

        {/* 3. EXECUTIVE BLOG */}
        {currentView === 'library' && (
          <div>
            {renderSubpageBreadcrumb(
              'Executive Blog',
              '18 Executive Blog Articles by Suchita Sancheti',
              window.location.pathname.startsWith('/library/')
                ? window.location.pathname
                : '/library'
            )}
            <Suspense
              fallback={
                <div className="py-20 text-center text-[#9d7b38] font-mono text-xs flex justify-center items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading Executive Blog...
                </div>
              }
            >
              <BlogSection onOpenConsultation={handleConsultationRequestFromBlog} />
            </Suspense>
          </div>
        )}

        {/* 4. EXECUTIVE TOOLKITS */}
        {currentView === 'shop' && (
          <div>
            <SEOHead
              title="Executive Blueprints & Systems | TULC"
              description="Codified institutional blueprints and operating frameworks for founder decoupling and leadership operating systems."
              canonicalPath="/shop"
            />
            {renderSubpageBreadcrumb(
              'Executive Blueprints & Systems Toolkits',
              'Systems Toolkits & Governance Blueprints',
              '/shop'
            )}
            <Suspense
              fallback={
                <div className="py-20 text-center text-[#9d7b38] font-mono text-xs flex justify-center items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading Executive Blueprints...
                </div>
              }
            >
              <ExecutiveShop
                onBackToHome={() => navigateTo('home')}
                onExploreServices={() => navigateTo('partnerships')}
                onInquireDocument={handleInquireDocument}
              />
            </Suspense>
          </div>
        )}

        {/* 5. ABOUT & COMPARISON */}
        {currentView === 'about' && (
          <div>
            <SEOHead
              title={
                window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase() === 'comparison'
                  ? 'TULC vs Traditional Consulting Firms | Comparison'
                  : 'About Suchita Sancheti · Fractional COO India'
              }
              description={
                window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase() === 'comparison'
                  ? 'Compare The Unbounded Leadership Co. with traditional consulting firms and executive coaches across deliverables, CEO time saved, and diligence readiness.'
                  : 'Meet founder Suchita Sancheti, Computer Science Engineer & Industrial Psychologist advising CEOs in Mumbai, Bengaluru, and globally.'
              }
              canonicalPath={
                window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase() === 'comparison'
                  ? '/comparison'
                  : '/about'
              }
            />
            {renderSubpageBreadcrumb(
              window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase() === 'comparison'
                ? 'The Executive Decoupling Ledger'
                : 'The Firm & Founder Suchita Sancheti',
              window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase() === 'comparison'
                ? 'TULC vs. Traditional Advisory Firms & Coaches'
                : 'Vision, Mission & Executive Architecture',
              window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase() === 'comparison'
                ? '/comparison'
                : '/about'
            )}
            <AboutSection onOpenConsultation={() => navigateTo('contact')} />
          </div>
        )}

        {/* 6. ANONYMOUS CASE STUDIES */}
        {currentView === 'case-studies' && (
          <div>
            <SEOHead
              title="Anonymous Executive Case Studies | TULC"
              description="Six anonymized case studies under mutual NDA showing 90-day leadership results across fintech, enterprise AI, logistics, and industrial scale-ups."
              canonicalPath="/case-studies"
              keywords="anonymous case studies, executive leadership case studies, founder decoupling outcomes, Fractional COO India results, 90-day transformation metrics"
            />
            {renderSubpageBreadcrumb(
              'Anonymous Institutional Case Studies',
              '6 Redacted Dossiers · Chatham House Protocol',
              '/case-studies'
            )}
            <InstitutionalCaseStudies
              onLaunchAssessment={() => navigateTo('test')}
              onRequestReferenceBriefing={handleReferenceBriefingFromCaseStudy}
            />
          </div>
        )}

        {/* 7. PRIVACY POLICY */}
        {currentView === 'privacy' && (
          <div>
            <SEOHead
              title="Privacy Policy & Data Covenant | TULC"
              description="Institutional privacy policy, Chatham House confidentiality covenants, and GDPR/CCPA data governance standards."
              canonicalPath="/privacy"
            />
            {renderSubpageBreadcrumb(
              'Privacy Policy & Data Covenant',
              'Institutional Privacy & Governance Standards',
              '/privacy'
            )}
            <Suspense
              fallback={
                <div className="py-20 text-center text-[#9d7b38] font-mono text-xs flex justify-center items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading Privacy Docket...
                </div>
              }
            >
              <PrivacyPolicy
                onBackToHome={() => navigateTo('home')}
                onNavigate={navigateTo}
              />
            </Suspense>
          </div>
        )}

        {/* 8. CONTACT */}
        {currentView === 'contact' && (
          <div>
            <SEOHead
              title="Contact Fractional COO Advisory Desk | TULC"
              description="Request a confidential executive consultation under mutual NDA and Chatham House rules with founder Suchita Sancheti."
              canonicalPath="/contact"
            />
            {renderSubpageBreadcrumb(
              'Confidential Advisory Desk',
              'Mutual NDA & Chatham House Confidentiality',
              '/contact'
            )}
            <ConfidentialInquiry
              initialPartnership={selectedPartnership}
              initialContext={inquiryContext}
            />
          </div>
        )}

        {/* 9. CLIENT PORTAL */}
        {currentView === 'portal' && (
          <div>
            <SEOHead
              title="Client Clearance Portal | TULC"
              description="Authorized client access portal for active Fractional COO and leadership architecture engagements, board directors, and partners."
              canonicalPath="/portal"
            />
            {renderSubpageBreadcrumb(
              'Institutional Clearance Portal',
              'Encrypted Client Access & Stress-Testing Suite',
              '/portal'
            )}
            <Suspense
              fallback={
                <div className="py-20 text-center text-[#9d7b38] font-mono text-xs flex justify-center items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Authenticating Clearance Gateway...
                </div>
              }
            >
              <InstitutionalPortal
                onBackToHome={() => navigateTo('home')}
                onRequestAccess={() => navigateTo('contact')}
              />
            </Suspense>
          </div>
        )}

        {/* 10. VIDEO BRIEFING */}
        {currentView === 'briefing' && (
          <div>
            <SEOHead
              title="Executive Video Briefing | TULC"
              description="Watch founder Suchita Sancheti explain how leadership teams eliminate founder bottlenecks and install clear ownership in 90 days."
              canonicalPath="/briefing"
            />
            {renderSubpageBreadcrumb(
              'Executive Video Briefing',
              'Direct Founder Briefing by Suchita Sancheti',
              '/briefing'
            )}
            <VideoBriefingSection
              onOpenConsultation={() => navigateTo('contact')}
              onTakeTest={() => navigateTo('test')}
            />
          </div>
        )}

        {/* 11. SERVICES & PARTNERSHIPS */}
        {currentView === 'partnerships' && (
          <div>
            <SEOHead
              title="Fractional COO Services & Pricing | TULC"
              description="Explore fixed-fee 14-day diagnostics, 90-day leadership architecture builds, and quarterly Fractional COO retainers in INR and global currencies."
              canonicalPath="/services"
            />
            {renderSubpageBreadcrumb(
              'Services & Fractional COO Retainers',
              '3 Fixed-Scope Engagement Tracks',
              '/services'
            )}
            <div className="py-6 sm:py-8">
              <PartnershipPathways
                selectedModelId={selectedPartnership}
                onSelectModel={(id) => setSelectedPartnership(id)}
                onOpenConsultationWithModel={handleOpenConsultationWithModel}
              />
            </div>
            <Suspense
              fallback={
                <div className="py-12 text-center text-[#9d7b38] font-mono text-xs flex justify-center items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading 90-Day Installation Blueprint...
                </div>
              }
            >
              <ExecutiveFocusBlueprint
                onOpenConsultation={() => navigateTo('contact')}
                onTakeTest={() => navigateTo('test')}
              />
            </Suspense>
          </div>
        )}

        {/* 12. CALENDLY BOOKING */}
        {currentView === 'booking' && (
          <div>
            <SEOHead
              title="Schedule Private Executive Briefing | TULC"
              description="Direct Calendly calendar reservation for 20-minute executive briefing with Suchita Sancheti under Chatham House rules."
              canonicalPath="/booking"
            />
            {renderSubpageBreadcrumb(
              'Executive Scheduling Desk',
              'Direct Calendly Calendar Integration',
              '/booking'
            )}
            <Suspense
              fallback={
                <div className="py-20 text-center text-[#9d7b38] font-mono text-xs flex justify-center items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading Calendar Interface...
                </div>
              }
            >
              <CalendlyBookingView
                onBackToHome={() => navigateTo('home')}
                onNavigateToContact={() => navigateTo('contact')}
              />
            </Suspense>
          </div>
        )}

        {/* 13. FAQ */}
        {currentView === 'faq' && (
          <div>
            <SEOHead
              title="Founder Dependency & Executive Coaching FAQ | TULC"
              description="27 clear answers on founder dependency, delegation governance, decision rights, and Fractional COO advisory from Suchita Sancheti."
              canonicalPath="/faq"
            />
            {renderSubpageBreadcrumb(
              'Corporate FAQ & Architecture Guide',
              '27 Verified Institutional Answers',
              '/faq'
            )}
            <Suspense
              fallback={
                <div className="py-20 text-center text-[#9d7b38] font-mono text-xs flex justify-center items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading Corporate FAQ...
                </div>
              }
            >
              <FAQPage
                onNavigate={navigateTo}
                onOpenConsultation={() => navigateTo('contact')}
              />
            </Suspense>
          </div>
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <MobileBottomNav onNavigate={navigateTo} currentView={currentView} />

      <PageScrollNavigator />
    </div>
  );
};

export default App;
