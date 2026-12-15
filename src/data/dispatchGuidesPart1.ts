import type { ThreeStepSolution } from './blogData';

export interface DispatchElaboration {
  paraParagraphs: string[];
  threeStepSolution: ThreeStepSolution;
}

export const DISPATCH_GUIDES_PART_1: Record<string, DispatchElaboration> = {
  // 01 — When Visibility Quietly Outgrows Its Welcome
  'blog-1': {
    paraParagraphs: [
      'A thoughtful founder noticed that nearly every small approval still rose to her desk. Even routine vendor choices worth a few hundred dollars waited patiently for her brief nod. Nothing about her leadership team lacked skill; they simply respected her unwritten standards and preferred checking before moving.',
      'Instead of asking people to guess more boldly, she spent one calm afternoon with her senior leads writing five plain guardrails on a single page. Together they listed exactly which everyday commitments belonged fully to functional owners and which rare strategic calls truly belonged upstairs. They shared those criteria openly with every department the very next Monday.',
      'Within three weeks, routine commercial and vendor approvals moved smoothly without waiting for an executive calendar slot. The founder quietly reclaimed six uninterrupted hours each week for long-horizon direction, and her senior leads reported feeling visibly steadier in their roles. As you look at your own week, which recurring approval could you gently release with one clear page of guardrails?',
    ],
    threeStepSolution: {
      step1: {
        title: 'Clarity: Map and Release Routine Boundaries',
        action:
          'Open your sent messages and calendar from the past ten working days. Highlight every routine sign-off worth a few hundred dollars that carried minimal long-term risk. Group those recurring items into one short table naming the single functional owner who now holds full authority. Share that one-page boundary sheet in your next leadership huddle so nobody has to guess where freedom begins.',
        workingScript:
          'Use this line: "Going forward, routine decisions under our agreed threshold belong fully to you. Only escalate when a choice crosses client terms, brand promise, or multi-quarter budget."',
        deliverable: 'A plain one-page Decision Scope Guide everyone trusts and references.',
      },
      step2: {
        title: 'Cadence: Put Your Quiet Judgment Criteria in Writing',
        action:
          'Write down the three silent questions you always ask before saying yes to a proposal. Keep each question under twelve words, such as customer fit, cash discipline, and team bandwidth. Walk your leads through two recent real choices using those exact three questions so they hear your reasoning firsthand. Place the three criteria at the top of every brief template going forward.',
        workingScript:
          'Use this checklist at the top of briefs: "1. Does this protect client trust? 2. Is the cost reversible? 3. Does one named lead own delivery?"',
        deliverable: 'Shared decision lenses that keep quality high without your constant presence.',
      },
      step3: {
        title: 'Continuity: Run One Calm Five-Day Step-Back',
        action:
          'Choose one steady working week next month and step away from routine operational review threads for five days. Ask leads to log every decision they made independently on one simple shared sheet. On Friday afternoon, spend twenty warm minutes celebrating every smooth call and refining just one edge case that felt unclear. Repeat that five-day rhythm once per quarter to deepen organizational confidence.',
        workingScript:
          'Ask on Friday: "Which choice felt easiest to own this week, and where would one clearer line help next time?"',
        deliverable: 'Living proof of calm autonomy and weekly strategic space returned to your calendar.',
      },
    },
  },

  // 02 — The Quiet Cost of Always Being Reachable
  'blog-2': {
    paraParagraphs: [
      'A generous founder answered messages past midnight because she never wanted a colleague waiting until morning. Her intent came from genuine care and dedication. Yet within a single quarter, her senior managers began mirroring her midnight replies, leaving the entire leadership bench quietly tired during morning strategy sessions.',
      'She decided to reset the rhythm kindly rather than abruptly. First, she protected two uninterrupted morning hours on her shared calendar and named two calm midday windows for routine replies. Next, she used scheduled send-later on every evening draft and agreed with her team on one clear phone rule reserved strictly for true emergencies.',
      'Within two weeks, late-evening chat noise faded naturally across every department without a single tense memo. Morning leadership conversations grew noticeably sharper, warmer, and more decisive. Looking at tomorrow morning, which two uninterrupted hours could you gently guard as your first quiet anchor?',
    ],
    threeStepSolution: {
      step1: {
        title: 'Buffer: Guard Two Predictable Morning Focus Hours',
        action:
          'Mark two consecutive morning hours on your shared calendar as Deep Strategy Work for the next four weeks. Silence non-urgent chat notifications during that window so your attention stays unbroken past the 23-minute recovery threshold. Tell your team warmly when you step out and the exact hour you return to messages. Consistent timing builds trust quickly because colleagues know exactly when to expect you.',
        workingScript:
          'Share this note: "I protect 9:00 to 11:00 daily for deep strategic work. I reply to all routine messages right at 11:15, and you can always phone me for genuine emergencies."',
        deliverable: 'Ten calm, unbroken hours of deep executive thinking reclaimed every single week.',
      },
      step2: {
        title: 'Batch: Separate Routine Questions From True Urgencies',
        action:
          'Establish two daily batching windows—for example, late morning and late afternoon—to clear routine messages in one calm sweep. Write a three-line Emergency Definition with your leads so everyone knows what actually warrants an immediate call. Route everything else into one shared async digest instead of scattered chat pings. Review the habit after ten days and refine any timing friction gently.',
        workingScript:
          'Set this standard: "True urgency means live client disruption or time-bound legal risk. Everything else moves smoothly through our two daily response windows."',
        deliverable: 'Fewer sudden interruptions and a visibly calmer operational tempo across teams.',
      },
      step3: {
        title: 'Breathe: Normalize Evening Send-Later Across Leadership',
        action:
          'Whenever inspiration arrives after dinner, write the thought down so your mind can rest, then schedule delivery for 8:30 the next morning. Invite your senior leaders to adopt the exact same send-later habit for their own teams. Add a light footer to your email signature affirming that nobody is expected to reply outside working hours. Rested minds bring far steadier judgment to the next day.',
        workingScript:
          'Add this line: "I sometimes draft notes when inspiration strikes—please read and reply strictly during your normal working hours."',
        deliverable: 'Rested senior leaders who bring sharper judgment and calmer energy every morning.',
      },
    },
  },

  // 03 — When Polite Agreement Quietly Slows the Room
  'blog-3': {
    paraParagraphs: [
      'A respectful, high-trust leadership team revisited the same pricing decision across four consecutive weekly meetings. Every person in the room offered thoughtful insight and listened warmly to colleagues. Yet because nobody held explicit single ownership, each meeting closed with polite nods and another request for one more round of analysis.',
      'Before the fifth session, the CEO changed only the structure of the room. She named one commercial steward to hold the final call, invited every peer to share brief written perspectives twenty-four hours in advance, and set a calm seventy-two-hour horizon to close the loop. Everyone contributed openly knowing their voice mattered without carrying a silent veto.',
      'The pricing choice shipped cleanly within three days, and the entire room felt an immediate release of unspoken tension. Collaboration actually grew warmer once ambiguity stepped aside. Looking at your upcoming agenda, which recurring discussion is ready for one named steward and a calm decision date?',
    ],
    threeStepSolution: {
      step1: {
        title: 'Voice: Gather Written Perspectives Before the Room Opens',
        action:
          'Twenty-four hours before any major decision meeting, circulate a concise one-page brief stating the question and two viable options. Ask each affected peer to add three lines of honest input or risk notes directly on the document before arriving. Start the live conversation by summarizing the key tensions already surfaced rather than reading slides aloud. Early written input honors every voice while shrinking meeting time in half.',
        workingScript:
          'Open the brief with: "Your perspective shapes this choice directly. Please add your top opportunity and top caution in three lines by 4:00 PM tomorrow."',
        deliverable: 'Genuine psychological safety and rich input without repetitive circular debate.',
      },
      step2: {
        title: 'Owner: Name One Single Steward Before Debate Begins',
        action:
          'Write the single Decision Owner name at the very top of every agenda item before anyone speaks. Clarify gently that peers serve as trusted advisors whose insights weigh heavily, while one steward holds accountability for the final call. Never let a major topic leave a room labeled "the team will align." Single ownership turns polite hesitation into clear, dignified motion.',
        workingScript:
          'State calmly at minute one: "Priya is our sole decision steward on this item. Let us give her our sharpest counsel so she can make a clean call."',
        deliverable: 'Clear accountability that ends silent ambiguity and strengthens peer trust.',
      },
      step3: {
        title: 'Horizon: Lock a Calm 72-Hour Decision Window',
        action:
          'Attach an explicit decision date to every open topic—aiming for seventy-two hours on standard operational calls. Define what minimum evidence is sufficient so teams stop chasing theoretical perfection. Record the final choice, the owner, and one review date in a simple running decision log visible to all leads. Once decided, align warmly behind execution and let real results guide future adjustments.',
        workingScript:
          'Close the room with: "We have the core facts we need. The final call publishes by Thursday at 5:00 PM, and we will review early signals in fourteen days."',
        deliverable: 'Steady organizational velocity backed by Bain-proven decision clarity.',
      },
    },
  },

  // 04 — Why New Tools Quietly Wait for Human Clarity
  'blog-4': {
    paraParagraphs: [
      'A forward-looking team adopted modern AI writing and analysis tools with genuine enthusiasm. Drafts that once took an afternoon now appeared in minutes. Yet a month later, senior leaders noticed a curious paradox: finished client updates still sat waiting in the same crowded approval queue, and executives spent extra time quietly double-checking every paragraph.',
      'Instead of purchasing another layer of software, the leadership team paused to simplify one human workflow on paper. They mapped every review hop, trimmed four approval stops down to one functional lead, and wrote three plain AI judgment checks covering facts, client privacy, and voice. Only after those rules were clear did they invite teams to run routine updates autonomously.',
      'Turnaround time fell cleanly within thirty days, and executive rework dropped sharply without sacrificing craft. People felt genuinely supported by the tools rather than uncertain about what was safe to ship. Which single everyday workflow in your company would benefit from simpler human rules before adding another tool?',
    ],
    threeStepSolution: {
      step1: {
        title: 'Map: Simplify One Repetitive Workflow on Paper First',
        action:
          'Choose one high-frequency workflow—such as weekly client briefs, proposals, or onboarding packs—and draw every step from start to approval on one sheet. Circle every handoff where work sits waiting more than twenty-four hours without adding true judgment. Remove at least two redundant review hops before introducing any AI automation. Clean human flow turns fast software drafts into genuine hours saved.',
        workingScript:
          'Ask your team: "Before we automate this step, which approval hop can we simplify or retire so one owner carries it cleanly?"',
        deliverable: 'A streamlined workflow blueprint ready for high-trust AI acceleration.',
      },
      step2: {
        title: 'Guard: Install Three Plain AI Judgment Checks',
        action:
          'Co-write a one-page AI Judgment Guardrail card with three non-negotiable human checks before anything ships externally. Check one verifies every number and source against primary records; check two confirms zero confidential client data entered open tools; check three ensures the voice matches your standards. Assign one human owner to sign off on judgment—never the software. Clear edges remove hesitation immediately.',
        workingScript:
          'Place this check on drafts: "Verified facts? Protected client privacy? Human owner accountable for tone and accuracy?"',
        deliverable: 'Written AI judgment standards that eliminate silent executive rework.',
      },
      step3: {
        title: 'Empower: Run Calm 14-Day Frontline Pilots',
        action:
          'Give two small teams explicit permission to test low-risk AI workflows within a few hundred dollars of tool spend for fourteen days. Hold a brief twenty-minute showcase at the end of the sprint to share what actually saved hours and what felt noisy. Keep only the habits that demonstrably lighten real workloads and retire the rest warmly. Practical relief builds organic adoption far faster than mandates.',
        workingScript:
          'Invite teams with: "Test one routine task for two weeks inside our guardrails, and bring back one honest lesson on what truly freed your time."',
        deliverable: 'Organic, responsible tool adoption rooted in measurable daily relief.',
      },
    },
  },

  // 05 — The Quiet Gift of Continuity Planning
  'blog-5': {
    paraParagraphs: [
      'A deeply respected founder had built a thriving organization over five intense years without ever taking an uninterrupted break. Her senior leaders were accomplished and loyal, yet whenever she traveled, important commercial and partner calls quietly queued up for her return. Nothing was amiss with their capability; they had simply never been invited to practice holding the room together.',
      'Over two calm quarters, she turned continuity into a warm leadership growth rhythm rather than a distant emergency document. She invited senior colleagues to co-attend key partner conversations, captured annual operating rhythms on a clean shared page, and let department heads chair monthly reviews while she listened quietly. They rehearsed two brief three-day handovers with zero pressure.',
      'When she finally stepped away for a full two-week break, client commitments and internal sprints moved smoothly without a single frantic call. She returned deeply refreshed, and her leadership bench stood visibly taller with earned pride. Which single leadership meeting or partner call could a trusted colleague co-lead with you next month?',
    ],
    threeStepSolution: {
      step1: {
        title: 'Shadow: Make Key External Relationships Multi-Threaded',
        action:
          'List your top five client, investor, or supplier relationships that currently depend mostly on your personal voice. Invite one senior colleague into the next two routine check-ins for each relationship and introduce them warmly as co-steward. Let your colleague open the agenda and lead follow-up notes while you support beside them. Shared presence builds natural partner trust long before you ever travel.',
        workingScript:
          'Introduce colleagues warmly: "Arjun leads our operating execution closely—I want both of us connected so you always have seamless continuity."',
        deliverable: 'Trusted multi-threaded partner relationships that stay steady year-round.',
      },
      step2: {
        title: 'Share: Capture Vital Context on One Living Page',
        action:
          'Skip dusty hundred-page continuity binders that nobody updates. Instead, open one clean shared page capturing your top annual milestones, key vendor contacts, banking sign-off paths, and emergency escalation rules. Spend thirty quiet minutes once per quarter refreshing any changes with your leadership lead. Simple, accessible context removes anxiety without creating bureaucracy.',
        workingScript:
          'Title the shared doc: "Core Continuity Map — Key Rhythms, Owners, and Calm Escalation Paths (Updated Quarterly)."',
        deliverable: 'A clear, scannable one-page continuity guide accessible in seconds.',
      },
      step3: {
        title: 'Step: Rehearse Calm Short-Horizon Handovers',
        action:
          'Invite one senior colleague to chair your monthly leadership review while you sit strictly as an observer taking quiet notes. Follow that by scheduling a planned three-day offline handover during a normal, low-drama week. Afterward, hold a warm fifteen-minute debrief celebrating what flowed smoothly and adjusting one single spot that felt ambiguous. Rehearsal turns titles into genuine readiness.',
        workingScript:
          'Offer this invitation: "I would love for you to chair next month’s review end-to-end while I listen—let us spend ten minutes afterward reflecting together."',
        deliverable: 'A confident, tested leadership bench proven in real operating weather.',
      },
    },
  },

  // 06 — Why Letting Go Works Best With Clear Edges
  'blog-6': {
    paraParagraphs: [
      'A conscientious founder regularly found herself rewriting client proposals at ten o’clock at night. She genuinely wanted to empower her capable leads, yet whenever a finished draft landed in her inbox, subtle elements missed her unspoken standard. Both she and her team ended each week quietly discouraged despite working with total dedication.',
      'Before the next major brief, she spent ten calm minutes writing three concrete markers of what excellence looked like before work began. She clarified the safe freedom within scope—including routine choices worth a few hundred dollars—and added one brief check-in at the twenty-percent outline mark. That single early alignment replaced all late-night editing.',
      'The very next three proposals arrived cleanly on standard on the first full pass. Her leads felt proud owning their craft, and her evenings opened up for genuine rest. On your next important handoff, what three clear quality markers could you share before the work begins?',
    ],
    threeStepSolution: {
      step1: {
        title: 'Outcome: Write a Three-Line Definition of Done',
        action:
          'Before delegating any meaningful deliverable, spend five quiet minutes writing three plain sentences describing the finished result. Name the audience, the core outcome it must accomplish, and two concrete markers of quality. Avoid prescribing every tactical step so the owner keeps room for their own craft and creativity. Ask them to reflect the goal back in their own words before starting.',
        workingScript:
          'Use this prompt: "Success looks like three things: [1], [2], and [3]. How you design the path there is completely yours."',
        deliverable: 'Shared visual clarity on excellence before a single hour is spent.',
      },
      step2: {
        title: 'Boundary: State Safe Freedom and Guardrails Explicitly',
        action:
          'Tell the owner clearly what choices they can make independently without checking back—such as vendor tweaks or outlays of a few hundred dollars. State equally clearly the two or three red-line boundaries that require a quick conversation first, such as pricing floors or legal promises. Written freedom removes the subtle hesitation that causes people to ping you for permission. People move fastest when edges stay visible.',
        workingScript:
          'Clarify upfront: "You have full freedom on layout, timeline, and routine spend within budget; only pause to align if client pricing or scope shifts."',
        deliverable: 'Confident, self-directed execution free from constant permission checks.',
      },
      step3: {
        title: 'Check-In: Schedule One Brief 20% Outline Alignment',
        action:
          'Instead of waiting until the ninety-percent finish line to review, book a calm ten-minute alignment check right at the twenty-percent outline stage. Review structure, tone, and core assumptions while edits take two minutes instead of two hours. Once the outline feels right, step back completely and let the owner carry it proudly to completion. Early alignment protects both quality and trust.',
        workingScript:
          'Book this early: "Send me a rough bullet outline at the 20% mark for a quick ten-minute check—after that, it is completely yours to finish and ship."',
        deliverable: 'Consistently high standards with zero late-stage rework or midnight polishing.',
      },
    },
  },

  // 07 — When Rescuing Quietly Replaces Readiness
  'blog-7': {
    paraParagraphs: [
      'A deeply caring managing director stepped in personally whenever a client schedule wobbled. Her speed and grace always calmed the room, yet she noticed the exact same type of operational urgency returning to her desk month after month. Her protective instinct solved today’s discomfort while unintentionally pausing her team’s opportunity to build crisis muscle.',
      'The next time a delivery ripple surfaced, she took one quiet breath before taking over the keyboard. She invited the account lead to share two viable paths forward, offered calm backing on the strongest option, and stood beside them while they led the client call. Right after the smooth recovery, they added two short prevention lines to their shared team playbook.',
      'Within two months, repeat delivery escalations dropped noticeably across the practice. Her account leads grew visibly steadier under client pressure, and her own weeks shifted from reactive rescues back to strategic growth. When the next operational bump arrives this week, which single coaching question will you ask first?',
    ],
    threeStepSolution: {
      step1: {
        title: 'Pause: Hold a Two-Minute Space Before Stepping In',
        action:
          'Whenever an urgent escalation lands in your inbox or doorway, pause for one calm breath before offering an immediate directive. Ask yourself quietly whether the situation poses irreversible harm or simply requires guided judgment. If it is recoverable, resist the urge to solve it directly in five minutes. Holding calm space signals deep faith in your colleague’s capability.',
        workingScript:
          'Start with calm presence: "Thank you for bringing this early—let us take five quiet minutes to walk through your thinking together."',
        deliverable: 'A psychologically safe pause that replaces reactive firefighting with steady reflection.',
      },
      step2: {
        title: 'Ask: Invite Two Options and Back Their Lead',
        action:
          'Ask your colleague warmly to propose two practical options along with the one they recommend most. Listen completely without interrupting, then refine only the safety edges or client sensitivities they may not see yet. Let them remain the visible owner who communicates and executes the solution with the client or team. People grow ten times faster when they carry the ball with you cheering beside them.',
        workingScript:
          'Ask this exact question: "What two options do you see from your seat, and which one would you choose if I were traveling today?"',
        deliverable: 'Stronger executive judgment compounding across every department head.',
      },
      step3: {
        title: 'Anchor: Capture Two Prevention Lines After Every Recovery',
        action:
          'Within twenty-four hours of resolving any recurring operational bump, spend five minutes with the lead writing two plain lines into your shared notes. Line one notes the early signal that appeared; line two notes the clean preventive check to run next time. Review those brief notes once a month during team check-ins so lessons stick effortlessly. One calm post-note stops ten future emergencies.',
        workingScript:
          'Log two lines: "Early signal we noticed: [X]. Simple check we now run upfront: [Y]."',
        deliverable: 'A steadily shrinking escalation queue and lasting institutional resilience.',
      },
    },
  },

  // 08 — Why So Many Meetings Leave Us Wanting Clarity
  'blog-8': {
    paraParagraphs: [
      'A close-knit leadership team spent nearly half of every week inside recurring status calls. Everyone genuinely liked one another and valued staying connected, yet deep strategic initiatives kept spilling into late evenings. Nobody had planned a crowded calendar; each recurring invite had simply lingered long after its original season passed.',
      'Together, they decided to treat calendar space with the same care as capital. They converted three routine update calls into one crisp five-line written digest shared every Friday morning, trimmed live rooms strictly to active decision contributors, and reserved the final three minutes of every meeting to confirm single owners and dates.',
      'Within two weeks, team energy lifted visibly and afternoon blocks opened up for meaningful craft. Live sessions actually felt warmer and more creative because people arrived rested instead of call-fatigued. Which single recurring status meeting on your calendar could peacefully become a five-line written note this week?',
    ],
    threeStepSolution: {
      step1: {
        title: 'Read: Move Routine Status Updates Into a 5-Line Note',
        action:
          'Audit every recurring weekly meeting on your calendar and circle each one spent mostly sharing backward-looking updates. Convert one status call this week into a concise asynchronous note posted at a set time using five bullets: top win, top metric, key focus, one risk, and one support request. Give everyone ten quiet minutes to read and comment asynchronously. Reserve live rooms exclusively for genuine debate, creativity, and trade-offs.',
        workingScript:
          'Use this 5-line template: "1. Key Win | 2. Core Signal | 3. Next Focus | 4. Early Risk | 5. Where I Need Input."',
        deliverable: 'Immediate hours returned across the entire leadership team every single week.',
      },
      step2: {
        title: 'Trim: Keep Live Rooms Small, Short, and Purposeful',
        action:
          'Default standard working sessions to twenty-five or forty-five minutes instead of full hours so minds get natural breathing room. Invite only the four to six contributors whose judgment directly shapes the topic at hand. Assure everyone else warmly that they will receive a crisp three-line summary so nobody feels excluded. Smaller rooms spark far livelier candor and faster clarity.',
        workingScript:
          'Add to invites: "Optional listeners welcome to skip—we will post a crisp three-line decision summary right after we wrap."',
        deliverable: 'Lighter calendars and noticeably sharper, warmer live conversations.',
      },
      step3: {
        title: 'Decide: Close the Final Three Minutes With Named Owners',
        action:
          'Set a gentle timer three minutes before every meeting ends to stop new discussion cleanly. Read aloud each decision reached, the single named owner carrying it, and the exact review date. Post those three lines immediately in your shared channel so alignment never fades by afternoon. Clear closures prevent the follow-up meetings that quietly multiply across busy weeks.',
        workingScript:
          'Close every session with: "Before we leave: [Owner] owns [Next Step] by [Date]. Did we miss anything vital?"',
        deliverable: 'Focused rooms that end in calm motion rather than repeat syncs.',
      },
    },
  },

  // 09 — When Fatigue Signals Design, Not Stamina
  'blog-9': {
    paraParagraphs: [
      'A devoted founder felt unexpectedly drained every Thursday afternoon, even during weeks without a single major crisis. Assuming he needed stronger personal stamina, he tried waking earlier and tightening his schedule, yet the afternoon fog remained. His body was offering honest architectural feedback rather than signaling weakness.',
      'For five working days, he kept a simple notepad beside his keyboard and tallied every minor decision that crossed his attention. He was stunned to count over forty tiny reversible choices a day—most worth a few hundred dollars or less. Over one calm weekend, he grouped those repeated questions into plain written default rules for his leads and placed ten-minute buffers between major strategy conversations.',
      'Within three weeks, his Thursday clarity felt remarkably steady and unhurried. High-stakes strategic choices once squeezed into tired evenings moved back into his sharpest morning hours. Which repeated micro-decision crossing your desk this week could gently become a written default rule?',
    ],
    threeStepSolution: {
      step1: {
        title: 'Filter: Separate Reversible Calls From Permanent Choices',
        action:
          'Keep a quiet five-day tally of every decision that reaches your desk, marking each one as either Reversible (easy to adjust within days) or Permanent (long-term capital, legal, or core brand impact). Commit to keeping permanent choices firmly in your prime energy hours. Transfer reversible recurring calls directly to functional leads with clear boundary guardrails. Protecting your mental reservoir starts by retiring unnecessary switches.',
        workingScript:
          'Use this simple rule: "If a choice is easily reversible inside 14 days and stays within budget, decide locally and share a one-line note."',
        deliverable: 'A dramatic drop in daily context switches and restored executive stamina.',
      },
      step2: {
        title: 'Simplify: Write Plain Default Rules for Repeated Questions',
        action:
          'Pick the top five questions your team asks you every single week—such as minor client concessions, software tools under a few hundred dollars, or routine scheduling exceptions. Write a clear one-sentence "If X, then Y" default rule for each one on a shared team reference page. Walk your team through the five defaults kindly so they feel fully backed to act without pinging you. Add one new default whenever a question repeats three times.',
        workingScript:
          'Example default rule: "If a client requests a routine turnaround credit under our standard threshold, account leads may approve directly and log it weekly."',
        deliverable: 'A self-updating library of defaults that quietly eliminates dozens of micro-pings.',
      },
      step3: {
        title: 'Space: Install Ten-Minute Buffers Between Major Rooms',
        action:
          'Adjust your calendar settings so fifty-minute sessions replace back-to-back sixty-minute marathons. Protect those ten quiet minutes strictly for stepping away from screens, drinking water, and jotting one clear takeaway from the prior conversation. Never carry emotional residue from an intense operational discussion straight into a creative strategy room. Small breathing spaces preserve your finest judgment all week long.',
        workingScript:
          'Set your calendar rule: "Default 25- and 50-minute meetings to protect a ten-minute reset between major decisions."',
        deliverable: 'Steadier emotional presence and sharper judgment in every high-stakes conversation.',
      },
    },
  },
};
