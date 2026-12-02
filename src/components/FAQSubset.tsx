import React, { useState } from 'react';
import { HelpCircle, ArrowRight, ExternalLink, ChevronDown } from 'lucide-react';
import { FAQItem } from '../data/faqData';

interface FAQSubsetProps {
  title?: string;
  subtitle?: string;
  items: FAQItem[];
  onNavigate: (target: string) => void;
  showViewAllLink?: boolean;
}

export const FAQSubset: React.FC<FAQSubsetProps> = ({
  title = 'Frequently Asked Questions',
  subtitle = 'Institutional insights on leadership architecture and founder delegation.',
  items,
  onNavigate,
  showViewAllLink = true,
}) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className="p-4 sm:p-6 bg-[#f6f1e6] border border-[#d8cebe] rounded-md shadow-xs my-6"
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-[#dfd5c3] gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-[#9d7b38] font-bold">
            <HelpCircle className="w-3.5 h-3.5 text-[#9d7b38]" />
            <span>Essential Executive FAQ</span>
          </div>
          <h3 className="text-base sm:text-lg font-serif font-bold text-[#0f1c2e] mt-0.5">
            {title}
          </h3>
          <p className="text-xs text-[#555861] font-mono mt-0.5">
            {subtitle}
          </p>
        </div>

        {showViewAllLink && (
          <button
            type="button"
            onClick={() => onNavigate('faq')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-bold uppercase rounded-xs bg-[#0f1c2e] text-[#ebd071] hover:bg-[#1a2f4d] border border-[#d4af37]/40 transition-colors shrink-0 cursor-pointer"
          >
            <span>View All 27 Questions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="space-y-2.5">
        {items.map((item) => {
          const isOpen = !!openIds[item.id];
          return (
            <article
              key={item.id}
              id={item.id}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              className="bg-[#ffffff] border border-[#e2d9c8] border-l-4 border-l-[#0f1c2e] rounded-xs shadow-2xs hover:border-[#0f1c2e] transition-colors"
            >
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                aria-controls={`${item.id}-subset-answer`}
                className="w-full p-3.5 sm:p-4 text-left flex items-center justify-between gap-3 cursor-pointer group"
              >
                <h4
                  itemProp="name"
                  className="text-sm sm:text-base font-serif font-bold text-[#0f1c2e] group-hover:text-[#8c6708] leading-snug transition-colors"
                >
                  <span className="text-[#9d7b38] font-mono text-xs mr-2 font-bold">Q{item.number}.</span>
                  {item.question}
                </h4>

                <span
                  className={`w-7 h-7 rounded-xs border flex items-center justify-center shrink-0 transition-all ${
                    isOpen
                      ? 'bg-[#0f1c2e] border-[#d4af37] text-[#ebd071]'
                      : 'bg-[#f8f7f3] border-[#dcd4c3] text-[#0f1c2e]'
                  }`}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>

              {/* Drop-Box Answer Panel — Always in DOM for Full Google & LLM Crawlability */}
              <div
                id={`${item.id}-subset-answer`}
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-3.5 sm:px-4 pb-4 pt-2.5 border-t border-[#efe9dc] bg-[#fcfbf8]">
                    <p
                      itemProp="text"
                      className="faq-answer-text text-xs sm:text-sm text-[#3b3f48] font-serif leading-relaxed"
                    >
                      {item.answer}
                    </p>

                    {item.relevantLink && (
                      <div className="mt-3 pt-2 border-t border-[#efe9dc] flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#9d7b38] font-bold">
                          {item.categoryLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate(item.relevantLink!.target)}
                          className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#0f1c2e] hover:text-[#9d7b38] transition-colors cursor-pointer"
                        >
                          <span>{item.relevantLink.label}</span>
                          <ExternalLink className="w-3 h-3 text-[#9d7b38]" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
