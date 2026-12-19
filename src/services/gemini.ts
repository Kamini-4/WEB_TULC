import { DiagnosticLevers } from '../types';

// Client-side AI Gateway Proxy Helper
// Connects securely to server-side /api/ai/generate endpoint.
// NO API keys or credentials are ever exposed to the client bundle.
async function requestAiFromProxy(prompt: string, systemInstruction?: string): Promise<string | null> {
  try {
    const fullPrompt = systemInstruction ? `${systemInstruction}\n\n${prompt}` : prompt;
    const response = await fetch('/api/ai/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: fullPrompt })
    });
    if (response.ok) {
      const data = await response.json();
      if (data && data.text) {
        return data.text;
      }
    }
    return null;
  } catch {
    // Graceful offline & static hosting fallback
    return null;
  }
}

export async function generateExecutiveMemorandum(
  levers: DiagnosticLevers,
  frictionScore: number,
  recommendedModelTitle: string
): Promise<string> {
  const prompt = `You are the Senior Executive Advisory Partner at "The Unbounded Leadership Co."
Write a confidential, high-impact Executive Board Diagnostic Memorandum for a C-suite and Board.

Input Parameters from the 5-Domain Executive Operations Diagnostic:
- Decision Velocity Cadence: ${levers.decisionVelocity}
- Board-Executive Alignment: ${levers.boardAlignment}
- Succession & Key-Person Resilience: ${levers.successionResilience}
- Composite Institutional Friction Index: ${frictionScore}/100
- Prescribed Partnership Pathway: ${recommendedModelTitle}

Rules:
- Writing methodology: High-conviction executive advisory - uncompromising clarity, challenging consensus theater and operational latency, focusing on decision rights, responsibility, and clear ownership.
- Tone: Razor-sharp, institutional, confidential, boardroom-authoritative.
- Format with clear editorial markdown sections:
  1. CONFIDENTIAL EXECUTIVE AUDIT SUMMARY (2-3 sentences illuminating the primary operating friction vector)
  2. CAPITAL VELOCITY & GOVERNANCE EXPOSURE (Identify where enterprise capital is stalling)
  3. IMMEDIATE 14-DAY MANDATE INTERVENTIONS (3 concrete structural actions)
  4. ALIGNMENT BLUEPRINT UNDER ${recommendedModelTitle.toUpperCase()} (How this partnership eliminates the bottleneck and restores velocity)
- Do NOT use generic business platitudes ("teamwork", "open communication"). Focus strictly on decision rights, governance cadence, charter clarity, and executive accountability architecture.`;

  const fallbackMemorandum = `### CONFIDENTIAL EXECUTIVE AUDIT SUMMARY
The diagnostic indicates an acute mismatch between board mandate clarity and C-suite decision velocity (Friction Index: ${frictionScore}/100). The current operating architecture forces strategic capital allocations into redundant consensus cycles, creating an avoidable drag on execution.

### CAPITAL VELOCITY & GOVERNANCE EXPOSURE
1. **Consensus Diffusion**: Senior executives spend excessive hours per week in defensive consensus-building rather than exercising clear decision ownership.
2. **Board Audit Paralyzation**: The board operates in retroactive audit mode rather than forward governance cadence, incentivizing executive risk aversion.
3. **Succession Fragility**: Key strategic initiatives remain tied to single-person oversight rather than documented operating protocols.

### IMMEDIATE 14-DAY MANDATE INTERVENTIONS
- **Action 01 (Authority Decoupling)**: Enact a written Decision Rights Charter granting the CEO autonomous capital deployment authority up to board-ratified limits without committee pre-clearance.
- **Action 02 (14-Day Cadence Lock)**: Replace monthly retrospective slides with asynchronous 14-day decision memos that demand clear yes/no closure within 48–72 hours.
- **Action 03 (Board Information Horizon)**: Re-anchor the Board Agenda to three core strategic trade-offs rather than historical operational reporting.

### ALIGNMENT BLUEPRINT UNDER ${recommendedModelTitle.toUpperCase()}
Deploying under **${recommendedModelTitle}** will dismantle consensus bottlenecks, codify authority thresholds, and restore enterprise velocity within a structured 90-day build.`;

  try {
    const generated = await requestAiFromProxy(prompt);
    return generated || fallbackMemorandum;
  } catch {
    return fallbackMemorandum;
  }
}

