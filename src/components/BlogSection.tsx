import React, { useState, useMemo, useEffect } from 'react';
import { BLOG_POSTS, BlogPost } from '../data/blogData';
import { SEOHead } from './SEOHead';
import {
  BookOpen,
  Share2,
  Check,
  Clock,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  Compass,
  Bookmark,
  Search,
  Layers,
  ShieldCheck,
  Target,
  Award,
  Sparkles,
} from 'lucide-react';

interface BlogSectionProps {
  onOpenConsultation: (topic?: string) => void;
}

function renderFormattedInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*.*?\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="text-[#17181c] font-bold">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={idx} className="text-[#8c6708] italic font-semibold">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

function resolvePostFromPathname(): { post: BlogPost; isPermalink: boolean } {
  if (typeof window === 'undefined') {
    return { post: BLOG_POSTS[0], isPermalink: false };
  }
  const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const segments = cleanPath.split('/');
  if (segments.length >= 2) {
    const slug = segments[1];
    const match = BLOG_POSTS.find((p) => p.slug.toLowerCase() === slug);
    if (match) {
      return { post: match, isPermalink: true };
    }
  }
  return { post: BLOG_POSTS[0], isPermalink: false };
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onOpenConsultation }) => {
  const initialResolution = resolvePostFromPathname();
  const [selectedPost, setSelectedPost] = useState<BlogPost>(initialResolution.post);
  const [isArticlePermalink, setIsArticlePermalink] = useState<boolean>(initialResolution.isPermalink);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedLinkedInId, setCopiedLinkedInId] = useState<string | null>(null);

  useEffect(() => {
    const syncFromUrl = () => {
      const { post, isPermalink } = resolvePostFromPathname();
      setSelectedPost(post);
      setIsArticlePermalink(isPermalink);
    };
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  }, []);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.hook.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleCopyLinkedIn = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLinkedInId(id);
    setTimeout(() => {
      setCopiedLinkedInId(null);
    }, 2500);
  };

  const handleSelectPost = (post: BlogPost) => {
    setSelectedPost(post);
    setIsArticlePermalink(true);
    try {
      const targetUrl = `/library/${post.slug}`;
      if (window.location.pathname !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
    } catch {}
    const readerEl = document.getElementById('blog-reader-view');
    if (readerEl) {
      readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentIndex = BLOG_POSTS.findIndex((p) => p.id === selectedPost.id);
  const nextPost = BLOG_POSTS[(currentIndex + 1) % BLOG_POSTS.length];

  return (
    <section id="blogs" className="border-b border-[#dfd5c3] bg-[#efe8d8] relative">
      {/* Sovereign Midnight Navy Newsletter Masthead */}
      <div className="bg-gradient-to-r from-[#0b1322] via-[#101e33] to-[#0d1526] text-[#f8f6f0] border-b border-[#d4af37]/30 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 hero-ambient-beam pointer-events-none opacity-55" />
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3 relative z-10">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#ebd071] font-bold">
              <BookOpen className="w-3.5 h-3.5 text-[#ebd071]" />
              <span>Executive Leadership Newsletter &amp; Research Dispatches</span>
            </span>
            <p className="text-xs sm:text-sm text-[#cbd5e1] font-serif">
              Eighteen research-backed leadership dispatches written with clarity and warmth. Read, reflect, and apply directly with your team.
            </p>
          </div>
          <button
            onClick={() => {
              document.getElementById('all-dispatches-grid')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xs bg-[#d4af37] hover:bg-[#ebd071] text-[#0d1526] text-xs font-mono font-bold uppercase transition-all cursor-pointer shadow-xs"
          >
            <span>Browse All 18 Dispatches</span>
          </button>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
        {/* COMPLETE NEWSLETTER DISPATCH READER */}
        <article
          id="blog-reader-view"
          className="max-w-4xl mx-auto bg-[#ffffff] border border-[#d8cebe] border-t-4 border-t-[#0f1c2e] rounded-none p-5 sm:p-8 lg:p-10 shadow-md space-y-8 scroll-mt-20 mb-12 sm:mb-16"
        >
          {/* Article Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#e5dfd2]">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-none bg-[#0f1c2e] text-[#ebd071] text-xs font-mono font-bold border border-[#d4af37]/30">
                {selectedPost.category}
              </span>
              <span className="text-xs font-mono text-[#475569] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#9d7b38]" />
                {selectedPost.readTime}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  document.getElementById('all-dispatches-grid')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#0f1c2e] text-xs font-mono font-semibold transition-all cursor-pointer border border-[#cbd5e1]"
              >
                <span>All 18 Dispatches</span>
              </button>

              <button
                onClick={() => handleCopyLinkedIn(selectedPost.id, selectedPost.linkedInPostSummary)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#0f1c2e] hover:bg-[#172844] text-[#ebd071] text-xs font-mono font-bold transition-all cursor-pointer shadow-2xs border border-[#d4af37]/40"
                title="Copy formatted takeaway for LinkedIn"
              >
                {copiedLinkedInId === selectedPost.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Dynamic SEOHead (Schema.org E-E-A-T metadata kept cleanly under the hood) */}
          <SEOHead
            title={
              isArticlePermalink
                ? `${selectedPost.title} | The Unbounded Leadership Co.`
                : 'Executive Leadership Newsletter | 18 Research Dispatches | The Unbounded Leadership Co.'
            }
            description={
              isArticlePermalink
                ? selectedPost.executiveSummary
                : '18 research-backed leadership dispatches exploring decision clarity, calm operating rhythms, delegation edges, and organizational continuity.'
            }
            canonicalPath={isArticlePermalink ? `/library/${selectedPost.slug}` : '/library'}
            keywords={selectedPost.keywords.join(', ')}
            type={isArticlePermalink ? 'article' : 'website'}
            articleData={
              isArticlePermalink
                ? {
                    datePublished: '2026-08-01T08:00:00+00:00',
                    dateModified: '2026-12-06T00:00:00+00:00',
                    authorName: 'Suchita Sancheti',
                    category: selectedPost.category,
                    wordCount: 1200,
                  }
                : undefined
            }
            faqData={selectedPost.faqItems?.map((f) => ({ question: f.question, answer: f.answer }))}
          />

          {/* Editorial Topic Photography */}
          {selectedPost.imageUrl && (
            <div className="relative w-full aspect-16/9 sm:aspect-21/9 overflow-hidden rounded-none border border-[#d8cebe] shadow-xs bg-[#ede5d6]">
              <img
                src={selectedPost.imageUrl}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between text-white text-[11px] font-mono">
                <span className="bg-[#0f1c2e]/90 px-2.5 py-1 border border-[#d4af37]/70 font-bold text-[#ebd071]">
                  {selectedPost.category} · Leadership Dispatch
                </span>
                <span className="text-stone-200 hidden sm:inline">
                  Research-Backed Newsletter
                </span>
              </div>
            </div>
          )}

          {/* Title & Subtitle */}
          <div className="space-y-3">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#17181c] leading-[1.2] tracking-tight font-serif">
              {selectedPost.title}
            </h1>
            <p className="text-sm sm:text-base text-[#57534e] font-serif italic leading-relaxed">
              {selectedPost.subtitle}
            </p>
          </div>

          {/* 1. DIRECT SUMMARY & RESEARCH TAKEAWAY (AEO / GEO) */}
          {selectedPost.aeoDirectAnswer && (
            <div className="article-direct-answer p-4 sm:p-5 rounded-none bg-[#eef3f9] border-2 border-[#0f1c2e]/30 border-l-4 border-l-[#0f1c2e] shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0f1c2e] font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#9d7b38]" />
                <span>In Brief · Research Summary</span>
              </div>
              <p className="text-sm font-serif font-bold text-[#0f1c2e] leading-relaxed">
                {selectedPost.aeoDirectAnswer.coreDefinition}
              </p>
              <div className="text-xs font-serif text-[#334155] leading-relaxed pt-2 border-t border-[#cbd5e1] flex items-start gap-2">
                <span className="font-mono uppercase text-[10px] text-[#8c6708] font-bold shrink-0 mt-0.5">
                  PRACTICAL SHIFT:
                </span>
                <span>{selectedPost.aeoDirectAnswer.executiveActionSnippet}</span>
              </div>
            </div>
          )}

          {/* 2. START WITH WHY · WARM NEWSLETTER OPENING (ZERO PERSONAL-NAME CALLOUTS) */}
          {selectedPost.conversationalLetter && (
            <div className="p-5 sm:p-7 rounded-none bg-gradient-to-br from-[#0b1322] via-[#101e33] to-[#0e221d] border-2 border-[#d4af37]/75 shadow-lg space-y-4 relative overflow-hidden text-[#f4ecd8]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#d4af37]/30">
                <span className="text-[10px] font-mono text-[#ebd071] uppercase tracking-widest font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#ebd071]" />
                  <span>Start With Why · Newsletter Dispatch</span>
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#cbd5e1]">
                  Calm Reflection · Zero Blame
                </span>
              </div>

              <div className="space-y-3 font-serif">
                <h2 className="text-base sm:text-lg font-bold text-[#f3e5ab] italic">
                  {selectedPost.conversationalLetter.salutation}
                </h2>
                <p className="text-xs sm:text-sm text-[#e2e8f0] leading-relaxed">
                  {selectedPost.conversationalLetter.openingScene}
                </p>
                <div className="p-4 rounded-none bg-[#0b1322]/75 border-l-4 border-[#d4af37] border-y border-r border-[#d4af37]/30 text-xs sm:text-[13.5px] text-[#f3e5ab] leading-relaxed italic">
                  {selectedPost.conversationalLetter.heartfeltValidation}
                </div>
              </div>
            </div>
          )}

          {/* 3. CURIOSITY OPENING */}
          <div className="p-5 rounded-none bg-[#faf8f5] border-l-4 border-[#9d7b38] text-[#17181c] text-sm sm:text-base leading-relaxed font-serif italic">
            &ldquo;{selectedPost.controversialOpening}&rdquo;
          </div>

          {/* 4. VERIFIED RESEARCH ANCHOR (HBR / McKinsey / Bain / Stanford / MIT Sloan / Gallup) */}
          {selectedPost.researchCitation && (
            <div className="p-4 sm:p-5 rounded-none bg-[#edf6f2] border border-[#0e221d]/25 border-l-4 border-l-[#0e5a46] space-y-2 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#0e5a46] font-bold">
                  <Award className="w-4 h-4 text-[#0e5a46]" />
                  <span>Verified Research Foundation</span>
                </span>
                <span className="text-[10px] font-mono text-[#0e221d] bg-white px-2.5 py-0.5 border border-[#0e221d]/20 font-bold">
                  {selectedPost.researchCitation.source}
                </span>
              </div>
              <p className="text-xs font-mono text-[#234135] font-semibold">
                Study: {selectedPost.researchCitation.paper}
              </p>
              <p className="text-sm font-serif text-[#0e221d] leading-relaxed font-medium">
                {selectedPost.researchCitation.finding}
              </p>
            </div>
          )}

          {/* 5. WHY THIS PATTERN EMERGES & SUBTLE INDUSTRY ASSUMPTION */}
          <div className="p-5 sm:p-6 rounded-none bg-[#faf6ee] border-l-4 border-[#8c6723] border-y border-r border-[#e6d6b5] text-xs sm:text-sm space-y-3 shadow-2xs">
            <div className="font-mono text-xs uppercase tracking-wider text-[#684d17] font-bold flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#8c6723]" />
              <span>Why This Pattern Emerges Naturally</span>
            </div>
            <p className="text-[#3c3427] leading-relaxed font-serif font-medium text-sm sm:text-[14.5px]">
              {selectedPost.problemDirectCallout}
            </p>
            {selectedPost.mythBusted && (
              <div className="pt-2.5 border-t border-[#e6d6b5] text-xs sm:text-sm font-serif text-[#4e5159] leading-relaxed">
                <span className="font-mono uppercase text-[10px] font-bold text-[#8c6723] mr-2">
                  An Assumption Worth Questioning:
                </span>
                <span>{selectedPost.mythBusted}</span>
              </div>
            )}
          </div>

          {/* 6. ARTICLE BODY SECTIONS */}
          <div className="space-y-8 border-b border-[#f0eade] pb-8">
            {selectedPost.bodySections.map((section, idx) => (
              <div key={idx} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#17181c] tracking-tight font-serif">
                  {section.heading}
                </h2>
                {section.subheading && (
                  <h3 className="text-xs sm:text-sm font-mono text-[#9d7b38] font-bold">
                    {section.subheading}
                  </h3>
                )}

                <div className="space-y-3 text-sm sm:text-base text-[#4e5159] leading-relaxed font-serif">
                  {section.content.map((p, pIdx) => (
                    <p key={pIdx}>{renderFormattedInline(p)}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 7. STORYTELLING: THE PARA FRAMEWORK (POINT · ACTION · RESULT · ASK) */}
          {selectedPost.paraStory && (
            <section
              aria-label="Field Story using the PARA Framework"
              className="p-5 sm:p-6 rounded-none bg-[#0f1c2e] text-[#f8f6f0] border-2 border-[#d4af37]/60 shadow-md space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#ebd071] font-bold block">
                    Real-World Story · The PARA Framework
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold font-serif text-white">
                    Point, Action, Result, and Your Next Step
                  </h2>
                </div>
                <span className="text-[10px] font-mono text-[#ebd071] bg-[#0b1322] border border-[#d4af37]/40 px-2.5 py-1 uppercase font-bold">
                  P · A · R · A
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* P — Point */}
                <div className="p-4 rounded-none bg-[#162640] border-l-4 border-[#d4af37] space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#ebd071] font-bold block">
                    P · The Point
                  </span>
                  <p className="text-xs sm:text-sm text-[#e2e8f0] font-serif leading-relaxed">
                    {selectedPost.paraStory.point}
                  </p>
                </div>

                {/* A — Action */}
                <div className="p-4 rounded-none bg-[#162640] border-l-4 border-[#94a3b8] space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#cbd5e1] font-bold block">
                    A · The Action Taken
                  </span>
                  <p className="text-xs sm:text-sm text-[#e2e8f0] font-serif leading-relaxed">
                    {selectedPost.paraStory.action}
                  </p>
                </div>

                {/* R — Result / Outcome */}
                <div className="p-4 rounded-none bg-[#0e221d] border-l-4 border-emerald-400 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold block">
                    R · The Outcome
                  </span>
                  <p className="text-xs sm:text-sm text-white font-serif leading-relaxed">
                    {selectedPost.paraStory.result}
                  </p>
                </div>

                {/* A — Ask (What you can do) */}
                <div className="p-4 rounded-none bg-[#231d12] border-l-4 border-[#ebd071] space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#ebd071] font-bold block">
                    A · The Ask for You
                  </span>
                  <p className="text-xs sm:text-sm text-[#f3e5ab] font-serif italic font-semibold leading-relaxed">
                    {selectedPost.paraStory.ask}
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* 8. THE POWER OF 3 · FRESHLY REFRAMED SELF-IMPLEMENTATION GUIDE */}
          <section
            aria-label="How You Can Apply This Yourself This Week"
            className="article-how-to p-5 sm:p-6 rounded-none bg-[#fcfbf8] text-[#17181c] border-2 border-[#0f1c2e]/25 border-t-4 border-t-[#0e221d] space-y-4 shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2d8c5] pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#0e5a46] font-bold">
                  <Target className="w-4 h-4 text-[#0e5a46]" />
                  <span>The Power of 3 · Practical Guide</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold font-serif text-[#0f1c2e]">
                  {selectedPost.powerOfThreeTitle || 'Three Calm Shifts to Try This Week'}
                </h2>
              </div>
              <span className="text-[10px] font-mono text-[#0f1c2e] bg-[#eef3f9] border border-[#0f1c2e]/20 px-2.5 py-1 uppercase font-bold">
                Self-Run Guide
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#475569] font-serif leading-relaxed">
              Small, kind adjustments create lasting relief. Try these three practical steps with your team this week.
            </p>

            <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 list-none p-0 m-0">
              {/* Step 1 — Midnight Navy */}
              <li className="p-4 rounded-none bg-[#eef3f9] border border-[#0f1c2e]/20 border-t-4 border-t-[#0f1c2e] space-y-2 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#0f1c2e] font-mono text-xs font-bold">
                    <span className="w-5 h-5 rounded-none bg-[#0f1c2e] text-[#ebd071] flex items-center justify-center text-[10px] shrink-0">
                      1
                    </span>
                    <span className="leading-snug">{selectedPost.threeStepSolution.step1.title}</span>
                  </div>
                  <p className="text-xs text-[#334155] leading-relaxed font-serif">
                    {selectedPost.threeStepSolution.step1.action}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#0f1c2e]/15 text-[11px] font-mono text-[#0f1c2e]">
                  <span className="text-[#64748b] block font-bold uppercase text-[9.5px] mb-0.5">
                    What You Gain:
                  </span>
                  {selectedPost.threeStepSolution.step1.deliverable}
                </div>
              </li>

              {/* Step 2 — Champagne Gold */}
              <li className="p-4 rounded-none bg-[#faf6ee] border border-[#d4af37]/50 border-t-4 border-t-[#8c6723] space-y-2 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#8c6723] font-mono text-xs font-bold">
                    <span className="w-5 h-5 rounded-none bg-[#8c6723] text-white flex items-center justify-center text-[10px] shrink-0">
                      2
                    </span>
                    <span className="leading-snug text-[#141416]">{selectedPost.threeStepSolution.step2.title}</span>
                  </div>
                  <p className="text-xs text-[#3f424a] leading-relaxed font-serif">
                    {selectedPost.threeStepSolution.step2.action}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#d4af37]/30 text-[11px] font-mono text-[#684d17]">
                  <span className="text-[#8c6723] block font-bold uppercase text-[9.5px] mb-0.5">
                    What You Gain:
                  </span>
                  {selectedPost.threeStepSolution.step2.deliverable}
                </div>
              </li>

              {/* Step 3 — Forest Emerald */}
              <li className="p-4 rounded-none bg-[#edf6f2] border border-[#0e221d]/25 border-t-4 border-t-[#0e221d] space-y-2 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#0e5a46] font-mono text-xs font-bold">
                    <span className="w-5 h-5 rounded-none bg-[#0e221d] text-[#6ee7b7] flex items-center justify-center text-[10px] shrink-0">
                      3
                    </span>
                    <span className="leading-snug text-[#0e221d]">{selectedPost.threeStepSolution.step3.title}</span>
                  </div>
                  <p className="text-xs text-[#234135] leading-relaxed font-serif">
                    {selectedPost.threeStepSolution.step3.action}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#0e221d]/15 text-[11px] font-mono text-[#0e221d]">
                  <span className="text-[#0e5a46] block font-bold uppercase text-[9.5px] mb-0.5">
                    What You Gain:
                  </span>
                  {selectedPost.threeStepSolution.step3.deliverable}
                </div>
              </li>
            </ol>

            {(selectedPost.aeoDirectAnswer?.executiveActionSnippet || selectedPost.theBigQuestion?.actionableShift) && (
              <div className="p-3.5 rounded-none bg-[#0f1c2e] text-[#f8f6f0] border-l-4 border-[#d4af37] text-xs font-serif leading-relaxed space-y-1">
                <span className="font-mono uppercase text-[10px] text-[#ebd071] font-bold block">
                  Your First Calm Step This Week:
                </span>
                <p className="text-[#e2e8f0]">
                  {selectedPost.theBigQuestion?.actionableShift || selectedPost.aeoDirectAnswer?.executiveActionSnippet}
                </p>
              </div>
            )}
          </section>

          {/* 9. VISUAL BLUEPRINT & EMPIRICAL SHIFT TABLE */}
          {selectedPost.diagram && (
            <figure
              aria-label={`Operating Shift Blueprint for ${selectedPost.title}`}
              className="p-5 sm:p-6 rounded-none bg-gradient-to-br from-[#0b1322] via-[#0f182a] to-[#0e221d] text-stone-200 border border-[#2b3f5e] space-y-4 shadow-md"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#ebd071] font-bold flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Visual Shift Blueprint &amp; Research Benchmarks</span>
                </span>
                <span className="text-[10px] font-mono text-[#94a3b8] uppercase">
                  Design Pattern
                </span>
              </div>

              <figcaption className="text-xs text-[#cbd5e1] font-serif italic">
                {selectedPost.diagram.caption}
              </figcaption>

              <pre
                aria-label="Operating Shift Diagram"
                className="p-3 sm:p-4 rounded-none bg-[#070b14] border border-[#1e2f4a] touch-scroll-x max-w-full text-[10px] sm:text-[11px] font-mono text-[#ebd071] leading-relaxed whitespace-pre selection:bg-[#d4af37] selection:text-black"
              >
                {selectedPost.diagram.asciiFlow.trim()}
              </pre>

              <div className="pt-2">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#cbd5e1] mb-2 font-bold">
                  Observed Research Shifts:
                </div>

                {/* Mobile Native Stacked Shift Cards */}
                <div className="sm:hidden space-y-2.5">
                  {selectedPost.diagram.metricComparison.map((row, rIdx) => (
                    <div
                      key={rIdx}
                      className="p-3 bg-[#09101d]/90 border border-white/15 space-y-1.5 text-xs"
                    >
                      <div className="font-mono font-bold text-white text-[11px]">
                        {row.label}
                      </div>
                      <div className="text-[#cbd5e1] italic">
                        <span className="font-mono uppercase text-[9.5px] text-amber-200 not-italic font-bold mr-1.5">
                          Current:
                        </span>
                        {row.brokenState}
                      </div>
                      <div className="text-[#ebd071] font-semibold">
                        <span className="font-mono uppercase text-[9.5px] text-emerald-300 font-bold mr-1.5">
                          Evolved:
                        </span>
                        {row.sovereignState}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tablet & Desktop Research Table */}
                <div className="hidden sm:block touch-scroll-x">
                  <table className="w-full text-left text-xs font-serif border-collapse min-w-[480px]">
                    <caption className="sr-only">
                      Research benchmarks comparing current pattern versus evolved design for {selectedPost.title}
                    </caption>
                    <thead>
                      <tr className="border-b border-white/15 text-[10px] font-mono text-[#94a3b8] uppercase">
                        <th scope="col" className="py-2 pr-4 font-bold">Performance Dimension</th>
                        <th scope="col" className="py-2 pr-4 font-bold text-amber-200">Current Pattern</th>
                        <th scope="col" className="py-2 font-bold text-emerald-300">Evolved Design</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {selectedPost.diagram.metricComparison.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-white/5 transition-colors">
                          <th scope="row" className="py-2.5 pr-4 font-bold text-white text-[11.5px] font-mono">
                            {row.label}
                          </th>
                          <td className="py-2.5 pr-4 text-[#cbd5e1] italic text-xs">{row.brokenState}</td>
                          <td className="py-2.5 font-semibold text-xs text-[#ebd071]">{row.sovereignState}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </figure>
          )}

          {/* 10. THE BIG QUESTION ANSWERED */}
          {selectedPost.theBigQuestion && (
            <div className="p-5 sm:p-6 rounded-none bg-[#141416] text-white border-2 border-[#d4af37]/70 shadow-lg space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#d4af37] font-bold">
                <HelpCircle className="w-4 h-4 text-[#d4af37]" />
                <span>The Deeper Question</span>
              </div>
              <h3 className="text-base sm:text-lg lg:text-xl font-serif font-bold text-white leading-snug">
                &ldquo;{selectedPost.theBigQuestion.question}&rdquo;
              </h3>
              <p className="text-xs sm:text-sm text-stone-200 font-serif leading-relaxed pt-2.5 border-t border-[#2d313b]">
                {selectedPost.theBigQuestion.answer}
              </p>
              <div className="pt-2 text-xs font-mono text-[#d4af37] flex items-start gap-2 bg-[#1f222a] p-2.5 rounded-none border border-[#343844]">
                <span className="font-bold text-[10px] uppercase text-stone-300 shrink-0">Gentle Shift:</span>
                <span className="text-[#e2c168]">{selectedPost.theBigQuestion.actionableShift}</span>
              </div>
            </div>
          )}

          {/* 11. FIELD PERSPECTIVE QUOTE (ZERO PRETENTIOUS BOOK-PLUG LABEL) */}
          {selectedPost.bookExcerpt && (
            <div className="p-5 rounded-none bg-[#faf6ee] border border-[#d8cebe] border-l-4 border-[#9d7b38] shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9d7b38] font-bold">
                  <BookOpen className="w-4 h-4 text-[#9d7b38]" />
                  <span>{selectedPost.bookExcerpt.chapter}</span>
                </div>
                <span className="text-[10px] font-mono text-[#8c6708] italic font-semibold">
                  Quiet Note
                </span>
              </div>
              <blockquote className="text-xs sm:text-sm font-serif italic text-[#17181c] leading-relaxed pl-3 border-l-2 border-[#d4af37]/60">
                &ldquo;{selectedPost.bookExcerpt.passage}&rdquo;
              </blockquote>
              <div className="pt-2 text-xs font-mono text-[#685327] flex items-start gap-2 border-t border-[#ebdcc0]">
                <span className="font-bold uppercase text-[9.5px] shrink-0 text-[#9d7b38]">Reflection:</span>
                <span className="italic text-[#4e5159]">{selectedPost.bookExcerpt.reflectionPrompt}</span>
              </div>
            </div>
          )}

          {/* 12. KEY TAKEAWAYS */}
          <div className="article-takeaways p-5 rounded-none bg-[#faf8f5] border border-[#ded6c5] space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#0f1c2e] font-mono">
              Three Insights Worth Keeping
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#4e5159] font-serif">
              {selectedPost.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-[#0e5a46] shrink-0 mt-2" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 13. QUIET INTROSPECTIVE QUESTION */}
          <div className="p-5 sm:p-6 rounded-none bg-[#edf6f2] border border-[#0e221d]/25 border-l-4 border-l-[#0e221d] space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-mono text-[#0e5a46] uppercase font-bold tracking-wider">
              <HelpCircle className="w-4 h-4 text-[#0e5a46]" />
              <span>A Quiet Question to Sit With</span>
            </div>
            <p className="text-base sm:text-lg font-bold text-[#0e221d] italic font-serif leading-snug">
              &ldquo;{selectedPost.introspectiveQuestion}&rdquo;
            </p>
            <p className="text-xs text-[#284237] font-serif leading-relaxed">
              Notice your first calm instinct. One clear step often brings welcome relief to everyone.
            </p>
          </div>

          {/* 14. READER QUESTIONS & ANSWERS (EXPANDABLE DROP-BOX ACCORDIONS WITH MICRODATA) */}
          {selectedPost.faqItems && selectedPost.faqItems.length > 0 && (
            <section
              aria-label="Frequently Asked Questions for this Dispatch"
              className="p-5 sm:p-6 rounded-none bg-[#fcfbf8] border border-[#0f1c2e]/20 shadow-xs space-y-4"
              itemScope
              itemType="https://schema.org/FAQPage"
            >
              <div className="flex items-center justify-between pb-2.5 border-b border-[#e2d8c5]">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0f1c2e] font-bold">
                  <HelpCircle className="w-4 h-4 text-[#8c6723]" />
                  <span>Reader Questions &amp; Practical Answers</span>
                </div>
                <span className="text-[10px] font-mono text-[#64748b] uppercase">
                  Click to expand
                </span>
              </div>
              <div className="space-y-2.5">
                {selectedPost.faqItems.map((item, qIdx) => (
                  <details
                    key={qIdx}
                    open={qIdx === 0}
                    className="group rounded-none bg-white border border-[#ded6c5] open:border-[#0f1c2e]/40 transition-colors"
                    itemScope
                    itemProp="mainEntity"
                    itemType="https://schema.org/Question"
                  >
                    <summary
                      className="p-3.5 cursor-pointer list-none flex items-center justify-between gap-3 text-xs sm:text-sm font-serif font-bold text-[#0f1c2e] hover:text-[#8c6723] transition-colors"
                      itemProp="name"
                    >
                      <span>{item.question}</span>
                      <span className="text-xs font-mono text-[#8c6723] shrink-0 group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <div
                      className="px-3.5 pb-3.5 pt-1 border-t border-[#efe8d8]"
                      itemScope
                      itemProp="acceptedAnswer"
                      itemType="https://schema.org/Answer"
                    >
                      <p
                        className="faq-answer-text text-xs sm:text-[13px] text-[#334155] font-serif leading-relaxed"
                        itemProp="text"
                      >
                        {item.answer}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* 15. GENTLE CLOSING NOTE + CURIOSITY LOOP + SWIFT IMPLEMENTATION MENTION */}
          <div className="p-6 sm:p-7 rounded-none bg-gradient-to-br from-[#0b1322] via-[#101e33] to-[#0e221d] text-white border border-[#d4af37]/75 space-y-4 shadow-lg relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#ebd071] font-bold">
                Newsletter Closing &amp; Next Thread
              </span>
              <span className="text-[10px] font-mono text-[#cbd5e1]">
                Take what serves your room today
              </span>
            </div>

            <div className="space-y-3 font-serif text-left">
              <h4 className="text-lg sm:text-xl font-bold text-[#f8f4ea] leading-snug">
                Start Gently With One Small Shift This Week.
              </h4>
              <p className="text-xs sm:text-sm text-[#dbe3ee] leading-relaxed">
                Pick one small habit from the Power of 3 above. Test it kindly with your team for two calm weeks.
              </p>

              {/* Curiosity Gap Loop to Next Dispatch */}
              {selectedPost.curiosityNextLoop && (
                <div className="p-3.5 rounded-none bg-[#0b1322]/70 border-l-4 border-[#ebd071] flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="font-mono uppercase text-[9.5px] text-[#ebd071] font-bold block">
                      Coming Up Next:
                    </span>
                    <p className="text-xs sm:text-sm text-[#f3e5ab] italic">
                      {selectedPost.curiosityNextLoop}
                    </p>
                  </div>
                  {nextPost && (
                    <button
                      onClick={() => handleSelectPost(nextPost)}
                      className="px-3 py-1.5 bg-[#162842] hover:bg-[#1f375b] text-[#ebd071] border border-[#d4af37]/40 text-[11px] font-mono font-bold uppercase cursor-pointer transition-colors shrink-0 inline-flex items-center gap-1.5"
                    >
                      <span>Read Next</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}

              <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed pt-2 border-t border-white/10">
                <strong className="text-[#ebd071]">Need a quiet partner to implement and embed this?</strong>{' '}
                {selectedPost.tulcSolutionCallout ||
                  'Want calm support embedding these rhythms with your team? We are ready whenever you wish.'}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  const el = document.getElementById('assessment-hub');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    try {
                      window.history.pushState(null, '', '/assessment');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    } catch {}
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="px-4 py-2.5 bg-gradient-to-r from-[#d4af37] via-[#ebd071] to-[#d4af37] hover:brightness-105 text-[#0b1322] font-bold text-xs font-mono uppercase tracking-wider rounded-none transition-all inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Run the 60-Sec Self-Diagnostic</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0b1322]" />
              </button>
              <button
                onClick={() => onOpenConsultation(`Dialogue initiated via Dispatch: "${selectedPost.title}"`)}
                className="px-4 py-2.5 bg-[#0b1322]/75 hover:bg-[#162842] text-[#f5e6b3] hover:text-white border border-[#d4af37]/50 text-xs font-mono uppercase tracking-wider rounded-none transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Implementation Help</span>
              </button>
            </div>
          </div>

          {/* Navigation Back Buttons */}
          <div className="pt-4 border-t border-[#f0eade] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
            <button
              onClick={() => {
                try {
                  window.history.pushState(null, '', '/');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                } catch {}
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Go back"
              title="Go back"
              className="p-2 -ml-2 rounded-full text-[#17181c] hover:text-[#9d7b38] hover:bg-[#ede5d6] transition-colors cursor-pointer flex items-center justify-center min-w-[36px] min-h-[36px]"
            >
              <ArrowLeft className="w-5 h-5 text-[#9d7b38]" />
            </button>

            <button
              onClick={() => {
                try {
                  window.history.pushState(null, '', '/shop');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                } catch {}
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#9d7b38] hover:text-[#7d5f24] transition-colors py-1 cursor-pointer font-bold flex items-center gap-1.5"
            >
              <span>Explore Executive Blueprints &amp; Toolkits</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>

        {/* ALL 18 DISPATCHES GRID */}
        <div
          id="all-dispatches-grid"
          className="max-w-[1440px] mx-auto pt-10 border-t-2 border-[#cfc4ae] space-y-8 scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0f1c2e] text-[#ebd071] text-xs font-mono uppercase tracking-normal font-bold rounded-none shadow-xs border border-[#d4af37]/30">
                <BookOpen className="w-3.5 h-3.5 text-[#ebd071]" />
                <span>Executive Newsletter · 18 Research Dispatches</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0f1c2e] leading-tight tracking-tight font-serif">
                Leadership Dispatches &amp;{' '}
                <span className="editorial-highlight-light text-[#8c6708]">Field Notes</span>
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed font-serif">
                Research-backed leadership essays built with warmth, clarity, and practical frameworks. Read, reflect, and apply directly with your team.
              </p>
            </div>

            <div className="w-full md:w-80 relative">
              <Search className="w-4 h-4 text-[#0f1c2e] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search 18 dispatches (e.g. Clarity, AI, Rest)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white border border-[#cbd5e1] rounded-none text-xs text-[#17181c] placeholder:text-[#64748b] focus:outline-none focus:border-[#0f1c2e] shadow-2xs"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#d5cab4]">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-none text-xs font-mono transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#0f1c2e] text-[#ebd071] font-bold shadow-xs border border-[#d4af37]/40'
                    : 'bg-white text-[#334155] hover:bg-[#0f1c2e] hover:text-[#ebd071] border border-[#d5cab4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredPosts.length === 0 ? (
            <div className="p-10 text-center bg-white border border-[#ded6c5] rounded-none text-xs text-[#6e727c]">
              No dispatches match that search. Try &ldquo;Clarity&rdquo;, &ldquo;Delegation&rdquo;, or &ldquo;Focus&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {filteredPosts.map((post) => {
                const isSelected = selectedPost.id === post.id;
                return (
                  <a
                    key={post.id}
                    href={`/library/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectPost(post);
                    }}
                    className={`p-5 sm:p-6 rounded-none border transition-all duration-200 cursor-pointer flex flex-col justify-between group no-underline ${
                      isSelected
                        ? 'bg-[#ffffff] border-2 border-[#0f1c2e] shadow-lg ring-1 ring-[#0f1c2e]/10'
                        : 'bg-[#faf8f5] border-[#ded6c5] hover:border-[#9d7b38] hover:bg-[#ffffff] shadow-2xs hover:shadow-md'
                    }`}
                  >
                    <div className="space-y-4">
                      {post.imageUrl && (
                        <div className="w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-none border border-[#d8cebe] bg-[#ede5d6] relative">
                          <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute top-2.5 left-2.5">
                            <span className="px-2.5 py-1 bg-[#0f1c2e]/90 text-[#ebd071] text-[10px] font-mono uppercase font-bold tracking-wider border border-[#d4af37]/60">
                              {post.category}
                            </span>
                          </div>
                          <div className="absolute bottom-2.5 right-2.5">
                            <span className="px-2.5 py-0.5 bg-black/85 text-stone-200 text-[10px] font-mono flex items-center gap-1 border border-stone-700">
                              <Clock className="w-3 h-3 text-[#d4af37]" />
                              <span>{post.readTime}</span>
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#6e727c]">
                          <span className="text-[#9d7b38] font-bold uppercase">{post.category}</span>
                          {isSelected ? (
                            <span className="px-2 py-0.5 bg-[#0f1c2e] text-[#ebd071] text-[10px] font-bold">
                              Reading Above
                            </span>
                          ) : (
                            <span className="text-[#8c6708] text-[10px]">Open Dispatch</span>
                          )}
                        </div>

                        <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#17181c] group-hover:text-[#9d7b38] transition-colors leading-snug font-serif">
                          {post.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed italic line-clamp-3 font-serif">
                          &ldquo;{post.hook}&rdquo;
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[#f0eade] flex items-center justify-between text-xs font-semibold">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isSelected ? 'text-[#9d7b38]' : 'text-[#17181c] group-hover:text-[#9d7b38]'
                          }`}
                        >
                          {isSelected ? 'Reading Above' : 'Read Full Dispatch'}
                        </span>
                        {post.researchCitation && (
                          <span className="text-[9px] font-mono text-[#0e5a46] bg-[#edf6f2] px-1.5 py-0.5 rounded-none border border-[#0e221d]/20 font-semibold">
                            Research
                          </span>
                        )}
                        {post.paraStory && (
                          <span className="text-[9px] font-mono text-[#0f1c2e] bg-[#eef3f9] px-1.5 py-0.5 rounded-none border border-[#0f1c2e]/20 font-semibold">
                            PARA Story
                          </span>
                        )}
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#9d7b38] group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </a>
                );
              })}
            </div>
          )}

          {/* Quiet Implementation Dialogue Card */}
          <div className="p-5 sm:p-6 rounded-none bg-gradient-to-r from-[#0d1526] via-[#101e33] to-[#0e221d] text-white border border-[#d4af37]/50 space-y-3 shadow-lg mt-8">
            <div className="flex items-center gap-2 text-xs font-mono text-[#ebd071] font-bold uppercase">
              <Bookmark className="w-3.5 h-3.5" />
              <span>Private Implementation Support</span>
            </div>
            <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed max-w-3xl font-serif">
              Want a calm partner to embed these rhythms across your leadership team? Start a private conversation anytime.
            </p>
            <button
              onClick={() => onOpenConsultation('Private Implementation Dialogue via Library')}
              className="pt-1 text-xs font-mono text-[#ebd071] hover:text-white transition-colors flex items-center gap-1.5 font-bold cursor-pointer"
            >
              <span>Start a Quiet Conversation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
