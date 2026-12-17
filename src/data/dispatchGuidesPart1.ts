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
          'When you glance back across your messages from the last ten days, you will likely spot dozens of minor sign-offs worth a few hundred dollars that carried very little risk—and it makes total sense why your team double-checked when nothing was written down. Gathering those repeating items into one brief table with a single named owner gives colleagues quiet peace of mind about where their freedom begins. Overnight, small approvals stop queuing at your door while your standards stay completely intact.',
        workingScript:
          'One calm phrasing you might borrow: "Going forward, routine decisions under our agreed threshold belong fully to you. Feel free to loop me in only if a choice touches client terms, brand promise, or multi-quarter budget."',
        deliverable: 'A plain one-page Decision Scope Guide that relieves your inbox while giving leads steady confidence.',
      },
      step2: {
        title: 'Cadence: Put Your Quiet Judgment Criteria in Writing',
        action:
          'Much of the weight on your shoulders comes from the fact that your best judgment lives instinctively in your head, leaving caring colleagues eager not to disappoint you. Putting the three quiet questions you naturally ask—perhaps around client trust, reversibility, and clear ownership—onto paper lets everyone share that same compass. Walking through two recent choices together turns invisible standards into a reassuring habit your whole team can breathe inside.',
        workingScript:
          'A gentle checklist for shared briefs: "1. Does this honor client trust? 2. Is the cost comfortably reversible? 3. Does one named lead hold delivery?"',
        deliverable: 'Shared decision lenses that resolve second-guessing and keep quality steady without your constant review.',
      },
      step3: {
        title: 'Continuity: Enjoy One Calm Five-Day Step-Back',
        action:
          'Rather than waiting for a major holiday to test how smoothly things flow, many leaders find quiet relief in choosing one ordinary week to step out of routine review threads for five days while teams track independent decisions on a shared page. Spending twenty warm minutes on Friday celebrating what ran cleanly—and smoothing just one edge case that felt blurry—proves that your company can hold steady without draining you.',
        workingScript:
          'A warm Friday check-in: "Which choice felt easiest to carry cleanly this week, and where would one clearer line help next time?"',
        deliverable: 'Living peace of mind that your team can thrive smoothly while strategic air returns to your week.',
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
        title: 'Buffer: Protect Two Morning Hours for Quiet Thought',
        action:
          'Caring deeply about unblocking people often leaves you giving away your freshest morning hours before your own best thinking begins. Reserving two steady morning hours on your shared calendar—and letting your team know warmly the exact hour you return to chat—relieves you of the 23-minute interruption tax while giving colleagues reassuring predictability. Nobody feels neglected when they know kindly when you will be right back.',
        workingScript:
          'A reassuring note for your team: "I keep 9:00 to 11:00 daily for deep strategic work so I can give bigger decisions my best mind. I clear routine messages at 11:15, and you can always reach my phone for true urgencies."',
        deliverable: 'Ten calm, unbroken hours returned every week for the strategic clarity only you can bring.',
      },
      step2: {
        title: 'Batch: Separate Everyday Questions From True Urgencies',
        action:
          'Constant chat pings carry a subtle exhaustion because every chime feels equally urgent even when ninety percent can comfortably wait an hour or two. Choosing two predictable midday check-in windows alongside a shared three-line definition of genuine emergencies lifts that continuous buzz off your shoulders immediately. Colleagues still receive timely backing while everyone gains quieter space to finish thoughtful work.',
        workingScript:
          'A simple shared understanding: "Genuine urgency means live customer disruption or time-bound legal risk. Everyday questions land smoothly in our two daily response windows."',
        deliverable: 'Fewer sudden interruptions and a visibly calmer operational tempo across every floor.',
      },
      step3: {
        title: 'Breathe: Let Evening Thoughts Wait Gently Until Morning',
        action:
          'When an idea strikes at dinner, letting it sit in your head keeps your mind working long after the day ends—and sending it right away unintentionally signals your team to stay alert too. Jotting the message down and scheduling morning delivery clears your own mind to genuinely rest while giving colleagues permission to switch off peacefully. Rested minds return warmer and noticeably steadier the next day.',
        workingScript:
          'A warm email footer: "I sometimes draft notes when inspiration strikes after hours—please feel completely free to read and reply during your normal workday."',
        deliverable: 'Authentic evening rest and fresher morning judgment across your entire leadership group.',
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
        title: 'Voice: Invite Honest Perspectives Before the Meeting Opens',
        action:
          'Much of the fatigue in long leadership meetings comes from wanting every respected peer to feel genuinely heard without watching the clock run out before a decision lands. Circulating a short one-page brief the day before lets each colleague add three thoughtful lines in writing calmly. The live room starts already honoring every perspective while resolving repetitive circular debate almost immediately.',
        workingScript:
          'A welcoming opening on the brief: "Your perspective matters directly to this call. Whenever you have five quiet minutes before tomorrow afternoon, feel free to drop your top opportunity and top caution below."',
        deliverable: 'Genuine psychological safety where every voice shapes the outcome without endless meeting loops.',
      },
      step2: {
        title: 'Owner: Give Every Choice One Clear, Supported Steward',
        action:
          'When an important decision belongs vaguely to "the group," well-meaning peers tread cautiously so nobody steps on another function’s toes—and the weight quietly floats back to your lap. Naming one steward openly at the start of the agenda gently relieves the whole table of blurred ownership. Everyone contributes sharper counsel knowing clearly who is supported to make the final call.',
        workingScript:
          'A calm framing at minute one: "Priya is holding the final call on this item so none of us carries blurry ownership afterward—let us offer her our sharpest perspectives to back her choice."',
        deliverable: 'Relieved peer tension and clean ownership that keeps decisions moving forward warmly.',
      },
      step3: {
        title: 'Horizon: Close Open Loops Within a Calm 72-Hour Window',
        action:
          'Unfinished decisions linger in the back of everyone’s mind far more heavily than clear imperfect ones, quietly draining weekly momentum. Setting an unhurried seventy-two-hour decision date—and agreeing what good-enough evidence looks like—frees the room from chasing elusive certainty. Logging the outcome once lets everyone turn their energy calmly toward serving customers instead of revisiting old debates.',
        workingScript:
          'A peaceful way to wrap the discussion: "We have the core facts we need to move safely. Priya will publish the call by Thursday evening, and we will revisit early real-world signals together in two weeks."',
        deliverable: 'Steady, unhurried velocity that resolves stalled conversations for good.',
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
        title: 'Map: Clear Redundant Hops From One Everyday Workflow',
        action:
          'It is completely understandable to feel puzzled when faster AI tools still leave your inbox heavy with review requests. Sketching just one everyday workflow—like client briefs or onboarding packs—often reveals that finished drafts still wait silently through three or four polite check-ins. Retiring even two unnecessary review hops immediately turns software speed into real breathing room for both you and your team.',
        workingScript:
          'A collaborative prompt with your leads: "Before we ask software to speed this up, which review stop feels safe for one functional owner to carry cleanly?"',
        deliverable: 'Lighter, simpler handoffs that stop finished drafts from piling up in executive queues.',
      },
      step2: {
        title: 'Guard: Share Three Reassuring AI Judgment Checks',
        action:
          'Colleagues rarely hesitate with AI because they lack enthusiasm; more often, they quietly worry about crossing unspoken privacy, accuracy, or brand standards. Putting three friendly checks on a single reference card—facts verified against primary records, client confidentiality protected, and one human voice accountable for tone—removes that hidden guesswork overnight. Teams feel comfortably protected and leaders step back from tedious line-editing.',
        workingScript:
          'A helpful note at the top of shared templates: "Three calm checks before sharing: primary facts verified, client privacy protected, and one human owner proud of the tone."',
        deliverable: 'Clear judgment standards that release quiet hesitation and end silent executive rework.',
      },
      step3: {
        title: 'Empower: Let Small Teams Pilot Gentle 14-Day Wins',
        action:
          'Grand software rollouts often leave tired teams feeling overwhelmed by yet another mandate. Inviting one or two small groups to explore a low-risk task over fourteen calm days—within a modest tool spend of a few hundred dollars—lets them discover genuine daily relief at their own pace. Keeping only the habits that truly lighten Tuesday workloads creates natural enthusiasm without extra pressure.',
        workingScript:
          'A low-pressure invitation: "Feel free to experiment with one repetitive task over the next two weeks inside our three checks, and tell us honestly whether it actually eased your week."',
        deliverable: 'Practical, low-stress tool adoption measured by real hours saved rather than hype.',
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
        title: 'Shadow: Help Key Partners Feel at Home With More Than One Voice',
        action:
          'After years of building key client and supplier trust personally, it is natural for every important partner thread to still flow through you—yet carrying every relationship alone quietly ties your calendar down. Bringing a senior colleague warmly into routine partner check-ins and letting them open the agenda builds genuine continuity over time. Clients feel even better supported while pressure eases peacefully off your shoulders.',
        workingScript:
          'A warm introduction during your next call: "Maya steers our delivery rhythm closely, and I want both of us close to your goals so you always enjoy effortless support."',
        deliverable: 'Resilient partner trust that holds steady without needing you in every single conversation.',
      },
      step2: {
        title: 'Share: Gather Vital Context Onto One Peaceful Shared Page',
        action:
          'Nobody has energy left for dusty hundred-page continuity manuals that go stale before they are finished, which is why most teams reasonably put planning off. Putting only the essentials—key annual milestones, banking contacts, and escalation thresholds—onto a single clean page takes thirty quiet minutes and brings immediate peace of mind. Knowing your team can find key answers in seconds lifts an invisible weight off your mind.',
        workingScript:
          'A simple shared page header: "Core Continuity Notes — Key Annual Rhythms, Primary Stewards, and When to Loop Me In."',
        deliverable: 'Effortless peace of mind stored on one plain page anyone can understand in seconds.',
      },
      step3: {
        title: 'Step: Rehearse Calm Short-Horizon Handovers Together',
        action:
          'Capability grows through gentle lived experience rather than titles alone, and your senior leads often welcome a safe chance to hold the room with you smiling beside them. Letting a colleague chair next month’s review—followed by a planned three-day low-drama handover—reveals quietly how ready they already are. Spending fifteen warm minutes celebrating wins afterward leaves everyone steadier and far less reliant on constant check-ins.',
        workingScript:
          'A supportive invitation: "Would you like to chair next month’s review from start to finish while I sit in quietly? Afterward we can share coffee and compare notes warmly."',
        deliverable: 'A genuinely assured leadership bench proven in real weather so stepping back feels safe.',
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
        title: 'Outcome: Share What "Finished Looks Great" Before Work Starts',
        action:
          'When you spend evenings polishing someone else’s draft, it usually happens simply because your hard-earned standard stayed invisible inside your head while they worked hard guessing. Taking five unhurried minutes upfront to jot three plain markers of a great finished outcome—without crowding them with micromanaged steps—gives your colleague real clarity and room for their own craft. Both of you immediately escape the quiet frustration of late revisions.',
        workingScript:
          'A clear, encouraging starting note: "A great result here accomplishes three simple things: [1], [2], and [3]. I trust you completely on how you bring it together."',
        deliverable: 'Aligned vision upfront that stops late-night rewriting before it even begins.',
      },
      step2: {
        title: 'Boundary: Name Safe Freedom Alongside Clear Red Lines',
        action:
          'Often teams ping you on small details not out of helplessness, but out of deep respect—they simply cannot tell where their safe freedom ends. Naming openly what belongs comfortably in their hands, including everyday adjustments worth a few hundred dollars, alongside two clear red lines worth pausing over lifts that subtle hesitation right away. Work moves smoothly while your boundaries stay completely protected.',
        workingScript:
          'A freeing conversation opener: "You have full room to settle timeline tweaks and routine expenses inside budget; just check in with me if client scope or brand promises shift."',
        deliverable: 'Confident, self-directed progress with far fewer hesitant check-in messages.',
      },
      step3: {
        title: 'Check-In: Share a Five-Minute Outline Check at the 20% Mark',
        action:
          'Waiting silently until the finish line creates avoidable stress on both sides: your lead pours hours into a direction that might feel slightly off, leaving you choosing between awkwardness or late-night edits. Adding one friendly ten-minute outline check early—while changes feel light and effortless—lets you affirm their direction and step back peacefully to let them shine.',
        workingScript:
          'A gentle early alignment: "Drop me a rough bullet sketch around the 20% mark for five minutes together—once direction feels right, the whole piece is yours to carry home."',
        deliverable: 'High-craft deliverables landing cleanly on standard with zero evening rescue work.',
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
        title: 'Pause: Give Yourself a Calm Moment Before Picking Up the Oar',
        action:
          'When someone brings an urgent snag to your door, stepping in within seconds comes straight from caring about clients and protecting your team from stress. Taking one gentle breath to notice whether the ripple is truly irreversible—or safe enough for guided coaching—relieves you of reflexively carrying every surprise alone. Holding calm space lets your presence steady the room without taking over the keyboard.',
        workingScript:
          'A warm, grounding opening: "Thank you for flagging this early—let us take five calm minutes right now to look through the situation side by side."',
        deliverable: 'A steady pause that eases reactive urgency and protects your capacity.',
      },
      step2: {
        title: 'Ask: Invite Their Own Two Paths and Back Their Lead',
        action:
          'Most capable leads already sense what needs to happen; they simply look upstairs when pressure rises because your experience feels so reassuring. Asking warmly what two options they see from their seat—then trimming only hidden blind spots while letting them lead the recovery—solves today’s client moment while growing real confidence for tomorrow. Gradually, similar urgencies stop circling back to your calendar.',
        workingScript:
          'An empowering question: "What two paths look cleanest from where you sit, and which one feels right if I were offline today? I am happy to back you on it."',
        deliverable: 'Steadily stronger judgment across your team so fewer crises need executive rescuing.',
      },
      step3: {
        title: 'Anchor: Add Two Short Prevention Lines After Every Smooth Recovery',
        action:
          'Once a tense moment settles, everyone understandably wants to close the laptop and move on—yet without jotting down the lesson, the exact same snag returns silently next quarter. Spending five quiet minutes afterward noting the early warning sign and one simple check ensures the pain never repeats. Over a single season, your team builds quiet resilience that protects your evenings for good.',
        workingScript:
          'Two calm lines in shared notes: "What early signal appeared: [X]. Simple check we can run upfront next time: [Y]."',
        deliverable: 'A visibly quieter escalation queue as recurring issues get solved permanently.',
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
        title: 'Read: Let Routine Status Updates Travel Quietly in Five Written Lines',
        action:
          'Finishing six calls exhausted with real work waiting at night is deeply draining—and it makes complete sense how full calendars sneak up on caring teams trying to stay aligned. Moving even one backward-looking update call into a five-line async digest immediately hands real afternoon hours back to everyone. Live voices stay fresh and unhurried for the conversations that genuinely benefit from thinking together.',
        workingScript:
          'A clean five-line update template: "1. Key Win | 2. Core Signal | 3. Next Focus | 4. Early Watch | 5. Where Input Would Help."',
        deliverable: 'Immediate afternoon breathing room returned peacefully across your leadership team.',
      },
      step2: {
        title: 'Trim: Keep Live Thinking Rooms Light, Shorter, and Warm',
        action:
          'Many people linger in large meetings simply out of courtesy or fear of missing important context later—quietly filling their week while slowing the conversation down. Gathering just the four or five colleagues whose input directly shapes the topic, and kindly promising everyone else a crisp summary, frees people guiltlessly while making the live dialogue noticeably warmer and clearer.',
        workingScript:
          'A thoughtful calendar line: "Feel completely free to skip this live if you are mainly listening in—we will post a clear three-line summary right after we finish."',
        deliverable: 'Lighter calendars across the organization and sharper, kinder live sessions.',
      },
      step3: {
        title: 'Decide: Reserve the Last Three Minutes to Confirm Calm Ownership',
        action:
          'Nothing drains morale faster than leaving an engaged meeting only to discover three days later that nobody felt clear on who held the next move. Taking a gentle three-minute pause before closing to name what was settled, who carries it, and when everyone checks back prevents follow-up syncs from multiplying. People walk away relieved, clear, and moving in step.',
        workingScript:
          'A reassuring way to wrap any call: "Just to keep everyone’s week light before we hop off: [Name] is carrying [Next Step] by [Date]—does anything still feel unclear?"',
        deliverable: 'Crisp closure that resolves the hidden follow-up meetings crowding your week.',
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
        title: 'Filter: Separate Light Reversible Choices From Big Strategic Ones',
        action:
          'When late-afternoon fog rolls in despite disciplined sleep and hard work, it is easy to blame your own stamina—when in truth dozens of tiny approvals have quietly drained the same mental battery needed for big strategy. Noticing which daily decisions are easily reversible within days lets you release them gently toward functional leads. Saving your prime energy for lasting bets brings noticeable emotional and mental relief.',
        workingScript:
          'A soothing boundary to share: "Whenever a choice can adjust comfortably within two weeks and fits routine bounds, you have my full confidence to decide locally."',
        deliverable: 'Dramatically fewer context switches and steadier afternoon mental clarity.',
      },
      step2: {
        title: 'Simplify: Turn Repeated Questions Into Kind Written Defaults',
        action:
          'Answering the exact same small questions—minor client credits, software seats under a few hundred dollars, routine exceptions—every week wears quietly on both you and colleagues who hate bothering you. Jotting five plain "If X, then Y" guidelines onto a shared reference page retires dozens of recurring pings at once. Teams gain immediate clarity while your focus stays wonderfully intact.',
        workingScript:
          'A plain default example: "If a client asks for a routine turnaround credit inside our standard band, account leads are warmly backed to approve it directly."',
        deliverable: 'Quiet elimination of repetitive micro-pings across your entire week.',
      },
      step3: {
        title: 'Space: Gift Yourself Ten Quiet Minutes Between Heavy Conversations',
        action:
          'Back-to-back calls leave zero room for your nervous system to clear one delicate topic before carrying intensity straight into the next room. Shifting standard blocks softly to twenty-five or fifty minutes opens natural breathing space to stand up, drink water, and jot one clear reflection. That small kindness preserves your sharpest, warmest presence through Thursday afternoon.',
        workingScript:
          'A gentle calendar norm: "We favor 25- and 50-minute blocks so everyone gets ten calm minutes to reset between major conversations."',
        deliverable: 'Steadier emotional energy and clearer strategic presence all week long.',
      },
    },
  },
};
