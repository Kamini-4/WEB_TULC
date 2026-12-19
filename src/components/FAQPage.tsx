import React, { useState, useMemo, useEffect } from 'react';
import {
  HelpCircle,
  Search,
  Copy,
  CheckCircle2,
  ExternalLink,
  Globe2,
  BookOpen,
  ChevronDown,
} from 'lucide-react';
import { SEOHead } from './SEOHead';
import { FAQ_ITEMS, FAQ_CATEGORIES } from '../data/faqData';

interface FAQPageProps {
  onNavigate: (target: string) => void;
  onOpenConsultation?: () => void;
}

const CATEGORY_ACCENT: Record<string, { border: string; badge: string; label: string }> = {
  overview: {
    border: 'border-l-4 border-l-[#0f1c2e]',
    badge: 'bg-[#eef3f9] text-[#0f1c2e] border-[#cbd5e1]',
    label: 'text-[#1d4e89]',
  },
  'founder-dependency': {
    border: 'border-l-4 border-l-[#b8860b]',
    badge: 'bg-[#faf4e4] text-[#8c6708] border-[#e6d5a9]',
    label: 'text-[#8c6708]',
  },
  accountability: {
    border: 'border-l-4 border-l-[#0e221d]',
    badge: 'bg-[#edf7f2] text-[#0e221d] border-[#bbf7d0]',
    label: 'text-[#166534]',
  },
  'strategic-alignment': {
    border: 'border-l-4 border-l-[#5c3d24]',
    badge: 'bg-[#f8f1eb] text-[#5c3d24] border-[#e5d0bd]',
    label: 'text-[#7c4a21]',
  },
  approach: {
    border: 'border-l-4 border-l-[#334155]',
    badge: 'bg-[#f1f5f9] text-[#334155] border-[#cbd5e1]',
    label: 'text-[#334155]',
  },
};

export const FAQPage: React.FC<FAQPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedFaqId, setCopiedFaqId] = useState<string | null>(null);
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  // Handle URL hash anchor scrolling & auto-opening that question's drop-box (e.g. /faq#faq-6)
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      setOpenFaqIds((prev) => ({ ...prev, [id]: true }));
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }, []);

  const toggleFaq = (faqId: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [faqId]: !prev[faqId] }));
  };

  const copyQuestionLink = (e: React.MouseEvent, faqId: string) => {
    e.stopPropagation();
    try {
      const url = `${window.location.origin}/faq#${faqId}`;
      navigator.clipboard.writeText(url);
      setCopiedFaqId(faqId);
      setTimeout(() => setCopiedFaqId(null), 2000);
    } catch {
      setCopiedFaqId(faqId);
      setTimeout(() => setCopiedFaqId(null), 2000);
    }
  };

  // Filter questions based on category and search query
  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesQuery =
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        `q${item.number}`.includes(q) ||
        item.number.toString() === q;

      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const allVisibleOpen =
    filteredFaqs.length > 0 && filteredFaqs.every((faq) => !!openFaqIds[faq.id]);

  const handleToggleAll = () => {
    if (allVisibleOpen) {
      setOpenFaqIds({});
    } else {
      const next: Record<string, boolean> = {};
      filteredFaqs.forEach((faq) => {
        next[faq.id] = true;
      });
      setOpenFaqIds(next);
    }
  };

  const faqSchemaData = useMemo(
    () => FAQ_ITEMS.map((item) => ({ question: item.question, answer: item.answer })),
    []
  );

  return (
    <div
      className="bg-[#f8f7f3] text-[#17181c] min-h-screen"
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <SEOHead
        title="Corporate FAQ & Leadership Architecture Guide | The Unbounded Leadership Co."
        description="Official 27-question guide on founder dependency, leadership architecture, decision rights, and organizational alignment by Suchita Sancheti."
        canonicalPath="/faq"
        keywords="founder dependency FAQ, leadership architecture FAQ, global leadership consultancy, decision rights, organizational alignment, Suchita Sancheti, delegation outcomes"
        faqData={faqSchemaData}
      />

      {/* Sovereign Midnight Navy Header Hero Band */}
      <header className="bg-gradient-to-br from-[#0b1322] via-[#101e33] to-[#0d1526] text-[#f8f6f0] border-b border-[#d4af37]/30 py-7 sm:py-9 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 hero-ambient-beam pointer-events-none opacity-60" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-xs bg-[#172844] border border-[#d4af37]/40 text-[#ebd071] font-mono text-[11px] uppercase tracking-wider font-bold mb-2.5">
            <Globe2 className="w-3.5 h-3.5" />
            <span>Global Leadership Consultancy · Founded by Suchita Sancheti</span>
          </div>

          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold font-serif text-white tracking-tight leading-tight">
            Leadership Architecture &amp; <span className="editorial-highlight-dark text-[#ebd071]">Governance FAQ</span>
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-[#cbd5e1] font-serif leading-relaxed max-w-2xl mx-auto">
            Twenty-seven definitive institutional answers addressing founder dependency, decision bottlenecks, global alignment, and self-sustaining organizational structures. Select any question to open its full executive answer.
          </p>

          {/* Quick Key Fact Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-[11px] font-mono">
            <span className="px-2.5 py-0.5 bg-[#141416] border border-[#d4af37]/40 rounded-xs font-semibold text-[#ebd071]">
              27 Verified Institutional Answers
            </span>
            <span className="px-2.5 py-0.5 bg-[#172844] border border-white/15 rounded-xs font-semibold text-white">
              5 Foundational Operating Categories
            </span>
            <span className="px-2.5 py-0.5 bg-[#0e221d] border border-emerald-400/30 rounded-xs font-semibold text-emerald-300">
              Schema.org FAQPage Validated
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Real-time Search & Category Navigation Bar */}
        <div className="bg-[#ffffff] border border-[#d8cebe] p-4 sm:p-5 rounded-md shadow-sm mb-6 space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#0f1c2e] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, keyword, or question (e.g. 'delegation', 'bottleneck', 'family office', 'decision rights')..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm font-serif bg-[#f8f7f3] border border-[#cbd5e1] rounded-xs focus:outline-none focus:border-[#0f1c2e] focus:bg-[#ffffff] text-[#17181c] placeholder:text-[#64748b] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[#6b6e76] hover:text-[#17181c] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#ece7dc]">
            {FAQ_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const count =
                cat.id === 'all'
                  ? FAQ_ITEMS.length
                  : FAQ_ITEMS.filter((i) => i.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-mono font-medium rounded-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#0f1c2e] text-[#ebd071] font-bold shadow-xs border border-[#d4af37]/40'
                      : 'bg-[#f4f1ea] text-[#334155] hover:bg-[#e8e2d5] hover:text-[#0f1c2e] border border-[#dcd4c3]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-2xs ${
                      isActive ? 'bg-[#d4af37] text-[#0f1c2e] font-bold' : 'bg-[#e2dacb] text-[#475569]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter + Expand/Collapse All Drop-Box Control */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 text-xs font-mono text-[#475569] border-b border-[#dcd4c3]">
          <div className="flex items-center gap-3">
            <span>
              Displaying <strong className="text-[#0f1c2e] font-bold">{filteredFaqs.length}</strong> of{' '}
              {FAQ_ITEMS.length} questions
            </span>
            {searchQuery && (
              <span className="text-[#9d7b38] font-bold">
                Filtered by: &ldquo;{searchQuery}&rdquo;
              </span>
            )}
          </div>

          {filteredFaqs.length > 0 && (
            <button
              type="button"
              onClick={handleToggleAll}
              className="px-3 py-1 text-[11px] font-mono font-bold uppercase rounded-xs bg-[#0f1c2e] hover:bg-[#1a2f4d] text-[#ebd071] border border-[#d4af37]/40 transition-colors cursor-pointer"
            >
              {allVisibleOpen ? 'Collapse All Answers' : 'Expand All Answers'}
            </button>
          )}
        </div>

        {/* FAQ Drop-Box Accordion List — All Answers Remain In DOM for 100% Google & AI Readability */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isCopied = copiedFaqId === faq.id;
            const isOpen = !!openFaqIds[faq.id] || searchQuery.trim().length > 0;
            const accent = CATEGORY_ACCENT[faq.category] || {
              border: 'border-l-4 border-l-[#0f1c2e]',
              badge: 'bg-[#faf6ee] text-[#9d7b38] border-[#ebdcc0]',
              label: 'text-[#64748b]',
            };

            return (
              <article
                key={faq.id}
                id={faq.id}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                className={`bg-[#ffffff] border border-[#dcd4c3] ${accent.border} hover:border-[#0f1c2e] rounded-xs shadow-2xs transition-all scroll-mt-24`}
              >
                {/* Clickable Question Drop-Box Header */}
                <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-answer`}
                    className="flex-1 text-left cursor-pointer group focus:outline-none"
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-2xs border ${accent.badge}`}>
                        Q{faq.number}
                      </span>
                      <span className={`text-[11px] font-mono font-semibold ${accent.label}`}>
                        {faq.categoryLabel}
                      </span>
                    </div>

                    <h2
                      itemProp="name"
                      className="text-base sm:text-lg font-serif font-bold text-[#0f1c2e] group-hover:text-[#8c6708] leading-snug tracking-tight transition-colors"
                    >
                      {faq.question}
                    </h2>
                  </button>

                  <div className="flex items-center gap-2 shrink-0 pt-0.5">
                    <button
                      type="button"
                      onClick={(e) => copyQuestionLink(e, faq.id)}
                      title={`Copy direct link for Question ${faq.number}`}
                      className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-2xs bg-[#f8f7f3] hover:bg-[#0f1c2e] text-[#17181c] hover:text-[#ebd071] border border-[#dcd4c3] transition-colors cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-700 font-bold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#9d7b38]" />
                          <span>Link</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-label={isOpen ? `Collapse answer for question ${faq.number}` : `Expand answer for question ${faq.number}`}
                      className={`w-8 h-8 rounded-xs border flex items-center justify-center transition-all cursor-pointer ${
                        isOpen
                          ? 'bg-[#0f1c2e] border-[#d4af37] text-[#ebd071]'
                          : 'bg-[#f8f7f3] border-[#dcd4c3] text-[#0f1c2e] hover:bg-[#0f1c2e] hover:text-[#ebd071]'
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Drop-Box Answer Panel — Always Mounted in DOM (CSS Grid Collapse) for Full Google & LLM Crawlability */}
                <div
                  id={`${faq.id}-answer`}
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-[#ece7dc] bg-[#fcfbf8]">
                      <p
                        itemProp="text"
                        className="faq-answer-text text-[13.5px] sm:text-[15px] font-serif text-[#2b2f38] leading-relaxed"
                      >
                        {faq.answer}
                      </p>

                      {faq.relevantLink && (
                        <div className="mt-4 pt-3 border-t border-[#ece7dc] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="text-[11px] font-mono text-[#64748b] italic">
                            Explore grounded architecture in this domain:
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigate(faq.relevantLink!.target)}
                            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0f1c2e] hover:text-[#9d7b38] transition-colors self-start sm:self-auto cursor-pointer"
                          >
                            <span>{faq.relevantLink.label}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#9d7b38]" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="p-8 text-center bg-[#ffffff] border border-[#dfd7c8] rounded-md space-y-3">
              <HelpCircle className="w-8 h-8 text-[#9d7b38] mx-auto opacity-70" />
              <h3 className="text-base font-serif font-bold text-[#17181c]">
                No matching questions found
              </h3>
              <p className="text-xs text-[#6b6e76] font-mono max-w-md mx-auto">
                No questions matched your search query &ldquo;{searchQuery}&rdquo;. Try searching for broader terms such as &ldquo;delegation&rdquo;, &ldquo;accountability&rdquo;, &ldquo;alignment&rdquo;, or &ldquo;architecture&rdquo;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-4 py-2 text-xs font-mono uppercase font-bold bg-[#0f1c2e] text-[#ebd071] rounded-xs hover:bg-[#172844] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Editorial Guidance & Publication Covenant Card — Deep Forest-Emerald Sovereign Surface */}
        <div className="mt-12 p-6 sm:p-8 bg-gradient-to-br from-[#0e221d] via-[#0d1c1e] to-[#0f1c2e] border border-[#d4af37]/40 rounded-md shadow-lg space-y-4 text-[#f8f6f0]">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#ebd071] font-bold">
            <BookOpen className="w-4 h-4 text-[#ebd071]" />
            <span>Institutional Perspective · Suchita Sancheti</span>
          </div>

          <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
            About The Unbounded Leadership Co. &amp; Our Global Focus
          </h3>

          <p className="text-xs sm:text-sm text-[#cbd5e1] font-serif leading-relaxed">
            The Unbounded Leadership Co. is a global leadership consultancy founded by Suchita Sancheti. We work with founders, CEOs and senior leadership teams in enterprise organisations, high-growth scale-ups and family offices worldwide. Our work focuses on leadership architecture: designing clearer ownership, decision authority and operating structures so that organisational performance depends less on constant intervention from individual leaders.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
            <div className="p-3.5 bg-[#142d27] border border-emerald-400/25 rounded-xs">
              <span className="font-bold text-[#ebd071] block">3-Stage Protocol</span>
              <span className="text-[#cbd5e1] text-[11px] mt-0.5 block">Baseline Audit · Structural Transformation · Sustained Alignment</span>
            </div>
            <div className="p-3.5 bg-[#162740] border border-blue-400/25 rounded-xs">
              <span className="font-bold text-[#ebd071] block">5 Canonical Domains</span>
              <span className="text-[#cbd5e1] text-[11px] mt-0.5 block">Executive Focus · Delegation Fidelity · Decision Speed · Peer Accountability · Business Independence</span>
            </div>
            <div className="p-3.5 bg-[#1c1d24] border border-[#d4af37]/30 rounded-xs">
              <span className="font-bold text-[#ebd071] block">Global Reach</span>
              <span className="text-[#cbd5e1] text-[11px] mt-0.5 block">Cross-market governance for enterprise &amp; family office leaders</span>
            </div>
          </div>

          <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-[#cbd5e1] font-mono">
              Ready to evaluate your organisation&apos;s leadership architecture?
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('test')}
                className="px-3.5 py-2 text-xs font-mono font-bold uppercase rounded-xs bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors cursor-pointer"
              >
                Take Free 60-Sec Assessment
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-4 py-2 text-xs font-mono font-bold uppercase rounded-xs bg-[#d4af37] text-[#0d1526] hover:bg-[#ebd071] transition-colors cursor-pointer"
              >
                Contact Advisory Desk
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
