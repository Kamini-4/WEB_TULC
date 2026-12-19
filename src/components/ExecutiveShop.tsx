import React, { useState, Suspense, lazy } from 'react';
import {
  CheckCircle2,
  ArrowLeft,
  CreditCard,
  Percent,
  Layers,
} from 'lucide-react';
import type { PaymentItem } from './payment/PaymentModal';

const PaymentModal = lazy(() =>
  import('./payment/PaymentModal').then((m) => ({ default: m.PaymentModal }))
);
import { formatExactAmount } from '../utils/pricing';

export interface ShopDocument {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  pages: number;
  format: string;
  priceFormatted: string;
  description: string;
}

export interface ToolkitItem {
  id: string;
  tierNumber: string;
  title: string;
  subtitle: string;
  priceINR: number;
  formulaNote: string;
  bestFor: string;
  whatItFixes: string;
  deliverables: string[];
  isPopular?: boolean;
}

export const TOOLKITS: ToolkitItem[] = [
  {
    id: 'delegation-matrix',
    tierNumber: '01',
    title: 'The ₹425000 Delegation Matrix',
    subtitle: 'Give managers pre-approved signing rights under ₹425000 without asking you.',
    priceINR: 6850,
    formulaNote: 'Rulebook ₹2750 + Matrix ₹2250 + Protocol ₹1850',
    bestFor: 'Founders answering daily approval messages for operational expenses.',
    whatItFixes: 'Stops routine decisions from piling up. Empowers leads to act immediately.',
    deliverables: [
      '1-Page Delegation Rulebook',
      'Reversible Capital Decision Matrix',
      'Emergency Escalation & Audit Protocol',
    ],
  },
  {
    id: 'execution-loop',
    tierNumber: '02',
    title: 'The 14-Day Autonomous Execution Loop',
    subtitle: 'Eliminate status update meetings with bi-weekly delivery commitments.',
    priceINR: 9850,
    formulaNote: 'Sprint Spec ₹3950 + Async ₹3250 + Rubric ₹2650',
    bestFor: 'Teams trapped in endless check-in calls and circular debates.',
    whatItFixes: 'Removes weekly check-in meetings. One owner per outcome delivers on time.',
    deliverables: [
      'Meeting-Free 14-Day Delivery Sprint Template',
      'Asynchronous Weekly Check-In Protocol',
      'Single-Point Ownership & Status Rubric',
    ],
    isPopular: true,
  },
  {
    id: 'founder-decoupling-suite',
    tierNumber: '03',
    title: 'The Complete Founder Decoupling Suite',
    subtitle: 'The complete architecture so operations compound across a 30-day absence.',
    priceINR: 14850,
    formulaNote: 'Runbook ₹6150 + Charter ₹4950 + Risk Kit ₹3750',
    bestFor: 'Founders preparing for enterprise scale or board governance.',
    whatItFixes: 'Removes key-person risk. Delivery and sales close without your physical presence.',
    deliverables: [
      '30-Day Founder Absence Runbook',
      'C-Suite Governance Charter & Decision Map',
      'Executive Authority & Risk Firewall Kit',
    ],
  },
];

const BUNDLE_INDIVIDUAL_SUM = Number((6850.00 + 9850.00 + 14850.00).toFixed(2)); // ₹31550.00 exact
const BUNDLE_DISCOUNT_AMOUNT = Number((BUNDLE_INDIVIDUAL_SUM * 0.25).toFixed(2)); // ₹7887.50 exact
const BUNDLE_FINAL_PRICE = Number((BUNDLE_INDIVIDUAL_SUM - BUNDLE_DISCOUNT_AMOUNT).toFixed(2)); // ₹23662.50 exact

const TOOLKIT_THEMES = [
  {
    ribbonBg: 'bg-[#0f1c2e] text-[#ebd071] border-b border-[#d4af37]/30',
    ribbonLabel: 'CAPITAL AUTHORITY PROTOCOL',
    cardBorder: 'border-t-4 border-t-[#0f1c2e] border-[#d8cebe] hover:border-[#0f1c2e]',
    badgeColor: 'text-[#1d4e89]',
    bestForBg: 'bg-[#f1f5f9] border-[#cbd5e1]',
    bestForLabel: 'text-[#0f1c2e]',
    checkColor: 'text-[#1d4e89]',
    ctaBg: 'bg-[#0f1c2e] hover:bg-[#172b47] text-[#f8f6f0] border-[#d4af37]/40',
  },
  {
    ribbonBg: 'bg-[#141416] text-[#ebd071] border-b border-[#d4af37]/50',
    ribbonLabel: 'HIGHEST-VELOCITY SELECTION',
    cardBorder: 'border-2 border-[#141416] ring-1 ring-[#d4af37]/60',
    badgeColor: 'text-[#9d7b38]',
    bestForBg: 'bg-[#faf6ec] border-[#e6d5a9]',
    bestForLabel: 'text-[#8c6708]',
    checkColor: 'text-[#9d7b38]',
    ctaBg: 'bg-gradient-to-r from-[#d4af37] to-[#b8860b] hover:from-[#e5be48] hover:to-[#c99518] text-[#141416] border-[#d4af37]',
  },
  {
    ribbonBg: 'bg-[#0e221d] text-[#a7f3d0] border-b border-emerald-500/30',
    ribbonLabel: 'BOARD-READY CONTINUITY SUITE',
    cardBorder: 'border-t-4 border-t-[#0e221d] border-[#d8cebe] hover:border-[#0e221d]',
    badgeColor: 'text-[#166534]',
    bestForBg: 'bg-[#f0fdf4] border-[#bbf7d0]',
    bestForLabel: 'text-[#0e221d]',
    checkColor: 'text-[#166534]',
    ctaBg: 'bg-[#0e221d] hover:bg-[#15352d] text-[#f8f6f0] border-emerald-400/30',
  },
];

interface ExecutiveShopProps {
  onBackToHome: () => void;
  onExploreServices: () => void;
  onInquireDocument: (doc: ShopDocument) => void;
}

export const ExecutiveShop: React.FC<ExecutiveShopProps> = ({
  onBackToHome,
  onExploreServices,
}) => {
  const [activePaymentItem, setActivePaymentItem] = useState<PaymentItem | null>(null);

  const handleRequisition = (item: ToolkitItem) => {
    setActivePaymentItem({
      id: item.id,
      title: item.title,
      subtitle: item.subtitle,
      priceINR: item.priceINR,
      category: 'toolkit',
      deliverables: item.deliverables,
    });
  };

  const handleBuyAllBundle = () => {
    setActivePaymentItem({
      id: 'complete-executive-bundle',
      title: 'The Complete 3-Toolkit Sovereign Suite',
      subtitle: `All 3 Executive Toolkits — 25.00% Suite Credit (${formatExactAmount(BUNDLE_DISCOUNT_AMOUNT)} saved)`,
      priceINR: BUNDLE_FINAL_PRICE,
      category: 'toolkit',
      deliverables: [
        'Toolkit 01: The ₹425000 Delegation Matrix',
        'Toolkit 02: The 14-Day Autonomous Execution Loop',
        'Toolkit 03: Complete Founder Decoupling Suite',
      ],
    });
  };

  return (
    <div className="min-h-screen bg-[#efe8d8] text-[#17181c]">
      {/* Sovereign Deep Midnight-Navy Header Band */}
      <div className="bg-gradient-to-br from-[#0b1322] via-[#111e35] to-[#0d1526] text-[#f8f6f0] border-b border-[#d4af37]/30 py-8 sm:py-10 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 hero-ambient-beam pointer-events-none opacity-60" />
        <div className="max-w-6xl mx-auto space-y-5 relative z-10">
          {/* Top Utility Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#f8f6f0] hover:text-[#ebd071] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#ebd071]" />
              <span>Back to Overview</span>
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#141416] border border-[#d4af37]/60 rounded-xs text-[11px] font-mono text-[#ebd071] font-bold">
              <Percent className="w-3 h-3 text-[#ebd071] shrink-0" />
              <span>100.00% Advisory Credit: Every Rupee Credited Toward Future Mandates</span>
            </div>

            <button
              type="button"
              onClick={onExploreServices}
              className="text-xs font-mono font-bold uppercase text-[#ebd071] hover:text-white transition-colors cursor-pointer"
            >
              <span>Explore Services →</span>
            </button>
          </div>

          {/* Header */}
          <div className="text-center space-y-2 max-w-3xl mx-auto pt-1">
            <span className="inline-block px-3 py-1 bg-[#172844] border border-[#d4af37]/40 text-[11px] font-mono uppercase tracking-wider text-[#ebd071] font-bold rounded-xs">
              Executive Toolkits · Fixed INR Pricing
            </span>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold font-serif text-white tracking-tight">
              Executive Toolkits &amp; <span className="editorial-highlight-dark text-[#ebd071]">Delegation Systems</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#cbd5e1] max-w-2xl mx-auto leading-relaxed">
              Ready-to-deploy delegation rules, decision templates, and meeting-free execution frameworks engineered by{' '}
              <strong className="text-[#ebd071] font-bold">Suchita Sancheti</strong>. Priced in INR (+ 18.00% GST at checkout; multi-currency settlement supported).
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Surface */}
      <div className="max-w-6xl mx-auto py-6 sm:py-8 px-4 sm:px-6 space-y-5">
        {/* 3 Color-Varied Toolkit Cards — 1-Col Phone, 2+1 Tablet, 3-Col Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {TOOLKITS.map((item, index) => {
            const theme = TOOLKIT_THEMES[index] || TOOLKIT_THEMES[0];

            return (
              <div
                key={item.id}
                className={`bg-white rounded-md flex flex-col justify-between transition-all duration-200 relative shadow-sm fluid-card-lift overflow-hidden ${
                  index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                } ${theme.cardBorder}`}
              >
                <div className={`${theme.ribbonBg} text-[10px] font-mono uppercase font-black tracking-wider px-4 py-1.5 flex items-center justify-center gap-1.5`}>
                  <Layers className="w-3 h-3 shrink-0" />
                  <span>{theme.ribbonLabel}</span>
                </div>

                <div className="p-5 space-y-3.5">
                  <div className="flex items-start justify-between border-b border-[#ebdcc0] pb-3 gap-2">
                    <div>
                      <span className={`text-[11px] font-mono font-black uppercase block ${theme.badgeColor}`}>
                        Toolkit {item.tierNumber}
                      </span>
                      <span className="text-[10px] font-mono text-[#6b6e76] block mt-0.5">
                        {item.formulaNote}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-sm font-mono font-bold text-[#17181c] tabular-nums">
                        {formatExactAmount(item.priceINR)}
                      </span>
                      <span className="text-[10px] font-mono text-[#6b6e76] block">
                        INR · Ex-GST
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-lg font-bold font-serif text-[#17181c] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#4e5159] leading-relaxed">{item.subtitle}</p>
                  </div>

                  <div className={`p-3 border rounded-xs space-y-0.5 ${theme.bestForBg}`}>
                    <span className={`text-[10px] font-mono uppercase font-bold tracking-wider block ${theme.bestForLabel}`}>
                      Best For
                    </span>
                    <p className="text-xs text-[#17181c] font-medium leading-snug">
                      {item.bestFor}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <span className={`text-[10px] font-mono uppercase font-bold tracking-wider block ${theme.badgeColor}`}>
                      Included Deliverables
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#17181c]">
                      {item.deliverables.map((del, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${theme.checkColor}`} />
                          <span className="font-medium leading-snug">{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-5 pt-3 border-t border-[#f0ede6]">
                  <button
                    type="button"
                    onClick={() => handleRequisition(item)}
                    className={`w-full py-2.5 px-3 font-bold text-xs font-mono uppercase tracking-wider rounded-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${theme.ctaBg}`}
                  >
                    <CreditCard className="w-3.5 h-3.5 shrink-0" />
                    <span>Acquire Now · {formatExactAmount(item.priceINR)}</span>
                  </button>
                  <span className="text-[10px] font-mono text-[#6b6e76] text-center block mt-1.5">
                    Server computes exact 18.00% IGST / GST breakdown
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete Bundle Strip — Deep Midnight Navy & Champagne Gold */}
        <div className="p-5 sm:p-6 rounded-md bg-gradient-to-r from-[#0d1526] via-[#141416] to-[#0e221d] border border-[#d4af37] text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#ebd071] font-bold">
              <Percent className="w-3 h-3 text-[#ebd071]" />
              <span>
                Exact 25.00% Bundle Calculation · Save {formatExactAmount(BUNDLE_DISCOUNT_AMOUNT)}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold font-serif text-[#f4ecd8]">
              Complete 3-Toolkit Sovereign Suite:{' '}
              <span className="text-sm font-mono font-bold text-[#ebd071] tabular-nums">
                {formatExactAmount(BUNDLE_FINAL_PRICE)} INR
              </span>
            </h3>
            <p className="text-xs text-zinc-300 max-w-2xl">
              Includes all 3 toolkits (combined value{' '}
              <span className="line-through text-zinc-400 font-mono">
                {formatExactAmount(BUNDLE_INDIVIDUAL_SUM)}
              </span>
              ) with 25.00% suite savings applied:{' '}
              <strong className="text-[#ebd071] font-mono">{formatExactAmount(BUNDLE_FINAL_PRICE)} INR</strong>
            </p>
          </div>

          <button
            type="button"
            onClick={handleBuyAllBundle}
            className="w-full md:w-auto px-5 py-3 min-h-[44px] bg-[#d4af37] hover:bg-[#ebd071] text-[#0d1526] font-black text-xs uppercase font-mono tracking-wider rounded-xs transition-all shrink-0 cursor-pointer flex items-center justify-center gap-2 sm:whitespace-nowrap shadow-md"
          >
            <CreditCard className="w-4 h-4 text-[#0d1526] shrink-0" />
            <span>Acquire Suite · {formatExactAmount(BUNDLE_FINAL_PRICE)}</span>
          </button>
        </div>
      </div>

      {activePaymentItem && (
        <Suspense fallback={null}>
          <PaymentModal
            isOpen={!!activePaymentItem}
            onClose={() => setActivePaymentItem(null)}
            item={activePaymentItem}
          />
        </Suspense>
      )}
    </div>
  );
};
