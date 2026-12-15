import React, { useState } from 'react';
import { DiagnosticLevers, DiagnosticResult, PartnershipModelId } from '../types';
import { generateExecutiveMemorandum } from '../services/gemini';
import { Loader2, Sparkles, Activity, ShieldCheck, ArrowRight, ArrowLeft, RefreshCw, FileText } from 'lucide-react';
import { SovereignDossierFeatures } from './SovereignDossierFeatures';

interface DiagnosticProps {
  onSelectPartnership: (modelId: PartnershipModelId) => void;
  onConsultationRequest: (diagnosticSummary?: string) => void;
}

export const PatentPendingDiagnostic: React.FC<DiagnosticProps> = ({
  onSelectPartnership,
  onConsultationRequest
}) => {
  const [levers, setLevers] = useState<DiagnosticLevers>({
    decisionVelocity: 'consensus-stalled',
    boardAlignment: 'factional-impasse',
    successionResilience: 'single-point-fragile',
  });

  const [activeTab, setActiveTab] = useState<'interactive' | 'memorandum' | 'dossier'>('interactive');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiMemorandum, setAiMemorandum] = useState<string | null>(null);

  // Compute diagnostic metrics
  const computeResult = (currentLevers: DiagnosticLevers): DiagnosticResult => {
    let score = 0;

    if (currentLevers.decisionVelocity === 'consensus-stalled') score += 35;
    else if (currentLevers.decisionVelocity === 'hybrid-friction') score += 20;
    else score += 5;

    if (currentLevers.boardAlignment === 'factional-impasse') score += 40;
    else if (currentLevers.boardAlignment === 'reactive-review') score += 22;
    else score += 5;

    if (currentLevers.successionResilience === 'single-point-fragile') score += 25;
    else if (currentLevers.successionResilience === 'ad-hoc-bench') score += 15;
    else score += 5;

    let frictionLevel: 'low' | 'moderate' | 'acute' | 'critical' = 'critical';
    let velocityDrag = 12;
    let primaryVulnerability = 'Minor governance latency';
    let recommendedModel: PartnershipModelId = 'embedding';

    if (score >= 70) {
      frictionLevel = 'critical';
      velocityDrag = 48.6;
      primaryVulnerability = 'Consensus Theater & Paralyzing Board-Executive Impasse';
      recommendedModel = 'retainer';
    } else if (score >= 40) {
      frictionLevel = 'acute';
      velocityDrag = 34.2;
      primaryVulnerability = 'Diffusion of Responsibility & Bureaucratic Meeting Loops';
      recommendedModel = 'embedding';
    } else {
      frictionLevel = 'moderate';
      velocityDrag = 18.5;
      primaryVulnerability = 'Latent Decision Drag & Unclear Authority Boundaries';
      recommendedModel = 'diagnostic';
    }

    return {
      frictionScore: score,
      frictionLevel,
      velocityDragPercent: velocityDrag,
      primaryVulnerability,
      recommendedModel,
      executivePrescription:
        recommendedModel === 'retainer'
          ? 'Track 03 (Retainer) · Sovereign Strategic Counsel: Direct in-camera counsel to Chair & CEO to neutralize board friction and restore sovereign authority.'
          : recommendedModel === 'embedding'
          ? 'Track 02 · Operating Architecture Embedding: In-situ 90-day overhaul replacing consensus meetings with autonomous 14-day execution loops.'
          : 'Track 01 · Forensic Audit Diagnostic: 14-day forensic teardown of governance lag and uncodified authority lines.',
      boardMemorandumPreview: `Institutional Friction Index: ${score}/100. Capital Velocity Drag: -${velocityDrag}%. Primary Friction Vector: ${primaryVulnerability}. Recommended Pathway: ${
        recommendedModel === 'retainer'
          ? 'Sovereign Strategic Counsel'
          : recommendedModel === 'embedding'
          ? 'Operating Architecture Embedding'
          : 'Mandate Forensic Diagnostic'
      }.`,
    };
  };

  const currentResult = computeResult(levers);

  const handleSelectOption = (
    category: keyof DiagnosticLevers,
    value: DiagnosticLevers[keyof DiagnosticLevers]
  ) => {
    setLevers((prev) => ({ ...prev, [category]: value }));
  };

  const handleGenerateMemorandum = async () => {
    setIsGeneratingAi(true);
    setActiveTab('memorandum');
    const modelTitle =
      currentResult.recommendedModel === 'retainer'
        ? 'Sovereign Strategic Counsel'
        : currentResult.recommendedModel === 'embedding'
        ? 'Operating Architecture Embedding'
        : 'Mandate Forensic Diagnostic';

    try {
      const memo = await generateExecutiveMemorandum(
        levers,
        currentResult.frictionScore,
        modelTitle
      );
      setAiMemorandum(memo);
    } catch {
      console.error('[Diagnostic] AI Memorandum generation exception.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const recommendedTitle =
    currentResult.recommendedModel === 'retainer'
      ? 'Sovereign Strategic Counsel'
      : currentResult.recommendedModel === 'embedding'
      ? 'Operating Architecture Embedding'
      : 'Mandate Forensic Diagnostic';

  return (
    <section id="diagnostic" className="py-4 sm:py-6 border-b border-[#e5decfe0] bg-[#f8f6f0] relative">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Section Header with Official Crest */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-3 sm:mb-4">
          <div className="max-w-3xl space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase text-[#9d7b38] font-bold">
              <span className="bg-black text-[#d4af37] px-2 py-0.5 rounded-xs font-mono">Phase 2 · Diagnostic</span>
              <span className="text-black font-bold">Patent Pending Ref: L.O.S.-P721</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-black leading-tight">
              Leadership Operating System (L.O.S.) Diagnostic™
            </h2>
            <p className="text-xs sm:text-sm text-zinc-900 font-normal leading-snug">
              Isolate where operational drag and latency accumulate across meetings and consensus loops.
            </p>
          </div>

          <div className="shrink-0 hidden sm:block">
            <div className="p-1 bg-[#0c1322] border-2 border-[#d4af37] rounded-md shadow-xs max-w-[120px]">
              <img 
                src="/assets/tulc-gold-navy-crest.jpg" 
                alt="The Sovereign Dossier™ Insignia" 
                className="w-full h-auto rounded-xs object-contain"
              />
            </div>
          </div>
        </div>

        {/* Diagnostic Cockpit Container */}
        <div className="bg-white border-2 border-[#d8cebe] rounded-lg p-3.5 sm:p-5 shadow-2xs">
          
          {/* Top Bar of Diagnostic */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2.5 mb-3 border-b border-[#e8e2d5] gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-[#6b6e76] uppercase font-bold">Assessment Engine:</span>
              <span className="text-[11px] font-bold text-[#17181c] bg-[#f8f6f0] border border-[#e5decfe0] px-2.5 py-0.5 rounded shadow-xs">
                3 Decisive Governance Levers
              </span>
              <span className="text-[11px] text-[#9d7b38] font-bold bg-[#faf6ee] border border-[#ebdcc0] px-2 py-0.5 rounded flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-gold-pulse" />
                <em>Immediate Architectural Vectoring</em>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => setActiveTab('interactive')}
                className={`px-3 py-1.5 text-xs font-bold rounded transition-colors min-h-[38px] flex items-center justify-center ${
                  activeTab === 'interactive'
                    ? 'bg-[#17181c] text-[#f8f6f0] shadow-xs'
                    : 'text-[#4e5159] hover:text-[#17181c] bg-[#f8f6f0] border border-[#e5decfe0]'
                }`}
              >
                1. Vector Switches
              </button>
              <button
                onClick={handleGenerateMemorandum}
                className={`px-3 py-1.5 text-xs font-bold rounded transition-colors flex items-center justify-center gap-1.5 min-h-[38px] ${
                  activeTab === 'memorandum'
                    ? 'bg-[#17181c] text-[#f8f6f0] shadow-xs'
                    : 'text-[#9d7b38] hover:text-[#7d5f24] bg-[#faf6ee] border border-[#ebdcc0]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>2. Board Memo</span>
              </button>
              <button
                onClick={() => setActiveTab('dossier')}
                className={`px-3 py-1.5 text-xs font-bold rounded transition-colors flex items-center justify-center gap-1.5 min-h-[38px] cursor-pointer ${
                  activeTab === 'dossier'
                    ? 'bg-[#17181c] text-[#d4af37] border-2 border-[#d4af37] shadow-xs'
                    : 'text-[#4e5159] hover:text-[#17181c] bg-[#f0eade] border border-[#dfd7c8]'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-[#9d7b38]" />
                <span>3. The Sovereign Dossier™</span>
              </button>
            </div>
          </div>

          {activeTab === 'interactive' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
              
              {/* Left 7 Columns: The 3 Governance Switches */}
              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                
                {/* Switch 1: Decision Speed */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase font-black text-black">
                      Governance Vector 01 · Decision Speed & Follow-Through
                    </label>
                    <span className="text-[11px] text-zinc-800 font-medium">Where do decisions get delayed?</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      {
                        id: 'consensus-stalled',
                        label: 'Consensus Paralysis',
                        sub: 'Decisions stall in endless review cycles',
                      },
                      {
                        id: 'hybrid-friction',
                        label: 'Second-Guessing',
                        sub: 'People hesitate after sign-off',
                      },
                      {
                        id: 'autonomous-cadence',
                        label: 'Clear Decision Rights',
                        sub: 'Fast 14-day yes/no loops',
                      },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectOption('decisionVelocity', opt.id as any)}
                        className={`p-3.5 rounded text-left border-2 transition-all min-h-[64px] cursor-pointer ${
                          levers.decisionVelocity === opt.id
                            ? 'bg-black border-black text-white shadow-xs'
                            : 'bg-[#faf8f4] border-[#d8cebe] hover:border-black text-black'
                        }`}
                      >
                        <div className="text-xs font-black">{opt.label}</div>
                        <div className={`text-[11px] mt-0.5 ${levers.decisionVelocity === opt.id ? 'text-zinc-200' : 'text-zinc-800'}`}>
                          {opt.sub}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Switch 2: Board Alignment */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase font-black text-black">
                      Governance Vector 02 · Board & Leadership Team Alignment
                    </label>
                    <span className="text-[11px] text-zinc-800 font-medium">Support vs. Interrogation</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      {
                        id: 'factional-impasse',
                        label: 'Boardroom Deadlock',
                        sub: 'Investors pull in opposite ways',
                      },
                      {
                        id: 'reactive-review',
                        label: 'Interrogation Meetings',
                        sub: 'Debating past mistakes',
                      },
                      {
                        id: 'sovereign-coherence',
                        label: 'Complete Strategic Unity',
                        sub: 'United on long-term priorities',
                      },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectOption('boardAlignment', opt.id as any)}
                        className={`p-3.5 rounded text-left border-2 transition-all min-h-[64px] cursor-pointer ${
                          levers.boardAlignment === opt.id
                            ? 'bg-black border-black text-white shadow-xs'
                            : 'bg-[#faf8f4] border-[#d8cebe] hover:border-black text-black'
                        }`}
                      >
                        <div className="text-xs font-black">{opt.label}</div>
                        <div className={`text-[11px] mt-0.5 ${levers.boardAlignment === opt.id ? 'text-zinc-200' : 'text-zinc-800'}`}>
                          {opt.sub}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Switch 3: Succession Resilience */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase font-black text-black">
                      Governance Vector 03 · Key-Person Independence & Bench Strength
                    </label>
                    <span className="text-[11px] text-zinc-800 font-medium">Could the business run without you?</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      {
                        id: 'single-point-fragile',
                        label: 'Founder Bottleneck',
                        sub: 'Everything freezes without CEO',
                      },
                      {
                        id: 'ad-hoc-bench',
                        label: 'Unclear Succession',
                        sub: 'Future leaders not prepared',
                      },
                      {
                        id: 'multi-tier-runway',
                        label: 'Autonomous Leadership',
                        sub: 'Units run smoothly without CEO',
                      },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectOption('successionResilience', opt.id as any)}
                        className={`p-3.5 rounded text-left border-2 transition-all min-h-[64px] cursor-pointer ${
                          levers.successionResilience === opt.id
                            ? 'bg-black border-black text-white shadow-xs'
                            : 'bg-[#faf8f4] border-[#d8cebe] hover:border-black text-black'
                        }`}
                      >
                        <div className="text-xs font-black">{opt.label}</div>
                        <div className={`text-[11px] mt-0.5 ${levers.successionResilience === opt.id ? 'text-zinc-200' : 'text-zinc-800'}`}>
                          {opt.sub}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Diagnostic Footer Notice */}
                <div className="p-3.5 rounded bg-[#faf8f4] border border-[#d8cebe] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#9d7b38] shrink-0" />
                    <span className="text-xs text-black font-medium">
                      <strong className="text-black font-bold">Confidential Vector Isolation:</strong> Calculations execute locally under client privilege.
                    </span>
                  </div>
                  <button
                    onClick={() => setLevers({
                      decisionVelocity: 'consensus-stalled',
                      boardAlignment: 'factional-impasse',
                      successionResilience: 'single-point-fragile'
                    })}
                    className="text-xs text-black hover:text-[#9d7b38] flex items-center gap-1 font-bold shrink-0 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              {/* Right 5 Columns: Instant Diagnosis Output */}
              <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-6 rounded-xl bg-white border-2 border-[#d8cebe] shadow-sm relative space-y-4">
                
                <div>
                  <div className="flex flex-wrap items-center justify-between pb-3 border-b border-[#ebdcc0] mb-4 gap-2">
                    <div className="flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-[#9d7b38]" />
                      <span className="text-xs uppercase text-black font-black">Live Assessment Result</span>
                    </div>
                    <span className="text-[10px] text-black font-bold bg-[#faf6ee] border border-[#ebdcc0] px-2 py-0.5 rounded font-mono">
                      Ref: L.O.S.-P721
                    </span>
                  </div>

                  {/* Big Number Metrics */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-4 rounded-lg bg-[#faf8f4] border border-[#d8cebe] space-y-1">
                      <div className="text-xs text-black font-bold">Friction Index</div>
                      <div className="text-3xl font-black text-black tabular-nums">
                        {currentResult.frictionScore}
                        <span className="text-xs text-zinc-600 font-normal"> /100</span>
                      </div>
                      <div className="text-xs text-rose-800 uppercase font-bold">
                        {currentResult.frictionLevel} Risk
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-[#faf8f4] border border-[#d8cebe] space-y-1">
                      <div className="text-xs text-black font-bold">Velocity Drag</div>
                      <div className="text-3xl font-black text-black tabular-nums">
                        -{currentResult.velocityDragPercent}%
                      </div>
                      <div className="text-xs text-black font-medium">
                        Capital cycle slowdown
                      </div>
                    </div>
                  </div>

                  {/* Primary Vulnerability Box */}
                  <div className="p-4 rounded-lg bg-black text-white border-2 border-[#d4af37] mb-3.5 space-y-1">
                    <div className="text-xs uppercase text-[#d4af37] font-bold">
                      Primary Institutional Friction Vector
                    </div>
                    <div className="text-sm sm:text-base font-black text-white leading-snug">
                      {currentResult.primaryVulnerability}
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed pt-1">
                      Organizations don't stall because they lack talent; they stall because no one has permission to make an uncomfortable call.
                    </p>
                  </div>

                  {/* Prescribed Partnership Pathway */}
                  <div className="p-4 rounded-lg bg-[#faf8f4] border border-[#d8cebe] space-y-1">
                    <div className="text-xs uppercase text-[#9d7b38] font-bold">
                      Prescribed Partnership Pathway
                    </div>
                    <div className="text-base font-black text-black">
                      {recommendedTitle}
                    </div>
                    <p className="text-xs text-black leading-relaxed font-medium">
                      {currentResult.executivePrescription}
                    </p>
                  </div>

                  {/* Executive Advisory Board Sparring Inclusion */}
                  <div className="p-3 rounded bg-[#17181c] text-[#f8f6f0] border border-[#d4af37]/60 mb-3 space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#d4af37] font-bold">
                      <Sparkles className="w-3 h-3 text-[#d4af37]" />
                      <span>Executive Board Sparring Included</span>
                    </div>
                    <p className="text-[11px] text-stone-300 leading-relaxed">
                      This diagnostic gives you a <strong>taste of The Executive Advisory Board</strong> (1 private sparring session with peer CEOs). Want the full strategic year-round version? It unlocks when you select an Implementation pathway.
                    </p>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="space-y-2 pt-3 border-t border-[#e8e2d5]">
                  <button
                    onClick={() => onSelectPartnership(currentResult.recommendedModel)}
                    className="w-full py-2.5 px-3 text-xs font-bold uppercase text-[#f8f6f0] bg-[#17181c] hover:bg-[#282a30] transition-colors rounded-sm flex items-center justify-center gap-2 shadow-xs min-h-[42px]"
                  >
                    <span>View {recommendedTitle}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#d4af37]" />
                  </button>
                  <button
                    onClick={handleGenerateMemorandum}
                    className="w-full py-2.5 px-3 text-xs font-bold text-[#9d7b38] hover:text-[#7d5f24] bg-[#faf6ee] hover:bg-[#f5ede0] border border-[#ebdcc0] transition-colors rounded-sm flex items-center justify-center gap-1.5 min-h-[42px] cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Generate Confidential Boardroom Memorandum</span>
                  </button>

                  <div className="pt-2 flex items-center justify-between text-xs font-mono">
                    <button
                      onClick={() => {
                        try {
                          window.history.pushState(null, '', '/assessment');
                          window.dispatchEvent(new PopStateEvent('popstate'));
                        } catch {}
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#6b6e76] hover:text-[#17181c] transition-colors py-1 cursor-pointer font-bold"
                    >
                      ← Return to Free Assessment
                    </button>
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
                      className="p-1.5 -mr-1 rounded-full text-[#6b6e76] hover:text-[#9d7b38] hover:bg-[#ede5d6] transition-colors cursor-pointer flex items-center justify-center min-w-[32px] min-h-[32px]"
                    >
                      <ArrowLeft className="w-4 h-4 text-[#9d7b38]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === 'memorandum' ? (
            /* AI Boardroom Memorandum View */
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#e8e2d5] gap-2.5">
                <div>
                  <div className="text-[11px] uppercase font-bold text-[#9d7b38]">
                    Synthesized Boardroom Intelligence · Privileged
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#17181c] mt-0.5">
                    Executive Board Diagnostic Memorandum
                  </h3>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => setActiveTab('interactive')}
                    className="px-3.5 py-1.5 text-xs font-bold text-[#4e5159] hover:text-[#17181c] border border-[#e5decfe0] rounded bg-white min-h-[38px] cursor-pointer"
                  >
                    ← Back to Switches
                  </button>
                  <button
                    onClick={() => {
                      try {
                        window.history.pushState(null, '', '/');
                        window.dispatchEvent(new PopStateEvent('popstate'));
                      } catch {}
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-3 py-1.5 text-xs font-mono text-[#6b6e76] hover:text-[#17181c] border border-[#e5decfe0] rounded bg-white min-h-[38px] cursor-pointer"
                  >
                    ← Back to Home
                  </button>
                  <button
                    onClick={() => onConsultationRequest(aiMemorandum || currentResult.boardMemorandumPreview)}
                    className="px-4 py-1.5 text-xs font-bold uppercase text-[#f8f6f0] bg-[#17181c] hover:bg-[#282a30] rounded-sm shadow-xs min-h-[38px] cursor-pointer"
                  >
                    Book In-Camera Briefing
                  </button>
                </div>
              </div>

              {isGeneratingAi ? (
                <div className="py-14 flex flex-col items-center justify-center space-y-3">
                  <div className="relative">
                    <Loader2 className="w-8 h-8 text-[#c5a059] animate-spin" />
                    <Sparkles className="w-3.5 h-3.5 text-[#d4af37] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#17181c]">
                    Synthesizing Board Mandate & Capital Friction Vectors...
                  </div>
                  <div className="text-xs text-[#6b6e76] italic">
                    Cross-referencing sovereign governance protocols and authority boundaries
                  </div>
                </div>
              ) : (
                <div className="bg-[#fcfaf7] border border-[#ebdcc0] rounded p-4 sm:p-6 space-y-3">
                  <div className="prose max-w-none text-[#2b2d32] text-xs sm:text-sm leading-relaxed whitespace-pre-line font-serif">
                    {aiMemorandum || currentResult.boardMemorandumPreview}
                  </div>
                  <div className="pt-4 border-t border-[#e8e2d5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs text-[#6b6e76] italic">
                      Strict Chatham House Privilege. Distributed only to Lead Director & Chief Executive.
                    </div>
                    <button
                      onClick={() => onConsultationRequest(aiMemorandum || currentResult.boardMemorandumPreview)}
                      className="px-5 py-2 text-xs font-bold uppercase text-[#f8f6f0] bg-[#17181c] hover:bg-[#282a30] rounded-sm text-center min-h-[38px]"
                    >
                      Commission Formal Audit
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Dossier Tab View */
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#e8e2d5]">
                <div className="text-xs uppercase font-bold text-[#9d7b38]">
                  Patent Pending Architecture · Reference L.O.S.-P721
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('interactive')}
                    className="px-3.5 py-1.5 text-xs font-bold text-[#4e5159] hover:text-[#17181c] border border-[#e5decfe0] rounded bg-white cursor-pointer"
                  >
                    ← Back to Vector Switches
                  </button>
                  <button
                    onClick={() => {
                      try {
                        window.history.pushState(null, '', '/');
                        window.dispatchEvent(new PopStateEvent('popstate'));
                      } catch {}
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-3 py-1.5 text-xs font-mono text-[#6b6e76] hover:text-[#17181c] border border-[#e5decfe0] rounded bg-white cursor-pointer"
                  >
                    ← Back to Home
                  </button>
                </div>
              </div>
              <SovereignDossierFeatures
                onTakeTest={() => setActiveTab('interactive')}
                onBookBriefing={() => onConsultationRequest(aiMemorandum || currentResult.boardMemorandumPreview)}
              />
            </div>
          )}
        </div>

        {/* Sovereign Dossier Callout Banner (when on interactive/memo tab) */}
        {activeTab !== 'dossier' && (
          <div className="mt-8 p-5 sm:p-6 rounded-lg bg-[#faf8f4] border border-[#d8cebe] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-[10px] font-mono uppercase text-[#9d7b38] font-bold tracking-wider">
                Patent-Pending Deep-Dive · Ref: L.O.S.-P721
              </span>
              <h4 className="text-sm sm:text-base font-bold font-serif text-[#17181c]">
                Looking for the Complete Sovereign Dossier™ Methodology?
              </h4>
              <p className="text-xs text-[#555861] max-w-xl">
                Explore the PhD-level anti-gaming defense, acoustic prosody cross-examination, and SHA-256 cryptographic verification seal.
              </p>
            </div>
            <button
              onClick={() => {
                setActiveTab('dossier');
                window.scrollTo({ top: 300, behavior: 'smooth' });
              }}
              className="px-5 py-2.5 bg-[#17181c] text-[#f8f6f0] hover:bg-[#9d7b38] hover:text-[#17181c] text-xs font-mono font-bold uppercase tracking-wider rounded-xs transition-colors shrink-0 cursor-pointer flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>View Dossier Architecture</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
