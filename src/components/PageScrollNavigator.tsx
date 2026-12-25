import React from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Floating directional scroll pad providing smooth Up / Down section scrolling
 * and Left / Right horizontal scrolling for carousels, tables, and wide strips.
 */
export const PageScrollNavigator: React.FC = () => {
  const scrollVertical = (direction: 'up' | 'down') => {
    const delta = Math.round(window.innerHeight * 0.72) * (direction === 'down' ? 1 : -1);
    window.scrollBy({ top: delta, behavior: 'smooth' });
  };

  const scrollHorizontal = (direction: 'left' | 'right') => {
    const delta = 320 * (direction === 'right' ? 1 : -1);
    // Find the best visible horizontally scrollable container nearest the viewport center
    const candidates = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.touch-scroll-x, [data-horizontal-scroll="true"], .overflow-x-auto'
      )
    ).filter((el) => {
      if (el.scrollWidth <= el.clientWidth + 8) return false;
      const rect = el.getBoundingClientRect();
      return rect.bottom > 40 && rect.top < window.innerHeight - 40;
    });

    if (candidates.length > 0) {
      const midY = window.innerHeight / 2;
      candidates.sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        return Math.abs((ra.top + ra.bottom) / 2 - midY) - Math.abs((rb.top + rb.bottom) / 2 - midY);
      });
      candidates[0].scrollBy({ left: delta, behavior: 'smooth' });
      return;
    }

    // Fallback: scroll the window horizontally if the page itself overflows
    window.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div
      aria-label="Page directional scroll controls"
      className="fixed bottom-[calc(4.6rem+env(safe-area-inset-bottom,0px))] md:bottom-5 right-3 sm:right-5 z-40 print:hidden select-none"
    >
      <div className="bg-[#0b1322]/92 backdrop-blur-md border border-[#d4af37]/65 rounded-xl p-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.45)] flex flex-col items-center gap-0.5">
        <button
          type="button"
          onClick={() => scrollVertical('up')}
          aria-label="Scroll up"
          title="Scroll up"
          className="w-9 h-9 rounded-lg flex items-center justify-center text-[#ebd071] hover:bg-[#d4af37]/20 active:scale-95 transition-all cursor-pointer"
        >
          <ChevronUp className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => scrollHorizontal('left')}
            aria-label="Scroll left"
            title="Scroll sideways left"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#ebd071] hover:bg-[#d4af37]/20 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-[#d4af37]/80"
          />
          <button
            type="button"
            onClick={() => scrollHorizontal('right')}
            aria-label="Scroll right"
            title="Scroll sideways right"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#ebd071] hover:bg-[#d4af37]/20 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => scrollVertical('down')}
          aria-label="Scroll down"
          title="Scroll down"
          className="w-9 h-9 rounded-lg flex items-center justify-center text-[#ebd071] hover:bg-[#d4af37]/20 active:scale-95 transition-all cursor-pointer"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
