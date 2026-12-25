import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Terminal, 
  Activity, 
  AlertTriangle, 
  Layers, 
  Binary, 
  Lock, 
  Mic, 
  Scale, 
  Printer, 
  Compass, 
  ArrowRight,
  TrendingDown,
  Eye,
  CheckCircle2,
  Fingerprint
} from 'lucide-react';

interface SovereignDossierFeaturesProps {
  onTakeTest?: () => void;
  onBookBriefing?: () => void;
}

export const SovereignDossierFeatures: React.FC<SovereignDossierFeaturesProps> = ({
  onTakeTest,
  onBookBriefing
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'part1' | 'part2'>('all');
  const [activeSimTier, setActiveSimTier] = useState<number>(3); // 1, 2, 3, 4
  const [simulatedHash, setSimulatedHash] = useState<string>('a8f94c71b02de897c31d5e2397184ff98203cba799d1235b88c148286a4e3210');
  const [isVerifyingHash, setIsVerifyingHash] = useState<boolean>(false);

  const handleRegenerateHash = () => {
    setIsVerifyingHash(true);
    setTimeout(() => {
      const chars = '0123456789abcdef';
      let result = '';
      for (let i = 0; i < 64; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
      }
      setSimulatedHash(result);
      setIsVerifyingHash(false);
    }, 450);
  };

  const tiers = [
    {
      tier: 'Tier 1: Founder-Centric Operator',
      desc: 'Tactical execution relies on founder availability. High approval friction; operations slow whenever the founder steps away.',
      multiple: 'High Key-Person Dependency Risk',
      status: 'Manual Bottlenecks'
    },
    {
      tier: 'Tier 2: Transitional Management',
      desc: 'Direct reports handle routine tasks but escalate strategic trade-offs upward. Moderate coordination delay.',
      multiple: 'Partial Delegation Clarity',
      status: 'Ad-Hoc Operating Rules'
    },
    {
      tier: 'Tier 3: Autonomous Operating Team',
      desc: 'Written decision boundaries and 14-day execution loops. Senior leaders manage their domains independently.',
      multiple: 'Target: 14-Day Absence Readiness',
      status: 'Structured Operating Model'
    },
    {
      tier: 'Tier 4: Self-Running Enterprise',
      desc: 'Full decoupling across pipeline, hiring, and client delivery backed by peer scorecards and quarterly continuity audits.',
      multiple: 'Target: 30-Day Absence Continuity',
      status: 'Durable Operational Independence'
    }
  ];

  return (
    <section className="bg-[#f8f6f0] text-[#17181c] py-7 sm:py-9 border-y border-[#dfd7c8] relative overflow-hidden font-sans">
      {/* Background Subtle Architectural Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #9d7b38 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#9d7b38]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Badge & Title with Official Gold & Navy Crest */}
        <div className="max-w-4xl mx-auto text-center space-y-3 mb-6 sm:mb-8">
          <div className="flex justify-center mb-2">
            <div className="p-1.5 rounded-lg border-2 border-[#d4af37] shadow-xl bg-[#0c1322] max-w-[180px] sm:max-w-[210px]">
              <img 
                src="/assets/tulc-gold-navy-crest.webp" 
                alt="The Executive Dossier Official Crest" 
                className="w-full h-auto rounded-xs object-contain"
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#17181c] border border-[#d4af37] text-[11px] font-mono text-[#d4af37] uppercase tracking-wider shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>5-Domain Executive Diagnostic Instrument</span>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-serif tracking-tight text-[#17181c] leading-tight">
            The Executive Operations Dossier
          </h2>

          <p className="text-xs sm:text-sm text-[#4e5159] leading-relaxed max-w-3xl mx-auto font-normal">
            An objective executive audit designed for founders, CEOs, and senior leadership teams scaling past founder-led bottlenecks.
          </p>

          <p className="text-xs text-[#6b6e76] italic leading-relaxed max-w-2xl mx-auto border-t border-b border-[#dfd7c8] py-2.5 bg-[#faf8f4]/60">
            Unlike personality quizzes or qualitative slide decks, the Dossier evaluates <span className="text-[#9d7b38] not-italic font-bold">decision rights</span>, <span className="text-[#9d7b38] not-italic font-bold">delegation friction</span>, and <span className="text-[#9d7b38] not-italic font-bold">operational continuity</span>.
          </p>
        </div>

        {/* Navigation Tabs (Part I / Part II / Full Matrix) */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-6">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-bold rounded-xs transition-all border cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#17181c] text-[#f8f6f0] border-[#17181c] shadow-sm'
                : 'bg-[#f0eade] text-[#4e5159] border-[#dfd7c8] hover:border-[#9d7b38] hover:text-[#17181c]'
            }`}
          >
            Complete Architecture
          </button>
          <button
            onClick={() => setActiveTab('part1')}
            className={`px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-bold rounded-xs transition-all border cursor-pointer ${
              activeTab === 'part1'
                ? 'bg-[#17181c] text-[#f8f6f0] border-[#17181c] shadow-sm'
                : 'bg-[#f0eade] text-[#4e5159] border-[#dfd7c8] hover:border-[#9d7b38] hover:text-[#17181c]'
            }`}
          >
            Part I: What The Dossier Reveals
          </button>
          <button
            onClick={() => setActiveTab('part2')}
            className={`px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-bold rounded-xs transition-all border cursor-pointer ${
              activeTab === 'part2'
                ? 'bg-[#17181c] text-[#f8f6f0] border-[#17181c] shadow-sm'
                : 'bg-[#f0eade] text-[#4e5159] border-[#dfd7c8] hover:border-[#9d7b38] hover:text-[#17181c]'
            }`}
          >
            Part II: Undeniable & Ungameable Features
          </button>
        </div>

        {/* ========================================================================= */}
        {/* PART I: WHAT THE DOSSIER REVEALS */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'part1') && (
          <div className="space-y-5 mb-8">
            
            <div className="flex items-center gap-3 border-b-2 border-[#d4af37] pb-2.5">
              <span className="px-2.5 py-1 bg-[#17181c] text-[#d4af37] font-mono font-bold text-xs uppercase tracking-wider rounded-xs">
                Part I
              </span>
              <h3 className="text-lg sm:text-xl font-bold font-serif text-[#17181c] tracking-tight">
                What the Dossier Reveals
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              
              {/* 1. The Real Cost of Founder Dependency */}
              <div className="p-4 sm:p-5 rounded-lg bg-white border-2 border-[#d8cebe] shadow-xs space-y-3 hover:border-[#9d7b38] transition-all">
                <div className="flex items-center gap-2.5 text-[#9d7b38]">
                  <Activity className="w-5 h-5 text-[#9d7b38]" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold">Vector 01</span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold font-serif text-[#17181c]">
                  1. The Real Cost of Founder Dependency
                </h4>
                <div className="space-y-3.5 text-xs sm:text-sm text-[#4e5159] leading-relaxed">
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-1">
                    <span className="font-bold text-[#17181c] font-mono text-xs block">Principal Dependency Ratio</span>
                    <p className="text-[#555861]">
                      The exact percentage of critical enterprise operations that ground to a halt unless the founder applies heroic intervention.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-1">
                    <span className="font-bold text-[#17181c] font-mono text-xs block">Systemic Survival Index</span>
                    <p className="text-[#555861]">
                      The mathematical probability that the enterprise survives 30, 90, or 365 days of high-velocity growth if the founder suddenly steps away.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-1">
                    <span className="font-bold text-[#17181c] font-mono text-xs block">Executive Bandwidth Cost</span>
                    <p className="text-[#555861]">
                      The hours and strategic momentum lost while the founder handles routine operational firefighting instead of growth priorities.
                    </p>
                  </div>
                </div>
              </div>

              {/* 2. Alignment Drift & Escalation Density */}
              <div className="p-6 rounded-lg bg-white border-2 border-[#d8cebe] shadow-xs space-y-4 hover:border-[#9d7b38] transition-all">
                <div className="flex items-center gap-2.5 text-[#9d7b38]">
                  <Binary className="w-5 h-5 text-[#9d7b38]" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold">Vector 02</span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold font-serif text-[#17181c]">
                  2. Alignment Drift &amp; Approval Bottlenecks
                </h4>
                <div className="space-y-3.5 text-xs sm:text-sm text-[#4e5159] leading-relaxed">
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-1">
                    <span className="font-bold text-[#17181c] font-mono text-xs block">Intent-to-Execution Gap</span>
                    <p className="text-[#555861]">
                      How much strategic clarity gets diluted between the founder’s expectation and front-line execution.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-1">
                    <span className="font-bold text-[#17181c] font-mono text-xs block">Escalation Frequency &amp; Rework Load</span>
                    <p className="text-[#555861]">
                      The hidden coordination cost paid by the organization—measuring approval queues, decision latency, and stalled handoffs.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. Systemic Traps & Anomaly Loops */}
              <div className="p-6 rounded-lg bg-white border-2 border-[#d8cebe] shadow-xs space-y-4 hover:border-[#9d7b38] transition-all lg:col-span-2">
                <div className="flex items-center gap-2.5 text-[#9d7b38]">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold text-amber-700">Vector 03</span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold font-serif text-[#17181c]">
                  3. Systemic Traps & Anomaly Loops
                </h4>
                <p className="text-xs sm:text-sm text-[#6b6e76] italic">
                  Surfaces subtle organizational friction patterns before they compound into bottlenecks:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="p-3.5 bg-[#fffdfa] rounded-md border border-[#ebdcc0] space-y-1">
                    <span className="font-bold text-[#966b1e] font-mono text-xs block">The Authority Loop</span>
                    <p className="text-[#555861] text-xs">
                      High founder clarity compensating for outgrown, drag-heavy operational systems.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#fffdfa] rounded-md border border-[#ebdcc0] space-y-1">
                    <span className="font-bold text-[#966b1e] font-mono text-xs block">The Consensus Trap</span>
                    <p className="text-[#555861] text-xs">
                      Over-indexing on harmony while execution velocity decays toward zero.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#fffdfa] rounded-md border border-[#ebdcc0] space-y-1">
                    <span className="font-bold text-[#966b1e] font-mono text-xs block">The Fragile Alpha</span>
                    <p className="text-[#555861] text-xs">
                      High commercial expansion decoupled from ethical and governance bedrock.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#fffdfa] rounded-md border border-[#ebdcc0] space-y-1">
                    <span className="font-bold text-[#966b1e] font-mono text-xs block">The Ghost Command</span>
                    <p className="text-[#555861] text-xs">
                      The leader's physical presence substituting for documented institutional law.
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. The 5-Domain Architecture Benchmark */}
              <div className="p-6 rounded-lg bg-white border-2 border-[#d8cebe] shadow-xs space-y-5 hover:border-[#9d7b38] transition-all lg:col-span-2">
                <div className="flex items-center gap-2.5 text-[#9d7b38]">
                  <Layers className="w-5 h-5 text-[#9d7b38]" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold">Vector 04</span>
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold font-serif text-[#17181c]">
                    4. The 5-Domain Architecture Benchmark
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6b6e76] mt-1">
                    Evaluates the organization across all 5 Canonical Leadership Domains:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8]">
                    <span className="text-[11px] font-mono text-[#9d7b38] uppercase block font-bold">Domain 01</span>
                    <div className="font-bold text-[#17181c] text-xs mt-0.5">Executive Focus</div>
                    <div className="text-[11px] text-[#555861] mt-1">Quiet Burnout &amp; Attention Protection</div>
                  </div>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8]">
                    <span className="text-[11px] font-mono text-[#9d7b38] uppercase block font-bold">Domain 02</span>
                    <div className="font-bold text-[#17181c] text-xs mt-0.5">Delegation Fidelity</div>
                    <div className="text-[11px] text-[#555861] mt-1">AI Judgment &amp; Written Authority</div>
                  </div>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8]">
                    <span className="text-[11px] font-mono text-[#9d7b38] uppercase block font-bold">Domain 03</span>
                    <div className="font-bold text-[#17181c] text-xs mt-0.5">Decision Speed</div>
                    <div className="text-[11px] text-[#555861] mt-1">72-Hour Decision SLAs &amp; Sustainable Cadence</div>
                  </div>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8]">
                    <span className="text-[11px] font-mono text-[#9d7b38] uppercase block font-bold">Domain 04</span>
                    <div className="font-bold text-[#17181c] text-xs mt-0.5">Peer Accountability</div>
                    <div className="text-[11px] text-[#555861] mt-1">Influence Without Rank &amp; Fragile Trust</div>
                  </div>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8]">
                    <span className="text-[11px] font-mono text-[#9d7b38] uppercase block font-bold">Domain 05</span>
                    <div className="font-bold text-[#17181c] text-xs mt-0.5">Business Independence</div>
                    <div className="text-[11px] text-[#555861] mt-1">Stalled Pipelines &amp; Operational Continuity</div>
                  </div>
                </div>

                {/* Objective Maturity Tiers 1 through 4 */}
                <div className="pt-4 border-t border-[#dfd7c8] space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#9d7b38] font-bold">
                    Objective Maturity Tiers &amp; Founder Independence Benchmarks:
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {tiers.map((t, idx) => {
                      const tierNum = idx + 1;
                      const isSelected = activeSimTier === tierNum;
                      return (
                        <div
                          key={t.tier}
                          onClick={() => setActiveSimTier(tierNum)}
                          className={`p-3.5 rounded-md border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#17181c] text-white border-2 border-[#d4af37] shadow-md ring-1 ring-[#d4af37]'
                              : 'bg-white border-[#d8cebe] hover:border-[#9d7b38] text-[#17181c]'
                          }`}
                        >
                          <div className="text-xs font-bold flex items-center justify-between">
                            <span className={isSelected ? 'text-[#d4af37]' : 'text-[#17181c]'}>{t.tier}</span>
                            {isSelected && <span className="w-2 h-2 rounded-full bg-[#d4af37]" />}
                          </div>
                          <div className={`text-[11px] mt-1 leading-relaxed ${isSelected ? 'text-stone-300' : 'text-[#555861]'}`}>
                            {t.desc}
                          </div>
                          <div className={`mt-2 pt-2 border-t text-[11px] font-mono font-semibold ${
                            isSelected ? 'border-stone-800 text-[#d4af37]' : 'border-[#dfd7c8] text-[#9d7b38]'
                          }`}>
                            {t.multiple}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PART II: UNDENIABLE & UNGAMEABLE FEATURES */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'part2') && (
          <div className="space-y-5 mb-8">
            
            <div className="flex items-center gap-3 border-b-2 border-[#d4af37] pb-2.5">
              <span className="px-2.5 py-1 bg-[#17181c] text-[#d4af37] font-mono font-bold text-xs uppercase tracking-wider rounded-xs">
                Part II
              </span>
              <h3 className="text-lg sm:text-xl font-bold font-serif text-[#17181c] tracking-tight">
                Undeniable & Ungameable Features
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              
              {/* Feature 1: Anti-Gaming & "Rubbish" Stress-Test Defense */}
              <div className="p-4 sm:p-5 rounded-lg bg-white border-2 border-[#d8cebe] shadow-xs space-y-3 hover:border-[#9d7b38] transition-all">
                <div className="flex items-center gap-2.5 text-[#9d7b38]">
                  <ShieldCheck className="w-5 h-5 text-[#9d7b38]" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold">Feature 01</span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold font-serif text-[#17181c]">
                  1. Anti-Gaming & "Rubbish" Stress-Test Defense
                </h4>
                <p className="text-xs sm:text-sm text-[#4e5159] leading-relaxed italic">
                  High-status executives frequently attempt to game assessments using rehearsed corporate platitudes, consulting buzzwords, or performative modesty.
                </p>
                <div className="space-y-3 pt-1">
                  <span className="text-xs font-mono uppercase text-[#9d7b38] font-bold block">
                    The Dossier runs an active Anti-Gaming Audit:
                  </span>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-1">
                    <span className="font-bold text-[#17181c] text-xs block">Semantic Substance Ratio (0–100%)</span>
                    <p className="text-[#555861] text-xs">
                      Calculates an unvarnished Semantic Substance Ratio (0–100%) distinguishing concrete operational commitments from empty rhetoric.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-1">
                    <span className="font-bold text-[#17181c] text-xs block">Rhetorical Evasion Flagging</span>
                    <p className="text-[#555861] text-xs">
                      Flags rhetorical evasions ("synergizing cross-functional alignment", "moving the needle").
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-1">
                    <span className="font-bold text-[#17181c] text-xs block">Social Desirability Delta</span>
                    <p className="text-[#555861] text-xs">
                      Measures the Social Desirability Delta to identify where the leader is telling the system what they think a CEO "ought" to say.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 2: Dual-Channel Acoustic & Behavioral Cross-Examination */}
              <div className="p-6 rounded-lg bg-white border-2 border-[#d8cebe] shadow-xs space-y-4 hover:border-[#9d7b38] transition-all">
                <div className="flex items-center gap-2.5 text-[#9d7b38]">
                  <Mic className="w-5 h-5 text-[#9d7b38]" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold">Feature 02</span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold font-serif text-[#17181c]">
                  2. Dual-Channel Acoustic & Behavioral Cross-Examination
                </h4>
                <div className="space-y-3 pt-1">
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-1">
                    <span className="font-bold text-[#17181c] text-xs font-mono block">Observable Vocal Prosody</span>
                    <p className="text-[#555861] text-xs">
                      When the leader submits an audio declaration, the engine analyzes cadence, pitch variance, and glottal tension without subjective human bias.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-1">
                    <span className="font-bold text-[#17181c] text-xs font-mono block">Semantic-Acoustic Divergence</span>
                    <p className="text-[#555861] text-xs">
                      Cross-examines spoken claims against physical delivery and written choices. If a founder declares “my executive bench operates completely autonomously” while their written data indicates decision logjams, the Dossier pinpoints that exact cognitive dissonance.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-1">
                    <span className="font-bold text-[#17181c] text-xs font-mono block">Dwell Time &amp; Revision Telemetry</span>
                    <p className="text-[#555861] text-xs">
                      Tracks hesitation markers and revision patterns during structured responses to surface operational ambiguity for follow-up discussion.
                    </p>
                  </div>
                </div>
              </div>

              {/* Explicit Professional & Methodological Boundary Statement */}
              <div className="lg:col-span-2 p-4 sm:p-5 rounded-md bg-[#faf6ee] border-2 border-[#d4af37]/70 text-[#1c1d22] space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#8a6723] font-black">
                  Professional &amp; Methodological Boundary Statement
                </div>
                <p className="text-xs leading-relaxed text-[#2d3038]">
                  All diagnostic reports, voice-derived communication cues, and structured indices
                  (including Executive Attention Leakage, Decision Dependency, Managerial Autonomy,
                  Escalation Quality, and Executive Focus Recovery frameworks) support{' '}
                  <strong>organisational diagnostics only</strong>. They are{' '}
                  <strong className="italic">not clinical diagnoses</strong>, medical or psychological assessments,
                  established psychometric scales, or definitive measures of burnout, honesty,
                  trustworthiness, or personal state. Voice-derived patterns are triangulated against
                  calendar, approval-queue, and interview evidence. Any optional supplementary
                  handwriting analysis is <em className="italic">strictly hypothesis-generating only</em> and is never used as
                  standalone evidence or in hiring, promotion, or legal decisions.
                </p>
              </div>

              {/* Feature 3: Strict Score-Narrative Parity Engine (Protocol C & D) */}
              <div className="p-6 rounded-lg bg-white border-2 border-[#d8cebe] shadow-xs space-y-3 hover:border-[#9d7b38] transition-all">
                <div className="flex items-center gap-2.5 text-[#9d7b38]">
                  <Scale className="w-5 h-5 text-[#9d7b38]" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold">Feature 03</span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold font-serif text-[#17181c]">
                  3. Strict Score-Narrative Parity Engine (Protocol C & D)
                </h4>
                <p className="text-xs sm:text-sm text-[#4e5159] leading-relaxed italic">
                  Conventional AI reporting often outputs glowing praise that contradicts poor quantitative scores.
                </p>
                <div className="p-3.5 bg-[#faf8f4] rounded-md border border-[#dfd7c8] space-y-2 text-xs sm:text-sm text-[#4e5159]">
                  <p>
                    The Dossier enforces an <strong className="text-[#17181c]">immutable parity audit</strong>: narrative text must strictly match numerical domain metrics.
                  </p>
                  <p className="text-[#6b6e76] text-xs">
                    If contradictory praise or hallucinated alignment is detected, the engine triggers an automatic failover to a deterministic mathematical matrix.
                  </p>
                </div>
              </div>

              {/* Feature 4: The Inquisitor Counter-Hypothesis */}
              <div className="p-6 rounded-lg bg-white border-2 border-[#d8cebe] shadow-xs space-y-3 hover:border-[#9d7b38] transition-all">
                <div className="flex items-center gap-2.5 text-rose-700">
                  <AlertTriangle className="w-5 h-5 text-rose-600" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold text-rose-700">Feature 04</span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold font-serif text-[#17181c]">
                  4. The Inquisitor Counter-Hypothesis
                </h4>
                <div className="p-3.5 bg-[#fff8f8] rounded-md border border-rose-200 space-y-2 text-xs sm:text-sm text-[#4e5159]">
                  <p>
                    Dedicates an adversarial section to formulating the <strong className="text-rose-800">exact counter-thesis</strong> an activist investor, predator competitor, or dissident board faction would deploy against the founder’s current operating posture.
                  </p>
                  <p className="text-[#6b6e76] text-xs italic">
                    Exposes vulnerable blindspots before external adversaries exploit them.
                  </p>
                </div>
              </div>

              {/* Feature 5: Cryptographic System Verification Hash (Authoritative Obsidian & 24K Gold Anchor) */}
              <div className="p-6 sm:p-7 rounded-lg bg-[#0c0d14] text-[#f8f6f0] border-2 border-[#d4af37] shadow-xl space-y-4 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-[#d4af37]">
                    <Lock className="w-5 h-5 text-[#d4af37]" />
                    <span className="text-xs font-mono uppercase tracking-wider font-bold">Feature 05</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#d4af37] bg-[#1a1b22] px-2.5 py-1 rounded border border-[#d4af37]/50 font-bold">
                    SHA-256 Protocol
                  </span>
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold font-serif text-white">
                    5. Cryptographic System Verification Hash
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mt-1">
                    Every Dossier generates an immutable SHA-256 cryptographic verification seal (<code className="text-[#d4af37] font-mono text-xs">system_verification_hash</code>) linking the executive’s name, organization, timestamp, and metrics—guaranteeing board-level auditability that cannot be retroactively manipulated or forged.
                  </p>
                </div>

                {/* Live Cryptographic Seal Visualizer */}
                <div className="p-4 bg-black rounded-lg border border-stone-800 space-y-2 font-mono text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-stone-400 gap-1 text-[11px]">
                    <span className="flex items-center gap-1.5 text-[#d4af37]">
                      <Fingerprint className="w-4 h-4" />
                      <span>system_verification_hash (Immutable Board Seal)</span>
                    </span>
                    <button
                      onClick={handleRegenerateHash}
                      disabled={isVerifyingHash}
                      className="text-[10px] text-stone-300 hover:text-white underline cursor-pointer"
                    >
                      {isVerifyingHash ? 'Recalculating...' : 'Simulate SHA-256 Re-Hash'}
                    </button>
                  </div>
                  <div className="bg-[#121318] p-3 rounded border border-stone-800 text-[#d4af37] break-all select-all font-mono text-xs">
                    0x{simulatedHash}
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-stone-400 pt-1">
                    <span>Target: Board Audit Committee & Lead Independent Director</span>
                    <span className="text-emerald-400 font-semibold">Status: Cryptographically Sealed & Validated</span>
                  </div>
                </div>
              </div>

              {/* Feature 6: Codified Decoupling Blueprint & Mandate Print Engine */}
              <div className="p-6 rounded-lg bg-white border-2 border-[#d8cebe] shadow-xs space-y-4 hover:border-[#9d7b38] transition-all lg:col-span-2">
                <div className="flex items-center gap-2.5 text-[#9d7b38]">
                  <Printer className="w-5 h-5 text-[#9d7b38]" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold">Feature 06</span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold font-serif text-[#17181c]">
                  6. Codified Decoupling Blueprint & Mandate Print Engine
                </h4>
                <div className="p-4 bg-[#faf8f4] rounded-md border border-[#dfd7c8] text-xs sm:text-sm text-[#4e5159] space-y-2 leading-relaxed">
                  <p>
                    Concludes not with abstract advice, but with an actionable <strong className="text-[#17181c]">Decoupling Action Plan</strong> and print-ready <strong className="text-[#17181c]">Executive Charter</strong> formatted with verification hashes, risk disclosures, and structured milestones to transition an organization from founder dependency into self-running independence.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Action Callout Bar — Balanced Obsidian & Brushed 24K Gold Banner */}
        <div className="p-6 sm:p-8 rounded-lg bg-[#17181c] border-2 border-[#d4af37] shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="text-xs font-mono uppercase tracking-wider text-[#d4af37] font-bold flex items-center justify-center md:justify-start gap-2">
              <Compass className="w-4 h-4 text-[#d4af37]" />
              <span>Executive Advisory Intake</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold font-serif text-white">
              Ready to Benchmark Your Organization&apos;s Operating Readiness?
            </h4>
            <p className="text-xs sm:text-sm text-stone-300 max-w-2xl">
              Initiate the diagnostic or request a confidential briefing under mutual NDA with Suchita Sancheti.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            {onTakeTest && (
              <button
                onClick={onTakeTest}
                className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-[#d4af37] via-[#e8c868] to-[#b8860b] hover:opacity-95 text-black font-extrabold text-xs uppercase tracking-wider rounded-xs transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer font-mono"
              >
                <span>Take 60-Sec Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {onBookBriefing && (
              <button
                onClick={onBookBriefing}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#252733] hover:bg-[#323545] text-white font-bold text-xs uppercase tracking-wider rounded-xs border border-stone-600 transition-colors flex items-center justify-center gap-2 cursor-pointer font-mono"
              >
                <span>Request Confidential Briefing</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
