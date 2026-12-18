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
  Bookmark,
  Search,
  Layers,
  ShieldCheck,
  Target,
  Download,
  FileText,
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

function getDisplayParaParagraphs(post: BlogPost): string[] {
  if (post.paraParagraphs && post.paraParagraphs.length > 0) {
    return post.paraParagraphs;
  }
  if (!post.paraStory) return [];
  return [
    `${post.paraStory.point} ${post.paraStory.action}`,
    post.paraStory.result,
    post.paraStory.ask,
  ].filter(Boolean);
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
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);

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
  const paraParagraphs = getDisplayParaParagraphs(selectedPost);

  const handleDownloadPdf = async (post: BlogPost) => {
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      const idx = BLOG_POSTS.findIndex((p) => p.id === post.id);
      const { downloadDispatchPdf } = await import('../utils/generateDispatchPdf');
      await downloadDispatchPdf(post, idx >= 0 ? idx + 1 : 1);
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <section id="blogs" className="border-b border-[#dfd5c3] bg-[#efe8d8] relative">
      {/* Sovereign Midnight Navy Executive Blog Masthead */}
      <div className="print:hidden bg-gradient-to-r from-[#0b1322] via-[#101e33] to-[#0d1526] text-[#f8f6f0] border-b border-[#d4af37]/30 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 hero-ambient-beam pointer-events-none opacity-55" />
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3 relative z-10">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#ebd071] font-bold">
              <BookOpen className="w-3.5 h-3.5 text-[#ebd071]" />
              <span>Executive Blog · Research-Backed Leadership Briefings</span>
            </span>
            <p className="text-xs sm:text-sm text-[#cbd5e1] font-serif">
              Eighteen research-backed executive briefings built to clarify decision rights, remove operational bottlenecks, and strengthen leadership continuity.
            </p>
          </div>
          <button
            onClick={() => {
              document.getElementById('all-dispatches-grid')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xs bg-[#d4af37] hover:bg-[#ebd071] text-[#0d1526] text-xs font-mono font-bold uppercase transition-all cursor-pointer shadow-xs"
          >
            <span>Browse All 18 Articles</span>
          </button>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
        {/* COMPLETE BLOG ARTICLE READER */}
        <article
          id="blog-reader-view"
          className="dispatch-print-sheet max-w-4xl mx-auto bg-[#ffffff] border border-[#d8cebe] border-t-4 border-t-[#0f1c2e] rounded-none p-5 sm:p-8 lg:p-10 shadow-md space-y-8 scroll-mt-20 mb-12 sm:mb-16"
        >
          {/* Article Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#e5dfd2]">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-2.5 py-1 rounded-none bg-[#0f1c2e] text-[#ebd071] text-xs font-mono font-bold border border-[#d4af37]/30">
                {selectedPost.category}
              </span>
              <span className="text-xs font-mono text-[#475569] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#9d7b38]" />
                {selectedPost.readTime}
              </span>
              <span className="text-[11px] font-mono text-[#0e5a46] font-semibold">
                Blog Article {String(currentIndex + 1).padStart(2, '0')} / 18
              </span>
            </div>

            <div className="print:hidden flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  document.getElementById('all-dispatches-grid')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#0f1c2e] text-xs font-mono font-semibold transition-all cursor-pointer border border-[#cbd5e1]"
              >
                <span>All 18 Articles</span>
              </button>

              <button
                onClick={() => handleDownloadPdf(selectedPost)}
                disabled={isDownloadingPdf}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#0e5a46] hover:bg-[#0b4636] disabled:opacity-75 text-white text-xs font-mono font-bold transition-all cursor-pointer shadow-2xs border border-[#0e221d]/40"
                title="Download this complete blog article in Playfair Display as an executive PDF"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isDownloadingPdf ? 'Preparing PDF...' : 'Download Blog PDF'}</span>
              </button>

              <button
                onClick={() => handleCopyLinkedIn(selectedPost.id, selectedPost.linkedInPostSummary)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#0f1c2e] hover:bg-[#172844] text-[#ebd071] text-xs font-mono font-bold transition-all cursor-pointer shadow-2xs border border-[#d4af37]/40"
                title="Copy formatted takeaway for LinkedIn"
              >
                {copiedLinkedInId === selectedPost.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Copied</span>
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
                ? `${selectedPost.title} | Executive Blog | The Unbounded Leadership Co.`
                : 'Executive Blog | 18 Leadership Articles | The Unbounded Leadership Co.'
            }
            description={
              isArticlePermalink
                ? selectedPost.executiveSummary
                : '18 research-backed leadership blog articles exploring decision clarity, calm operating rhythms, delegation edges, and organizational continuity.'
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
                  {selectedPost.category} · Executive Blog
                </span>
                <span className="text-stone-200 hidden sm:inline">
                  Executive Briefing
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

          {/* 1. NECESSARY BOX: EXECUTIVE IN BRIEF & RESEARCH FOUNDATION */}
          {(selectedPost.aeoDirectAnswer || selectedPost.researchCitation) && (
            <div className="article-direct-answer p-5 sm:p-6 rounded-none bg-[#f4f6f9] border border-[#cbd5e1] border-l-4 border-l-[#0f1c2e] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0f1c2e] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9d7b38]" />
                  <span>In Brief · Research Foundation</span>
                </div>
                {selectedPost.researchCitation && (
                  <span className="text-[10px] font-mono text-[#0e5a46] bg-white px-2.5 py-0.5 border border-[#0e221d]/20 font-bold">
                    {selectedPost.researchCitation.source}
                  </span>
                )}
              </div>
              {selectedPost.aeoDirectAnswer && (
                <>
                  <p className="text-sm sm:text-[15px] font-serif font-bold text-[#0f1c2e] leading-relaxed">
                    {selectedPost.aeoDirectAnswer.coreDefinition}
                  </p>
                  <p className="text-xs sm:text-sm font-serif text-[#334155] leading-relaxed">
                    <span className="font-mono uppercase text-[10px] text-[#8c6708] font-bold mr-2">
                      Core Shift:
                    </span>
                    {selectedPost.aeoDirectAnswer.executiveActionSnippet}
                  </p>
                </>
              )}
              {selectedPost.researchCitation && (
                <div className="pt-2.5 border-t border-[#d8e0ea] text-xs font-serif text-[#234135] leading-relaxed">
                  <span className="font-mono uppercase text-[10px] font-bold text-[#0e5a46] mr-2">
                    Evidence ({selectedPost.researchCitation.paper}):
                  </span>
                  <span>{selectedPost.researchCitation.finding}</span>
                </div>
              )}
            </div>
          )}

          {/* 2. NEWSLETTER OPENING & CONTEXT (FLOWING UNBOXED EDITORIAL PROSE) */}
          {selectedPost.conversationalLetter && (
            <div className="space-y-4 font-serif text-[#262b35]">
              <h2 className="text-lg sm:text-xl font-bold text-[#0f1c2e] leading-snug">
                {selectedPost.conversationalLetter.salutation}
              </h2>
              <p className="text-sm sm:text-[15.5px] leading-[1.8]">
                {selectedPost.conversationalLetter.openingScene}
              </p>
              <p className="text-sm sm:text-[15.5px] leading-[1.8] text-[#0f1c2e] font-medium">
                {selectedPost.conversationalLetter.heartfeltValidation}
              </p>
            </div>
          )}

          {selectedPost.controversialOpening && (
            <blockquote className="pl-4 sm:pl-5 border-l-2 border-[#9d7b38] text-[#17181c] text-sm sm:text-base leading-[1.75] font-serif italic">
              &ldquo;{selectedPost.controversialOpening}&rdquo;
            </blockquote>
          )}

          {/* 3. ROOT MECHANISM & OPERATING ASSUMPTION */}
          <div className="pt-6 border-t border-[#e5dfd2] space-y-3 font-serif">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#8c6723] font-bold block">
              Diagnostic Context
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1c2e]">
              Why This Bottleneck Emerges at Scale
            </h2>
            <p className="text-sm sm:text-[15.5px] text-[#2d323b] leading-[1.8]">
              {selectedPost.problemDirectCallout}
            </p>
            {selectedPost.mythBusted && (
              <p className="text-sm sm:text-[15px] text-[#4e5159] leading-[1.75]">
                <strong className="text-[#0f1c2e]">The Operating Misconception:</strong>{' '}
                {selectedPost.mythBusted}
              </p>
            )}
          </div>

          {/* 4. CORE NEWSLETTER ESSAY SECTIONS */}
          <div className="space-y-8 pt-6 border-t border-[#e5dfd2]">
            {selectedPost.bodySections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#17181c] tracking-tight font-serif">
                  {section.heading}
                </h2>
                {section.subheading && (
                  <p className="text-xs font-mono uppercase tracking-wider text-[#9d7b38] font-bold">
                    {section.subheading}
                  </p>
                )}

                <div className="space-y-3.5 text-sm sm:text-[15.5px] text-[#2d323b] leading-[1.8] font-serif">
                  {section.content.map((p, pIdx) => (
                    <p key={pIdx}>{renderFormattedInline(p)}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* 5. IN PRACTICE: FIELD CASE NARRATIVE (UNBOXED NEWSLETTER STORY) */}
          {paraParagraphs.length > 0 && (
            <section
              aria-label="Field Case Narrative"
              className="dispatch-avoid-break pt-6 border-t border-[#e5dfd2] space-y-4"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#8c6723] font-bold block">
                  In Practice · Field Case
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#0f1c2e]">
                  How This Shift Unfolds in Practice
                </h2>
              </div>

              <div className="space-y-4 font-serif text-sm sm:text-[15.5px] leading-[1.8] text-[#2d323b]">
                {paraParagraphs.map((paragraph, pIdx) => {
                  const isFinalQuestion = pIdx === paraParagraphs.length - 1;
                  return isFinalQuestion ? (
                    <p
                      key={pIdx}
                      className="pl-4 border-l-2 border-[#9d7b38] text-[#0f1c2e] italic font-medium leading-[1.75]"
                    >
                      {paragraph}
                    </p>
                  ) : (
                    <p key={pIdx}>{paragraph}</p>
                  );
                })}
              </div>
            </section>
          )}

          {/* 6. THREE-STEP OPERATING PROTOCOL (UNBOXED EDITORIAL SUBSECTIONS) */}
          <section
            aria-label="Three-Step Operating Protocol"
            className="article-how-to pt-6 border-t border-[#e5dfd2] space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#0e5a46] font-bold">
                  <Target className="w-3.5 h-3.5 text-[#0e5a46]" />
                  <span>Execution Architecture · The Three-Step Protocol</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#0f1c2e]">
                  {selectedPost.powerOfThreeTitle || 'Three Structural Shifts to Implement'}
                </h2>
              </div>
              <button
                onClick={() => handleDownloadPdf(selectedPost)}
                disabled={isDownloadingPdf}
                className="print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#0f1c2e] hover:bg-[#172844] disabled:opacity-75 text-[#ebd071] text-[11px] font-mono font-bold uppercase cursor-pointer transition-colors border border-[#d4af37]/40"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{isDownloadingPdf ? 'Preparing PDF...' : 'Save Blog PDF'}</span>
              </button>
            </div>

            <p className="text-sm sm:text-[15px] text-[#475569] font-serif leading-[1.75]">
              Implement these moves sequentially over the next two to four weeks. Each step defines the exact operating method, the objective decision criteria to apply, and the exact communication framing your leadership bench needs to move independently.
            </p>

            <ol className="divide-y divide-[#e8e1d3] list-none p-0 m-0">
              {(
                [
                  { num: 'Step 01', item: selectedPost.threeStepSolution.step1 },
                  { num: 'Step 02', item: selectedPost.threeStepSolution.step2 },
                  { num: 'Step 03', item: selectedPost.threeStepSolution.step3 },
                ] as const
              ).map((step) => (
                <li key={step.num} className="dispatch-avoid-break py-5 first:pt-2 last:pb-2 space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9d7b38]">
                      {step.num}
                    </span>
                    <span aria-hidden="true" className="text-[#c9bea9]">·</span>
                    <h3 className="text-base sm:text-lg font-bold font-serif text-[#0f1c2e] leading-snug">
                      {step.item.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-[15.5px] text-[#262b35] leading-[1.8] font-serif">
                    {step.item.action}
                  </p>

                  {step.item.workingScript && (
                    <blockquote className="pl-4 border-l-2 border-[#d4af37] text-xs sm:text-[14.5px] text-[#17181c] font-serif italic leading-[1.7]">
                      {step.item.workingScript}
                    </blockquote>
                  )}

                  <p className="text-xs sm:text-sm font-serif text-[#0e5a46]">
                    <span className="font-mono uppercase text-[10px] font-bold mr-2">
                      Expected Outcome:
                    </span>
                    <span className="font-medium text-[#17181c]">{step.item.deliverable}</span>
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* 7. THE OPERATIONAL SHIFT IN PROSE (NO ASCII FLOWCHARTS OR COMPARISON TABLES) */}
          {(selectedPost.architectureShiftNarrative?.length || selectedPost.diagram) && (
            <section
              aria-label="The Operational Shift"
              className="pt-6 border-t border-[#e5dfd2] space-y-3.5"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#8c6723] font-bold flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#8c6723]" />
                  <span>The Operational Shift · From Bottleneck to Design</span>
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#0f1c2e]">
                  How the Operating Model Changes
                </h2>
              </div>
              <div className="space-y-3.5 font-serif text-sm sm:text-[15.5px] leading-[1.8] text-[#2d323b]">
                {selectedPost.architectureShiftNarrative &&
                selectedPost.architectureShiftNarrative.length > 0 ? (
                  selectedPost.architectureShiftNarrative.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))
                ) : (
                  <>
                    <p>{selectedPost.diagram.caption}</p>
                    <p>
                      {selectedPost.diagram.metricComparison
                        .map(
                          (row) =>
                            `On ${row.label.toLowerCase()}, organizations shift from ${row.brokenState.toLowerCase()} to ${row.sovereignState.toLowerCase()}.`
                        )
                        .join(' ')}
                    </p>
                  </>
                )}
              </div>
            </section>
          )}

          {/* 8. CORE LEADERSHIP QUESTION & FIELD PERSPECTIVE (FLOWING EDITORIAL) */}
          {selectedPost.theBigQuestion && (
            <section className="pt-6 border-t border-[#e5dfd2] space-y-3 font-serif">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#9d7b38] font-bold">
                <HelpCircle className="w-3.5 h-3.5 text-[#9d7b38]" />
                <span>The Core Question</span>
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f1c2e] leading-snug">
                &ldquo;{selectedPost.theBigQuestion.question}&rdquo;
              </h3>
              <p className="text-sm sm:text-[15.5px] text-[#2d323b] leading-[1.8]">
                {selectedPost.theBigQuestion.answer}
              </p>
              <p className="text-xs sm:text-sm text-[#0f1c2e] font-medium">
                <span className="font-mono uppercase text-[10px] text-[#8c6723] font-bold mr-2">
                  Immediate Action:
                </span>
                {selectedPost.theBigQuestion.actionableShift}
              </p>
            </section>
          )}

          {selectedPost.bookExcerpt && (
            <section className="pt-6 border-t border-[#e5dfd2] space-y-2.5 font-serif">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#9d7b38] font-bold">
                <BookOpen className="w-3.5 h-3.5 text-[#9d7b38]" />
                <span>{selectedPost.bookExcerpt.chapter}</span>
              </div>
              <blockquote className="pl-4 border-l-2 border-[#d4af37] text-sm sm:text-base italic text-[#17181c] leading-[1.75]">
                &ldquo;{selectedPost.bookExcerpt.passage}&rdquo;
              </blockquote>
              <p className="text-xs sm:text-sm text-[#4e5159] leading-relaxed">
                <span className="font-mono uppercase text-[10px] font-bold text-[#9d7b38] mr-2">
                  Strategic Prompt:
                </span>
                {selectedPost.bookExcerpt.reflectionPrompt}
              </p>
            </section>
          )}

          {/* 9. READER QUESTIONS & ANSWERS (CLEAN UNBOXED ACCORDIONS) */}
          {selectedPost.faqItems && selectedPost.faqItems.length > 0 && (
            <section
              aria-label="Frequently Asked Questions for this Blog Article"
              className="pt-6 border-t border-[#e5dfd2] space-y-3"
              itemScope
              itemType="https://schema.org/FAQPage"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#0f1c2e] font-bold">
                  <HelpCircle className="w-3.5 h-3.5 text-[#8c6723]" />
                  <span>Executive Q&amp;A · Practical Questions</span>
                </div>
                <span className="text-[10px] font-mono text-[#64748b] uppercase">
                  Select to expand
                </span>
              </div>
              <div className="divide-y divide-[#e5dfd2] border-y border-[#e5dfd2]">
                {selectedPost.faqItems.map((item, qIdx) => (
                  <details
                    key={qIdx}
                    open={qIdx === 0}
                    className="group py-3 transition-colors"
                    itemScope
                    itemProp="mainEntity"
                    itemType="https://schema.org/Question"
                  >
                    <summary
                      className="cursor-pointer list-none flex items-center justify-between gap-3 text-xs sm:text-sm font-serif font-bold text-[#0f1c2e] hover:text-[#8c6723] transition-colors"
                      itemProp="name"
                    >
                      <span>{item.question}</span>
                      <span className="text-xs font-mono text-[#8c6723] shrink-0 group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <div
                      className="pt-2 pr-4"
                      itemScope
                      itemProp="acceptedAnswer"
                      itemType="https://schema.org/Answer"
                    >
                      <p
                        className="faq-answer-text text-xs sm:text-sm text-[#334155] font-serif leading-[1.75]"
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

          {/* 10. NECESSARY BOX: KEY TAKEAWAYS (POSITIONED AT THE VERY LAST) */}
          <section
            aria-label="Key Takeaways"
            className="article-takeaways dispatch-avoid-break rounded-none bg-[#faf6ee] border border-[#d4af37] shadow-xs overflow-hidden"
          >
            <div className="bg-[#0f1c2e] px-5 py-3 border-b border-[#d4af37] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#ebd071] font-bold">
                <Bookmark className="w-4 h-4 text-[#ebd071]" />
                <span>Key Takeaways</span>
              </div>
              <span className="text-[10px] font-mono uppercase text-[#cbd5e1]">
                Closing Synthesis
              </span>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <ol className="space-y-2.5 list-none p-0 m-0">
                {selectedPost.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      className="px-2 py-0.5 bg-[#0f1c2e] text-[#ebd071] font-mono text-[10px] font-bold shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm sm:text-[15px] font-serif font-semibold text-[#0f1c2e] leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
              {selectedPost.introspectiveQuestion && (
                <p className="pt-3 border-t border-[#e5d8bc] text-xs sm:text-sm font-serif italic text-[#3c3427]">
                  <strong className="not-italic font-mono uppercase text-[10px] text-[#8c6723] mr-2">
                    Decision Prompt:
                  </strong>
                  &ldquo;{selectedPost.introspectiveQuestion}&rdquo;
                </p>
              )}
            </div>
          </section>

          {/* 11. NECESSARY BOX: CLOSING CTA & NEXT BRIEFING FOOTER */}
          <div className="p-5 sm:p-6 rounded-none bg-[#0b1322] text-white border border-[#d4af37]/60 space-y-4">
            <div className="space-y-2.5 font-serif text-left">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#ebd071] font-bold block">
                Next Briefing &amp; Advisory Desk
              </span>
              <p className="text-xs sm:text-sm text-[#dbe3ee] leading-relaxed">
                {selectedPost.tulcSolutionCallout ||
                  'Ready to formalize these decision boundaries and execution rhythms across your leadership team? Our Fractional COO advisory team embeds alongside your leaders to install the structure end to end.'}
              </p>

              {selectedPost.curiosityNextLoop && (
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/15">
                  <p className="text-xs sm:text-sm text-[#f3e5ab] italic">
                    <span className="not-italic font-mono uppercase text-[10px] text-[#ebd071] font-bold mr-2">
                      Next in Series:
                    </span>
                    {selectedPost.curiosityNextLoop}
                  </p>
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
            </div>

            <div className="print:hidden pt-1 flex flex-wrap items-center gap-3">
              <button
                onClick={() => handleDownloadPdf(selectedPost)}
                disabled={isDownloadingPdf}
                className="px-4 py-2.5 bg-[#0e5a46] hover:bg-[#0b4636] disabled:opacity-75 text-white font-bold text-xs font-mono uppercase tracking-wider rounded-none transition-all inline-flex items-center justify-center gap-2 cursor-pointer border border-emerald-400/30"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isDownloadingPdf ? 'Preparing PDF...' : 'Download Blog PDF'}</span>
              </button>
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
                className="px-4 py-2.5 bg-gradient-to-r from-[#d4af37] via-[#ebd071] to-[#d4af37] hover:brightness-105 text-[#0b1322] font-bold text-xs font-mono uppercase tracking-wider rounded-none transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Run the 60-Sec Self-Diagnostic</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0b1322]" />
              </button>
              <button
                onClick={() => onOpenConsultation(`Dialogue initiated via Blog Article: "${selectedPost.title}"`)}
                className="px-4 py-2.5 bg-transparent hover:bg-[#162842] text-[#f5e6b3] hover:text-white border border-[#d4af37]/50 text-xs font-mono uppercase tracking-wider rounded-none transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Schedule Advisory Briefing</span>
              </button>
            </div>
          </div>

          {/* Navigation Back Buttons */}
          <div className="print:hidden pt-4 border-t border-[#f0eade] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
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

        {/* ALL 18 BLOG ARTICLES GRID */}
        <div
          id="all-dispatches-grid"
          className="print:hidden max-w-[1440px] mx-auto pt-10 border-t-2 border-[#cfc4ae] space-y-8 scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0f1c2e] text-[#ebd071] text-xs font-mono uppercase tracking-normal font-bold rounded-none shadow-xs border border-[#d4af37]/30">
                <BookOpen className="w-3.5 h-3.5 text-[#ebd071]" />
                <span>Executive Blog · 18 Leadership Articles</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0f1c2e] leading-tight tracking-tight font-serif">
                Executive Blog &amp;{' '}
                <span className="editorial-highlight-light text-[#8c6708]">Field Briefings</span>
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed font-serif">
                Eighteen research-backed executive briefings written with boardroom candor and operational rigor. Read any briefing, apply the criteria with your leadership team, or export the Playfair Display PDF.
              </p>
            </div>

            <div className="w-full md:w-80 relative">
              <Search className="w-4 h-4 text-[#0f1c2e] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search 18 blog articles (e.g. Clarity, AI, Rest)..."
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
              No blog articles match that search. Try &ldquo;Clarity&rdquo;, &ldquo;Delegation&rdquo;, or &ldquo;Focus&rdquo;.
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
                            <span className="text-[#8c6708] text-[10px]">Open Article</span>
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
                          {isSelected ? 'Reading Above' : 'Read Full Article'}
                        </span>
                        {post.researchCitation && (
                          <span className="text-[9px] font-mono text-[#0e5a46] bg-[#edf6f2] px-1.5 py-0.5 rounded-none border border-[#0e221d]/20 font-semibold">
                            Research
                          </span>
                        )}
                        <span className="text-[9px] font-mono text-[#0f1c2e] bg-[#eef3f9] px-1.5 py-0.5 rounded-none border border-[#0f1c2e]/20 font-semibold">
                          3-Step Guide
                        </span>
                        <span className="text-[9px] font-mono text-[#8c6723] bg-[#faf6ee] px-1.5 py-0.5 rounded-none border border-[#d4af37]/40 font-semibold">
                          PDF Ready
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#9d7b38] group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </a>
                );
              })}
            </div>
          )}

          {/* Implementation Dialogue Card */}
          <div className="p-5 sm:p-6 rounded-none bg-gradient-to-r from-[#0d1526] via-[#101e33] to-[#0e221d] text-white border border-[#d4af37]/50 space-y-3 shadow-lg mt-8">
            <div className="flex items-center gap-2 text-xs font-mono text-[#ebd071] font-bold uppercase">
              <Bookmark className="w-3.5 h-3.5" />
              <span>Private Implementation Support</span>
            </div>
            <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed max-w-3xl font-serif">
              Looking for an experienced operating partner to embed these decision frameworks and rhythms across your senior leadership bench? Initiate a confidential briefing anytime.
            </p>
            <button
              onClick={() => onOpenConsultation('Private Implementation Dialogue via Library')}
              className="pt-1 text-xs font-mono text-[#ebd071] hover:text-white transition-colors flex items-center gap-1.5 font-bold cursor-pointer"
            >
              <span>Schedule a Private Briefing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
