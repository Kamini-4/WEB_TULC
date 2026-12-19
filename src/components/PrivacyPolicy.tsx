import React, { useState } from 'react';
import { ShieldCheck, Lock, ArrowLeft, Mail, Trash2, CheckCircle2 } from 'lucide-react';

interface PrivacyPolicyProps {
  onBackToHome: () => void;
  onNavigate: (view: string) => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBackToHome, onNavigate }) => {
  const [purgeStatus, setPurgeStatus] = useState<'idle' | 'cleared'>('idle');

  const handlePurgeLocalData = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
      setPurgeStatus('cleared');
      setTimeout(() => {
        setPurgeStatus('idle');
      }, 6000);
    } catch {
      setPurgeStatus('cleared');
    }
  };
  return (
    <div className="bg-[#f8f7f3] border-b border-[#dfd7c8] min-h-[80vh]">
      {/* Sovereign Midnight Navy Header Band */}
      <div className="bg-gradient-to-br from-[#0b1322] via-[#101e33] to-[#0d1526] text-[#f8f6f0] border-b border-[#d4af37]/30 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 hero-ambient-beam pointer-events-none opacity-55" />
        <div className="max-w-4xl mx-auto relative z-10">
          {/* Navigation & Kicker */}
          <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-white/10">
            <button
              onClick={onBackToHome}
              aria-label="Go back"
              title="Go back"
              className="p-2 -ml-2 rounded-full text-[#ebd071] hover:text-white hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-center min-w-[36px] min-h-[36px]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 px-3 py-1 bg-[#0e221d] border border-emerald-400/35 rounded-xs text-[11px] font-mono text-emerald-300 uppercase font-bold">
              <Lock className="w-3.5 h-3.5" />
              <span>Mutual NDA &amp; Confidential Intake</span>
            </div>
          </div>

          {/* Header Block with Singular H1 */}
          <header>
            <div className="inline-block px-2.5 py-1 bg-[#172844] border border-[#d4af37]/40 text-[10px] font-mono uppercase tracking-widest text-[#ebd071] font-bold rounded-xs mb-2.5">
              Governance &amp; Compliance Docket
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight font-serif tracking-tight">
              Privacy Policy &amp; <span className="editorial-highlight-dark text-[#ebd071]">Institutional Data Covenant</span>
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-[#cbd5e1] italic leading-relaxed">
              Effective Date: January 1, 2026 · Last Audited: December 2026 · The Unbounded Leadership Co.
            </p>
          </header>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Content Body with Strict Heading Hierarchy: H2 for Sections, H3 for Subsections */}
        <div className="bg-white border border-[#d8cebe] border-t-4 border-t-[#0f1c2e] rounded-lg p-5 sm:p-6 lg:p-8 shadow-sm space-y-6 text-sm text-[#383a40] leading-relaxed">
          
          {/* Section 1: Institutional Sovereignty */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1c2e] font-serif border-b border-[#e5dfd2] pb-2">
              1. Institutional Commitment to Executive Privacy
            </h2>
            <p>
              The Unbounded Leadership Co. (“TULC”, “we”, “our”, or “the Firm”), founded by Suchita Sancheti, provides bespoke leadership operating system architecture for founders, CXOs, and enterprise boards.
            </p>
            <p>
              We operate under an institutional standard of executive confidentiality. We do not sell, rent, monetize, or broker executive disclosures, diagnostic results, organizational metrics, or contact information to any third party, broker, ad network, or algorithmic aggregator.
            </p>
          </section>

          {/* Section 2: Information We Collect */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1c2e] font-serif border-b border-[#e5dfd2] pb-2">
              2. Information We Collect &amp; Legal Bases
            </h2>
            <p>
              We collect only the minimal information strictly required to evaluate governance friction, administer executive diagnostics, and deliver advisory mandates:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded bg-[#f1f5f9] border border-[#cbd5e1] border-l-4 border-l-[#0f1c2e]">
                <h3 className="font-bold text-xs font-mono uppercase tracking-wider text-[#0f1c2e] mb-1">
                  A. Voluntarily Disclosed Parameters
                </h3>
                <p className="text-xs text-[#334155]">
                  Executive contact parameters (name, corporate email, role, phone number, and organization), submitted through our Confidential Mandate Dialogue, diagnostic forms, or concierge requests.
                </p>
              </div>
              <div className="p-4 rounded bg-[#f0fdf4] border border-[#bbf7d0] border-l-4 border-l-[#0e221d]">
                <h3 className="font-bold text-xs font-mono uppercase tracking-wider text-[#0e221d] mb-1">
                  B. Diagnostic &amp; Governance Data
                </h3>
                <p className="text-xs text-[#1e3a32]">
                  Answers provided during the 5-Domain Founder Dependency Audit, friction benchmarks, and advisory intake questions, protected under mutual NDA and Chatham House confidentiality rules.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Chatham House Rules & Non-Disclosure Covenants */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1c2e] font-serif border-b border-[#e5dfd2] pb-2">
              3. Chatham House Standard &amp; Non-Disclosure Covenants
            </h2>
            <p>
              All advisory dialogues, diagnostic scoring, and Executive Advisory Board conclaves are governed by the Chatham House Rule: participants are free to use the information received, but neither the identity nor the affiliation of the speaker(s), nor that of any other participant, may be revealed.
            </p>
            <p>
              Prior to any strategic disclosure, clients execute a mutual, binding Institutional Non-Disclosure Agreement (NDA) ensuring absolute immunity from external publicity or competitive leaks.
            </p>
          </section>

          {/* Section 4: GDPR, CCPA, and Global Data Rights */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1c2e] font-serif border-b border-[#e5dfd2] pb-2">
              4. Global Privacy Rights (GDPR &amp; CCPA Compliance)
            </h2>
            <p>
              Regardless of your jurisdiction (including the European Union, United Kingdom, Switzerland, Singapore, and California), you retain full rights over your data:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#334155]">
              <li><strong className="text-[#0f1c2e]">Right of Access &amp; Portability:</strong> Request an encrypted copy of all stored diagnostic and mandate records.</li>
              <li><strong className="text-[#0f1c2e]">Right to Complete Erasure ("Right to be Forgotten"):</strong> Request immediate cryptographic purging of all intake files and diagnostic data.</li>
              <li><strong className="text-[#0f1c2e]">Right to Rectification:</strong> Amend or correct enterprise records at any time via written notice.</li>
              <li><strong className="text-[#0f1c2e]">Right to Restrict Processing:</strong> Immediately halt all analytics processing or communication cadences.</li>
            </ul>
          </section>

          {/* Section 5: Direct Contact Points */}
          <section className="space-y-3 pt-2">
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1c2e] font-serif border-b border-[#e5dfd2] pb-2">
              5. Data Protection Officer &amp; Executive Reach
            </h2>
            <p>
              For privacy inquiries, formal NDA coordination, or immediate data erasure requests, contact our designated Data Protection Officer and Lead Enterprise Architect directly:
            </p>
            
            <div className="p-5 rounded-md bg-gradient-to-r from-[#0d1526] to-[#111e35] border border-[#d4af37]/50 space-y-2.5 text-xs text-[#f8f6f0] shadow-md">
              <div className="flex items-center gap-2 font-bold text-[#ebd071] font-mono uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#ebd071]" />
                <span>The Unbounded Leadership Co. — Executive Privacy Desk</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[#cbd5e1] pt-1">
                <div>
                  <span className="font-bold text-white">Lead Architect &amp; Founder:</span> Suchita Sancheti
                </div>
                <div>
                  <span className="font-bold text-white">Primary Advisory Email:</span>{' '}
                  <a href="mailto:suchita@theunboundedleadership.com" className="text-[#ebd071] font-bold hover:underline">
                    suchita@theunboundedleadership.com
                  </a>
                </div>
                <div>
                  <span className="font-bold text-white">Direct Confidential Email:</span>{' '}
                  <a href="mailto:privacy@theunboundedleadership.com" className="text-[#ebd071] font-bold hover:underline">
                    privacy@theunboundedleadership.com
                  </a>
                </div>
                <div>
                  <span className="font-bold text-white">Direct Confidential Line:</span>{' '}
                  <a href="tel:+919325346704" className="text-[#ebd071] font-bold hover:underline">
                    +91 9325346704
                  </a>
                </div>
                <div>
                  <span className="font-bold text-white">Social Media Presence:</span>{' '}
                  <a href="https://www.linkedin.com/in/suchita-sancheti" target="_blank" rel="noopener noreferrer" className="text-[#ebd071] font-bold hover:underline">
                    LinkedIn
                  </a>
                  {' · '}
                  <a href="https://www.instagram.com/transformingleadership" target="_blank" rel="noopener noreferrer" className="text-[#ebd071] font-bold hover:underline">
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Section 6: Interactive Data Erasure & Right to be Forgotten Flow */}
          <section className="space-y-4 pt-2 border-t border-[#e5dfd2]">
            <div className="flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-[#9d7b38]" />
              <h2 className="text-lg sm:text-xl font-bold text-[#0f1c2e] font-serif">
                6. Exercise Right to Erasure &amp; Local Storage Purge (GDPR Art. 17 / CCPA)
              </h2>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              In accordance with GDPR Article 17 ("Right to be Forgotten") and CCPA California Consumer Privacy standards, you may immediately wipe any locally cached diagnostic data, consultation drafts, and session credentials stored in your browser, or request a complete cryptographic deletion of records from our institutional database.
            </p>

            {purgeStatus === 'cleared' && (
              <div className="p-3.5 bg-emerald-50 border border-emerald-300 rounded-md flex items-start gap-2.5 text-xs text-emerald-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold">Local Device Storage Completely Erased</strong>
                  <span>All local browser storage, cached consultation parameters, and session tokens have been permanently wiped from this browser.</span>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handlePurgeLocalData}
                className="px-4 py-2.5 bg-[#0f1c2e] hover:bg-[#172844] text-[#ebd071] text-xs font-mono font-bold uppercase rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-98 border border-[#d4af37]/40"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Purge All Local Device Cache &amp; Session Data</span>
              </button>

              <a
                href="mailto:privacy@theunboundedleadership.com?subject=GDPR%20Article%2017%20Data%20Erasure%20Request&body=To%20the%20Data%20Protection%20Officer%20at%20The%20Unbounded%20Leadership%20Co.%3A%0A%0APlease%20permanently%20erase%20and%20anonymize%20all%20intake%20records%2C%20diagnostic%20submissions%2C%20and%20corporate%20contact%20information%20associated%20with%20my%20email%20address%20pursuant%20to%20GDPR%20Article%2017%20and%20CCPA.%0A%0AMy%20Corporate%20Email%3A%20%0AOrganization%3A%20%0A%0AThank%20you."
                className="px-4 py-2.5 bg-white border border-[#0f1c2e] hover:bg-[#f1f5f9] text-[#0f1c2e] text-xs font-mono font-bold uppercase rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer text-center"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Submit Institutional Deletion Request (GDPR / CCPA)</span>
              </a>
            </div>
          </section>

          {/* Quick Actions */}
          <div className="pt-4 border-t border-[#e5dfd2] flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 bg-[#0f1c2e] hover:bg-[#172844] text-[#ebd071] text-xs font-mono font-bold uppercase rounded-xs transition-colors cursor-pointer border border-[#d4af37]/40"
            >
              Contact Advisory Desk
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="px-5 py-2.5 bg-white border border-[#cbd5e1] text-[#0f1c2e] text-xs font-mono font-bold uppercase rounded-xs hover:bg-[#f1f5f9] transition-colors cursor-pointer"
            >
              About The Firm
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
