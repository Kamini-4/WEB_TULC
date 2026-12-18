export interface ConversationalLetter {
  salutation: string;
  openingScene: string;
  heartfeltValidation: string;
}

export interface BigQuestionAnswer {
  question: string;
  answer: string;
  actionableShift: string;
}

export interface BookExcerpt {
  chapter: string;
  bookTitle: string;
  passage: string;
  reflectionPrompt: string;
}

export interface AeoDirectAnswer {
  coreDefinition: string;
  executiveActionSnippet: string;
}

export interface DispatchFaqItem {
  question: string;
  answer: string;
}

export interface ArticleRichInsight {
  imageUrl?: string;
  conversationalLetter: ConversationalLetter;
  theBigQuestion: BigQuestionAnswer;
  bookExcerpt: BookExcerpt;
  aeoDirectAnswer: AeoDirectAnswer;
  faqItems: DispatchFaqItem[];
}

export const DISPATCH_IMAGES: Record<string, string> = {
  'blog-1': '/assets/dispatches/dispatch-01.webp',
  'blog-2': '/assets/dispatches/dispatch-02.webp',
  'blog-3': '/assets/dispatches/dispatch-03.webp',
  'blog-4': '/assets/dispatches/dispatch-04.webp',
  'blog-5': '/assets/dispatches/dispatch-05.webp',
  'blog-6': '/assets/dispatches/dispatch-06.webp',
  'blog-7': '/assets/dispatches/dispatch-07.webp',
  'blog-8': '/assets/dispatches/dispatch-08.webp',
  'blog-9': '/assets/dispatches/dispatch-09.webp',
  'blog-10': '/assets/dispatches/dispatch-10.webp',
  'blog-11': '/assets/dispatches/dispatch-11.webp',
  'blog-12': '/assets/dispatches/dispatch-12.webp',
  'blog-13': '/assets/dispatches/dispatch-13.webp',
  'blog-14': '/assets/dispatches/dispatch-14.webp',
  'blog-15': '/assets/dispatches/dispatch-15.webp',
  'blog-16': '/assets/dispatches/dispatch-16.webp',
  'blog-17': '/assets/dispatches/dispatch-17.webp',
  'blog-18': '/assets/dispatches/dispatch-18.webp',
};

export const BLOG_INSIGHTS: Record<string, ArticleRichInsight> = {
  // 01
  'blog-1': {
    conversationalLetter: {
      salutation: 'Why does early strength sometimes feel heavier later?',
      openingScene:
        'Picture a quiet evening after a full, productive day. You helped five teams and cleared dozens of queues. Everyone appreciated your care. Yet your strategic thinking waited for tomorrow.',
      heartfeltValidation:
        'Nothing is wrong with how deeply you care. Growth simply changes what an organization needs next. When unwritten judgment becomes shared clarity, everyone breathes easier.',
    },
    theBigQuestion: {
      question: 'Why do capable teams still check in before deciding?',
      answer:
        'Teams rarely pause from lack of skill. They pause out of respect when rules stay unwritten. Written boundaries turn polite hesitation into steady confidence.',
      actionableShift:
        'Write three decision principles on one page and share openly.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Shared Clarity',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Presence starts the fire. Shared clarity keeps the room warm while you step out.',
      reflectionPrompt:
        'Which unspoken rule could help someone move calmly today?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Founder presence builds early trust. Written decision rules sustain scale. HBR tracked 60,000 CEO hours; only 21% went to strategy.',
      executiveActionSnippet:
        'Clarity, Cadence, and Continuity ease inbox weight: name routine limits, share criteria, and enjoy one calmer week.',
    },
    faqItems: [
      {
        question: 'Why does high founder visibility slow growing teams?',
        answer:
          'When judgment stays unwritten, thoughtful colleagues pause to check first. Documenting clear boundaries frees teams while keeping standards intact.',
      },
      {
        question: 'How can leaders step back without losing quality?',
        answer:
          'Share three clear judgment lenses upfront. Release routine approvals of hundreds of dollars. Quality stays high when criteria stay visible.',
      },
    ],
  },

  // 02
  'blog-2': {
    conversationalLetter: {
      salutation: 'Why do instant replies quietly reshape a whole culture?',
      openingScene:
        'Answering a quick message at night feels genuinely helpful. You simply want to unblock a colleague before morning. Yet notice what happens across the team over time.',
      heartfeltValidation:
        'Your responsiveness comes from kindness and commitment. Protecting quiet thinking hours is also an act of care. Rested teams make wiser choices every morning.',
    },
    theBigQuestion: {
      question: 'How much does one quick message interrupt deep work?',
      answer:
        'UC Irvine researcher Gloria Mark tracked attention in real offices. Refocusing takes 23 minutes after one interruption. Batching messages protects clarity structurally.',
      actionableShift:
        'Protect two morning focus hours and schedule evening drafts.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Protected Attention',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Uninterrupted space is not absence. Protected time is where your highest-leverage decisions take shape.',
      reflectionPrompt:
        'What could clarify if two morning hours stayed ping-free?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Constant reachability fragments deep focus. UC Irvine found refocusing takes 23 minutes. Microsoft found 68% lack uninterrupted focus time.',
      executiveActionSnippet:
        'Buffer, Batch, and Schedule protect focus: reserve two morning hours, batch routine replies, and hold evening drafts until morning.',
    },
    faqItems: [
      {
        question: 'How can leaders reduce late-night messaging cleanly?',
        answer:
          'Schedule non-urgent evening drafts for morning. Keep one clear channel for verified emergencies. Teams mirror predictable rhythms.',
      },
      {
        question: 'Does batching communication slow down urgent issues?',
        answer:
          'No. Separating verified emergencies from routine updates speeds critical response. Deep work stays protected all day.',
      },
    ],
  },

  // 03
  'blog-3': {
    conversationalLetter: {
      salutation: 'Why can ten thoughtful voices leave a room undecided?',
      openingScene:
        'Everyone in the meeting is smart, respectful, and sincere. Ideas flow politely around the table for an hour. Everyone nods warmly, yet the topic rolls forward.',
      heartfeltValidation:
        'Valuing every voice marks mature leadership. Deep listening and clear ownership work beautifully together. Clarity feels kinder than endless loops.',
    },
    theBigQuestion: {
      question: 'How do we stay inclusive without consensus drift?',
      answer:
        'Invite honest input early so every voice feels heard. Then let one named steward decide calmly. Bain HBR links decision clarity 95% with results.',
      actionableShift:
        'Name one clear owner and decision date before debate begins.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Warm Ownership',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'People rarely need a veto to feel respected. They need honest voice and clear ownership.',
      reflectionPrompt:
        'Which open topic simply needs one steward and a date?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Blurred ownership slows polite teams. McKinsey found leaders spend 37% of time deciding. Bain HBR links decision clarity 95% with results.',
      executiveActionSnippet:
        'Voice, Owner, and Horizon clear meeting fatigue: welcome input early, name one supported steward, and agree on one calm horizon.',
    },
    faqItems: [
      {
        question: 'Does naming one decision owner hurt collaboration?',
        answer:
          'No. Gathering input openly before one steward decides builds trust. Frustrating circular meetings quietly disappear.',
      },
      {
        question: 'What research links decision clarity to company results?',
        answer:
          'Bain studied 760 companies in Harvard Business Review. Decision effectiveness correlated 95% with strong financial performance.',
      },
    ],
  },

  // 04
  'blog-4': {
    conversationalLetter: {
      salutation: 'Why do bright new tools wait on human clarity?',
      openingScene:
        'Modern AI tools can draft pages in seconds. Teams feel excited by the possibilities at first. Yet a month later, approval queues look strangely familiar.',
      heartfeltValidation:
        'Curiosity about new technology is healthy and wise. Software simply accelerates whatever workflow sits underneath. Simplifying one human step unlocks real relief.',
    },
    theBigQuestion: {
      question: 'Why does AI feel busy yet light on relief?',
      answer:
        'McKinsey’s 2024 survey found 65% of firms use AI. Yet under 25% redesigned their workflows. Clear review rights turn fast drafts into saved hours.',
      actionableShift:
        'Simplify one recurring workflow on paper before adding software.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Human-Led Tools',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Technology clears the desk. Human clarity still decides what deserves to sit there.',
      reflectionPrompt:
        'Which approval step could shrink before adding another tool?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'AI brings real relief only after workflows simplify. McKinsey found 65% use AI. Fewer than 25% redesigned core workflows.',
      executiveActionSnippet:
        'Map, Guard, and Empower turn AI excitement into relief: simplify one workflow, share three safe checks, and let small pilots grow naturally.',
    },
    faqItems: [
      {
        question: 'What should teams do before adopting AI software?',
        answer:
          'Map one repetitive workflow first. Remove extra review hops. Set three plain quality and privacy guardrails.',
      },
      {
        question: 'How do teams keep quality high with AI?',
        answer:
          'Keep humans firmly owning judgment, tone, and final checks. Let tools handle routine first drafts cleanly.',
      },
    ],
  },

  // 05
  'blog-5': {
    conversationalLetter: {
      salutation: 'Why does continuity feel easier before we need it?',
      openingScene:
        'When growth feels vibrant, succession planning seems distant. Strong senior colleagues handle daily work with care. Yet stepping away still feels slightly heavier than expected.',
      heartfeltValidation:
        'Building something personal naturally centers context around you. Continuity is not about stepping out. It is simply a warm gift of shared confidence.',
    },
    theBigQuestion: {
      question: 'Why do experienced teams pause when founders travel?',
      answer:
        'Stanford’s Larcker and Tayan found over half of boards lack tested plans. Readiness grows through structured rehearsal, not titles alone.',
      actionableShift:
        'Invite one senior colleague to chair a monthly review.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Quiet Readiness',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Continuity grows in calm weather through small invitations of trust.',
      reflectionPrompt:
        'Which key partner relationship could include a second trusted voice?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Leadership continuity grows through calm rehearsal, not org charts. Stanford research shows over 50% of boards lack tested continuity plans.',
      executiveActionSnippet:
        'Shadow, Share, and Step build peace of mind: share partner relationships, keep notes light, and rehearse short handovers calmly.',
    },
    faqItems: [
      {
        question: 'When should growing companies start continuity planning?',
        answer:
          'Start calmly during steady seasons. Let colleagues co-chair key reviews and join important partner calls.',
      },
      {
        question: 'Does continuity planning worry senior teams?',
        answer:
          'Not when framed warmly as growth and trust. Leaders appreciate clear chances to stretch safely.',
      },
    ],
  },

  // 06
  'blog-6': {
    conversationalLetter: {
      salutation: 'Why does letting go work best with clear edges?',
      openingScene:
        'You hand over an important project hoping to empower someone. Yet when the draft returns, it feels slightly off-key. Neither of you wanted late-night revisions.',
      heartfeltValidation:
        'Holding high standards reflects genuine pride in your craft. Unclear expectations—not effort—usually cause rework. Painting "done" upfront makes delegation joyful.',
    },
    theBigQuestion: {
      question: 'Why does delegated work sometimes miss unspoken taste?',
      answer:
        'Gallup found half of workers lack total clarity on expectations. HBR notes 41% of work can be delegated once standards show.',
      actionableShift:
        'Write three quality markers and add one 20% check-in.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Clear Edges',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Clear boundaries never limit capable people. They simply remove the fear of guessing.',
      reflectionPrompt:
        'Where could five minutes upfront save hours of late edits?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Effective delegation pairs clear outcomes with safe autonomy. Gallup shows half know expectations clearly. HBR notes 41% of work is delegatable.',
      executiveActionSnippet:
        'Outcome, Boundary, and Check-In lift late-night edits: sketch done in three lines, share safe freedom, and align warmly at 20%.',
    },
    faqItems: [
      {
        question: 'How do you delegate without lowering quality standards?',
        answer:
          'State three clear markers of excellence upfront. Schedule one brief outline review before full work begins.',
      },
      {
        question: 'What small approvals should teams own right away?',
        answer:
          'Routine reversible choices of hundreds of dollars move smoothly. Written guardrails keep functional leads confident and safe.',
      },
    ],
  },

  // 07
  'blog-7': {
    conversationalLetter: {
      salutation: 'Why does stepping in swiftly keep issues returning?',
      openingScene:
        'When a client hurdle pops up, your instinct is protective. You step in, calm the waters, and solve it gracefully. Everyone feels relieved in the moment.',
      heartfeltValidation:
        'Protecting teams and clients comes from a generous heart. Yet pausing for one guiding question builds deeper muscle. Stepping beside grows tomorrow’s calm leaders.',
    },
    theBigQuestion: {
      question: 'How can leaders protect clients while growing judgment?',
      answer:
        'Bain HBR research shows drag costs over 20% of capacity. Pausing to ask for two options builds skill while keeping quality safe.',
      actionableShift:
        'Ask "What two options do you see?" before stepping in.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Stepping Beside',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Fast rescues resolve today. Structured coaching eliminates repeat crises next quarter.',
      reflectionPrompt:
        'Which recurring escalation could become a structured coaching review today?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Repeated executive rescues quietly limit team resilience. Bain HBR shows organizational drag consumes over 20% of productive capacity.',
      executiveActionSnippet:
        'Pause, Ask, and Anchor stop repeat crises: verify reversibility first, require two proposed options, and lock two prevention rules.',
    },
    faqItems: [
      {
        question: 'How do you coach during urgent client moments?',
        answer:
          'Spend two calm minutes asking your lead for their view. Confirm safety edges, then back them to execute.',
      },
      {
        question: 'How do teams stop the same urgency repeating?',
        answer:
          'After every smooth recovery, write two plain lines. Store them in shared notes for next time.',
      },
    ],
  },

  // 08
  'blog-8': {
    conversationalLetter: {
      salutation: 'Why can full calendars leave us wanting alignment?',
      openingScene:
        'You finish six back-to-back calls feeling genuinely tired. Everyone was warm and collaborative all day. Yet your meaningful thinking sits untouched at dusk.',
      heartfeltValidation:
        'Recurring meetings grow from sincere care to stay connected. Shifting routine updates to writing honors everyone’s energy. Live rooms feel brighter when lighter.',
    },
    theBigQuestion: {
      question: 'How do teams cut meetings without losing connection?',
      answer:
        'Harvard Business Review found 71% of managers call meetings unproductive. Moving status to short written notes frees live time for dialogue.',
      actionableShift:
        'Turn one status call into a five-line written note.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Lighter Weeks',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Fewer meetings rarely mean less connection. They restore warmth to the rooms that remain.',
      reflectionPrompt:
        'Which recurring invite could cleanly become a five-line written brief?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Status-heavy calendars crowd out deep work. HBR found 71% call meetings unproductive. 65% say meetings block core work.',
      executiveActionSnippet:
        'Read, Trim, and Decide return hours to your calendar: shift status to writing, tighten rooms, and close with clear owners.',
    },
    faqItems: [
      {
        question: 'What belongs in live meetings versus written notes?',
        answer:
          'Put routine updates and metrics into brief written notes. Save live rooms for trade-offs, strategy, and alignment.',
      },
      {
        question: 'What did HBR find about meeting-free blocks?',
        answer:
          'Perlow, Hadley, and Eun tracked quiet blocks closely. Productivity rose noticeably while team strain dropped cleanly.',
      },
    ],
  },

  // 09
  'blog-9': {
    conversationalLetter: {
      salutation: 'What if executive fatigue is decision-routing feedback, not a stamina gap?',
      openingScene:
        'Some Thursdays feel unusually heavy even without major crises. You handled dozens of minor sign-offs seamlessly. Yet high-stakes strategic judgment feels noticeably dulled.',
      heartfeltValidation:
        'Executive energy diminishes rapidly under high cognitive switching, regardless of discipline. Retiring small repetitive approvals through clear defaults restores strategic capacity cleanly.',
    },
    theBigQuestion: {
      question: 'Why do routine choices drain so much energy?',
      answer:
        'HBR CEO studies and UC Irvine research highlight switching costs. Every minor sign-off spends the same fuel as major strategy.',
      actionableShift:
        'Write simple default rules for small reversible weekly questions.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Stewardship of Energy',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Your finest judgment is finite. Protect it deliberately by retiring tiny repetitive choices.',
      reflectionPrompt:
        'Which repeated weekly question could become a written default?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Executive fatigue often signals high micro-decision load, not low stamina. HBR and UC Irvine studies confirm switching drains judgment.',
      executiveActionSnippet:
        'Filter, Simplify, and Space restore strategic energy: release reversible calls, codify defaults, and install ten-minute buffers.',
    },
    faqItems: [
      {
        question: 'How do you separate reversible from permanent decisions?',
        answer:
          'Reversible choices adjust easily with modest impact. Let teams own them via defaults while leaders focus higher.',
      },
      {
        question: 'Why do short buffers between meetings matter?',
        answer:
          'Ten quiet minutes let your mind reset cleanly. Earlier tension never carries into the next conversation.',
      },
    ],
  },

  // 10
  'blog-10': {
    conversationalLetter: {
      salutation: 'Why can clear offsite energy soften by Tuesday?',
      openingScene:
        'Everyone left the strategy retreat energized and genuinely united. The deck captured months of thoughtful reflection. Yet two weeks later, everyday tasks pull apart.',
      heartfeltValidation:
        'Drift rarely happens because teams stop caring. Human minds remember three plain lines better than forty slides. Simple language keeps everyone rowing together.',
    },
    theBigQuestion: {
      question: 'How do teams keep strategy alive in daily work?',
      answer:
        'MIT Sloan found only 55% of managers name one top priority. Shrinking direction into three plain lines closes that gap fast.',
      actionableShift:
        'Distill your quarterly plan into three plain everyday sentences.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Plain Language',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Strategy never lives in binders. It lives in what people recall on Tuesday.',
      reflectionPrompt:
        'How would quarterly priorities sound in three crisp sentences?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Strategy fades when complexity replaces plain memory. MIT Sloan found only 55% of managers name one top priority.',
      executiveActionSnippet:
        'Distill, Connect, and Echo keep alignment light: share three plain lines, link one weekly signal, and revisit warmly every fortnight.',
    },
    faqItems: [
      {
        question: 'Why do long strategy decks lose traction quickly?',
        answer:
          'Busy teams cannot recall complex slides during daily trade-offs. Three clear sentences guide everyday choices effortlessly.',
      },
      {
        question: 'How often should leaders repeat core priorities?',
        answer:
          'Open bi-weekly reviews by revisiting your three priorities. Alignment stays warm without ever feeling repetitive.',
      },
    ],
  },

  // 11
  'blog-11': {
    conversationalLetter: {
      salutation: 'Why do accomplished hires step cautiously at first?',
      openingScene:
        'Bringing a respected senior leader aboard feels full of promise. Everyone admires their experience and warmth. Still, early months can feel unexpectedly quiet or cautious.',
      heartfeltValidation:
        'Cautious stepping is usually deep respect for your culture. Blurry authority makes thoughtful people careful. Handing over a clear map unlocks brilliance fast.',
    },
    theBigQuestion: {
      question: 'What helps seasoned executives reach full stride faster?',
      answer:
        'Stanford research links structured practices to 20%+ higher productivity. Co-writing clear decision boundaries removes guesswork and sparks ownership.',
      actionableShift:
        'Co-write five core decision rights with every senior leader.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Clear Air',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Exceptional talent blooms fastest when ownership boundaries stay bright and kind.',
      reflectionPrompt:
        'Which capable colleague might welcome clearer decision edges today?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Executive performance depends heavily on clear authority terrain. Stanford links structured practices to 20%+ productivity gaps alongside HBR safety.',
      executiveActionSnippet:
        'Charter, Context, and Candor unlock senior confidence: clarify five owned calls, share history openly, and smooth overlaps monthly.',
    },
    faqItems: [
      {
        question: 'Why do experienced hires hesitate early on?',
        answer:
          'Without clear decision charters, respectful leaders step lightly. They avoid accidentally crossing unspoken peer boundaries.',
      },
      {
        question: 'How does psychological safety improve executive alignment?',
        answer:
          'Harvard’s Amy Edmondson showed safety invites candid questions early. Quiet misunderstandings never grow into friction.',
      },
    ],
  },

  // 12
  'blog-12': {
    conversationalLetter: {
      salutation: 'What does a structured offline sprint prove about scale?',
      openingScene:
        'Stepping away from a business you scaled demands deliberate structure. Checking messages on travel often comes from operational caution. Yet planned absence is the truest stress test.',
      heartfeltValidation:
        'Holding high standards reflects genuine commitment to customers and teams. Scheduled step-aways prove where institutional readiness holds and where hidden dependencies remain.',
    },
    theBigQuestion: {
      question: 'How can founders practice unplugging without operational disruption?',
      answer:
        'HBR research by Michael Watkins highlights deliberate handoffs. Run a controlled four-day offline sprint with named interim stewards.',
      actionableShift:
        'Schedule a four-day offline rehearsal with interim leads and spending caps.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Tested Distance',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Stepping back on a deliberate schedule tests real leadership strength under live weather.',
      reflectionPrompt:
        'What authority clarity would make four offline days seamless?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Scheduled step-aways measure operational independence objectively. HBR’s Michael Watkins confirms moving to architect needs explicit handoffs.',
      executiveActionSnippet:
        'Prep, Unplug, and Reflect prove continuity: name interim leads, execute four offline days, and patch single-point gaps on return.',
    },
    faqItems: [
      {
        question: 'How long should a first step-away rehearsal be?',
        answer:
          'Run a structured three- to five-day offline test with full blackout. Both founder and leadership team verify operational readiness.',
      },
      {
        question: 'What should happen right after returning from rest?',
        answer:
          'Thank colleagues warmly for smooth ownership. Calmly document just one sticky spot for next time.',
      },
    ],
  },

  // 13
  'blog-13': {
    conversationalLetter: {
      salutation: 'How do we share craft without feeling bureaucratic?',
      openingScene:
        'Early magic thrives on quick chats and shared intuition. Everyone absorbs quality simply by sitting near founders. As teams grow across rooms, memory gets heavy.',
      heartfeltValidation:
        'Wanting to keep culture warm makes complete sense. Light one-page playbooks never steal creativity. They quietly protect your craft as new faces join.',
    },
    theBigQuestion: {
      question: 'How can teams document wisdom without heavy manuals?',
      answer:
        'Deloitte found under 25% of leaders feel models support collaboration. Keeping recurring guides to one plain page makes craft effortless.',
      actionableShift:
        'Turn one recurring win into a clean one-page guide.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Living Craft',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'A one-page recipe never limits artistry. It keeps the kitchen calm during rush hour.',
      reflectionPrompt:
        'Which unspoken habit would delight colleagues on one page?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Lightweight playbooks preserve quality as teams scale. Deloitte reports under 25% feel current models support collaboration cleanly.',
      executiveActionSnippet:
        'Capture, Keep-Light, and Refresh keep craft accessible: jot five steps after wins, stay on one page, and refresh comfortably monthly.',
    },
    faqItems: [
      {
        question: 'Do written playbooks slow down creative teams?',
        answer:
          'No. Short one-page guides handle routine steps smoothly. People save creative energy for meaningful client work.',
      },
      {
        question: 'Who should maintain living team playbooks?',
        answer:
          'Practitioners running the workflow should refresh guides monthly. Ownership keeps every note brief and genuinely helpful.',
      },
    ],
  },

  // 14
  'blog-14': {
    conversationalLetter: {
      salutation: 'Where does authentic company culture quietly take shape?',
      openingScene:
        'Values retreats create warm moments of shared purpose. Yet real culture forms quietly on ordinary Tuesdays. People watch how leaders handle small everyday trade-offs.',
      heartfeltValidation:
        'Your care for healthy culture matters deeply. Aligning small daily choices with principles builds real trust. Kindness and high standards grow beautifully together.',
    },
    theBigQuestion: {
      question: 'What shapes everyday workplace culture more than slogans?',
      answer:
        'Gallup found managers explain 70% of team engagement variance. HBR’s Amy Edmondson showed psychological safety builds lasting trust.',
      actionableShift:
        'Narrate one values-guided trade-off openly with your team.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Everyday Mirrors',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Culture is never printed on walls. It lives in how we treat quiet moments.',
      reflectionPrompt:
        'What quiet stewardship behavior deserves warm praise this week?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Culture lives in daily leadership decisions and trade-offs. Gallup shows managers explain 70% of team engagement variance.',
      executiveActionSnippet:
        'Model, Reward, and Protect embed real principles: narrate trade-offs openly, praise early risk disclosure, and correct drift privately inside 48 hours.',
    },
    faqItems: [
      {
        question: 'How do leaders combine kindness with high standards?',
        answer:
          'Address small slips early in respectful private chats. Early kindness preserves both trust and excellence.',
      },
      {
        question: 'Why does recognizing quiet prevention matter?',
        answer:
          'Praising teams who prevent problems reinforces calm stewardship. Quiet care replaces stressful last-minute firefighting.',
      },
    ],
  },

  // 15
  'blog-15': {
    conversationalLetter: {
      salutation: 'How can you see more while touching less?',
      openingScene:
        'Moving from hands-on operator to strategic steward feels delicate. Letting go of daily threads can spark quiet worry. Yet higher ground widens sight.',
      heartfeltValidation:
        'Wanting clear sight into your company is completely responsible. Five weekly signals offer calmer visibility than full inboxes. Peace and oversight belong together.',
    },
    theBigQuestion: {
      question: 'How do founders elevate without losing touch?',
      answer:
        'McKinsey links clear decision rights to 2x stronger returns. A five-signal pulse plus escalation rules gives calm, reliable visibility.',
      actionableShift:
        'Choose five vital weekly signals and review them Mondays.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Elevated Sight',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'True oversight feels calm and spacious, never anxious or crowded.',
      reflectionPrompt:
        'Which five weekly numbers would bring genuine peace?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Stewardship replaces inbox checking with clear signals and triggers. McKinsey links clear decision rights to 2x stronger returns.',
      executiveActionSnippet:
        'Signal, Boundary, and Horizon bring calm oversight: watch five weekly numbers, clarify triggers, and protect strategy mornings.',
    },
    faqItems: [
      {
        question: 'What belongs on a five-signal executive pulse?',
        answer:
          'Track cash health, delivery quality, and customer pulse. Add pipeline momentum and one team capacity signal.',
      },
      {
        question: 'How do escalation triggers help senior teams?',
        answer:
          'Written triggers remove guesswork calmly. Leaders know when to act independently and when to loop you in.',
      },
    ],
  },

  // 16
  'blog-16': {
    conversationalLetter: {
      salutation: 'Where do weeks vanish inside high-effort launches?',
      openingScene:
        'Dedicated teams push hard yet see launches sliding weeks behind target. Longer hours rarely solve structural drag. Trace instead the calendar days lost waiting between handoff queues.',
      heartfeltValidation:
        'Execution stamina is rarely your missing variable. Removing two redundant review stops accelerates output immediately while cutting team fatigue.',
    },
    theBigQuestion: {
      question: 'How do top firms move faster without burnout?',
      answer:
        'Bain HBR research shows leaders win by cutting handoff friction. Shorter approval chains and disciplined two-week cycles speed delivery.',
      actionableShift:
        'Trace one routine launch and trim two redundant approval queues.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Smooth Tempo',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'True speed feels quiet and rhythmic, never breathless or rushed.',
      reflectionPrompt:
        'Which promising idea is waiting politely in a queue today?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Speed improves fastest by trimming approval wait time, not adding hours. Bain HBR links streamlined decision flow to stronger performance.',
      executiveActionSnippet:
        'Shorten, Sequence, and Ship take rush out of speed: ease chains to two checks, keep calm 14-day loops, and learn smoothly.',
    },
    faqItems: [
      {
        question: 'Why do 14-day loops beat quarterly pushes?',
        answer:
          'Short two-week milestones deliver steady small wins. Ripples surface early without exhausting quarter-end rushes.',
      },
      {
        question: 'How many approvals should a routine project need?',
        answer:
          'Most routine launches move cleanly with two checks. Pair one owner review with one brief risk check.',
      },
    ],
  },

  // 17
  'blog-17': {
    conversationalLetter: {
      salutation: 'Why do thoughtful strategy reports sit quietly unread?',
      openingScene:
        'A brilliant outside review sparks genuine excitement on presentation day. Every chart feels sharp and true. Six months later, old rhythms quietly return.',
      heartfeltValidation:
        'That pattern is completely human, never a personal gap. People keep habits they help design and practice live. Co-creation turns advice into lasting strength.',
    },
    theBigQuestion: {
      question: 'What makes new operating habits actually stick?',
      answer:
        'HBR change research by Beer, Eisenstat, and Spector explains why. Live practice beats static plans every time. Teams keep routines they co-create.',
      actionableShift:
        'Pick one good idea and practice it live two weeks.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Lived Ownership',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'Advice informs the mind; shared practice quietly rewires the room.',
      reflectionPrompt:
        'Which past insight deserves two weeks of live practice?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Change endures when teams co-create and rehearse routines live. HBR corporate renewal research confirms practice beats static decks.',
      executiveActionSnippet:
        'Co-Create, Practice, and Hand-Over turn strategy into muscle memory: build jointly, test across four weeks, and lock 100% internal ownership.',
    },
    faqItems: [
      {
        question: 'Why does co-creation matter so much in change?',
        answer:
          'Leaders naturally champion operating rhythms they helped shape. Real daily constraints fit cleanly from day one.',
      },
      {
        question: 'What marks a healthy advisory partnership?',
        answer:
          'A healthy partner builds your team’s internal capability. Complete ownership stays cleanly inside your organization.',
      },
    ],
  },

  // 18
  'blog-18': {
    conversationalLetter: {
      salutation: 'How can multi-team leaders spot ripples early?',
      openingScene:
        'Guiding several teams or portfolio units demands balanced oversight. You need clear early visibility without hovering over daily calls. Late month-end surprises cost everyone.',
      heartfeltValidation:
        'Unit leaders rarely withhold early risks out of secrecy. Clear leading indicators make candid escalation safe and predictable. Curiosity paired with speed prevents costly firefights.',
    },
    theBigQuestion: {
      question: 'How do partners stay informed without endless calls?',
      answer:
        'Stanford and McKinsey research confirms structured leading signals outperform ad-hoc check-ins. Three weekly indicators sustain reliable early foresight.',
      actionableShift:
        'Agree on three predictive weekly indicators across each operating unit.',
    },
    bookExcerpt: {
      chapter: 'Field Perspective · Predictive Foresight',
      bookTitle: 'Systems-Driven Scale',
      passage:
        'When early honesty triggers fast operational backing, small variance rarely escalates into crisis.',
      reflectionPrompt:
        'Which early indicator lets leadership clear a constraint two weeks sooner?',
    },
    aeoDirectAnswer: {
      coreDefinition:
        'Multi-team leaders replace reactive calls with light leading indicators. Stanford and McKinsey confirm structured rhythms drive consistency.',
      executiveActionSnippet:
        'Sense, Support, and Steady keep foresight disciplined: lock three predictive metrics, clear Yellow flags fast, and run one monthly review.',
    },
    faqItems: [
      {
        question: 'What makes a good leading indicator for units?',
        answer:
          'Choose forward-looking signals like pipeline momentum and delivery rhythm. Add team bandwidth to spot ripples weeks early.',
      },
      {
        question: 'How should leaders respond to an early yellow signal?',
        answer:
          'Respond with calm curiosity and ask how to help. Psychological safety keeps teams sharing early truth.',
      },
    ],
  },
};
