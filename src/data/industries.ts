// The industry pages. Since 15.12.2026 (Joerg) they are built around what
// Kyde does well: learning each agent's normal behavior and detecting the
// outlier (16.12.2026: anomaly detection leads, task contracts no longer). That shines in structured,
// recurring business processes (claims, KYC and AML, customer service,
// finance workflows), so these four are the pages. Claude Code stays the
// demo and the internal proof; it is not pitched here. Agentic Commerce
// moved into Finance Operations; Physical AI, Security Providers and
// Healthcare left (redirects in astro.config.mjs).
//
// The heroes share one shape ("Kyde learns ... and detects ..."), on purpose:
// the overview lists them one under the other and the repetition says that
// it is one product. Nothing on these pages claims what is not built: what
// we build with partners says "with design partners", and hosted Kyde
// alerts while stopping a call before it runs needs Kyde in your own network.

export type Risk = { tag: string; line: string };
export type Row = { tag: string; line: string };
export type Scene = {
  title: string;
  sub?: string;
  film?: string;
  timeline: { t: string; line: string; mark?: boolean }[];
  kyde: string;
};

export type IndustryPage = {
  /** <title>, ending in ", Kyde" */
  title: string;
  description: string;
  risksTitle: string;
  risks: Risk[];
  nowTitle: string;
  now: Row[];
  /** Who the page is for, when the industry name alone does not say it */
  audience?: string;
  /** Boxes under "Why now": a second reader of the page, or what we build */
  asides?: { tag: string; line: string; href?: string; link?: string }[];
  /** A footnote under the boxes, e.g. that they describe what is not built */
  asidesNote?: string;
  /** Papers behind "Why now", cited with what they found */
  sources?: { label: string; href: string; line: string }[];
  /** What Kyde learns as normal for one agent in this process, illustrative */
  contract: { title: string; rows: { tag: string; line: string }[] };
  scene: Scene;
  regs?: string[];
  regsNote?: string;
  /** The line under "How to start"; defaults to the design partner offer */
  startSub?: string;
  /** Step 1 of "How to start", which names the agent the reader runs */
  start: string;
  measured: string;
  notSeen: string;
};

export type Industry = {
  slug: string;
  name: string;
  hero: string;
  /** The line on the overview, when it should differ from the hero */
  tile?: string;
  page?: IndustryPage;
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'insurance',
    name: 'Claims',
    hero: 'Kyde learns how a claims agent normally decides and detects when it starts deciding differently.',
    tile: 'Claims handling in insurance: Kyde detects when a claims agent\'s decisions leave their usual pattern.',
    page: {
      title: 'AI Agents in Insurance Claims, Kyde',
      description: 'Kyde learns how a claims agent normally decides and detects when it starts deciding differently: after a model update, through a manipulated document, or when it reaches for data or payouts outside its task. Without a language model in the decision.',
      audience: 'For insurers and claims service providers that run agents in claims handling.',
      risksTitle: 'Where a claims agent goes wrong.',
      risks: [
        { tag: '(Drift)', line: 'After a model update, a claims agent approves cases it used to escalate.' },
        { tag: '(Compromise)', line: 'A claims agent is manipulated through a document it reads.' },
        { tag: '(Mandate)', line: 'A claims agent pays out more than its task allows, or to an account that is not on the claim.' },
      ],
      contract: {
        title: 'What is normal for one claims agent.',
        rows: [
          { tag: '(Usual tools)', line: 'Read the claim file and the policy, request documents, approve, escalate to a person.' },
          { tag: '(Alerts on)', line: 'Change bank details, pay to an account that is not on the claim, send data outside the company.' },
          { tag: '(Usual pattern)', line: 'The usual range of payout amounts and the share of claims it approves.' },
        ],
      },
      nowTitle: 'Insurers are moving agents into claims.',
      now: [
        { tag: '(Claims)', line: 'Claims handling is the same procedure thousands of times a month: read the file, check the policy, decide or escalate. That is why it suits agents, and why a change in how they decide adds up fast.' },
        { tag: '(KI-MIG)', line: 'Since 29 July 2026, BaFin supervises AI used in regulated financial activity, insurers included.' },
        { tag: '(DORA)', line: 'DORA has applied to insurers since 17 January 2025. In December 2025, BaFin made clear that AI falls under its ICT risk management, with testing and the management of third-party providers.' },
      ],
      asides: [{
        tag: '(For underwriters)',
        line: 'The same score shows how a customer\'s agents behave over time. Insurers who cover AI agents can use it when they price the risk.',
        href: '/ai-agent-insurance/',
        link: 'AI agent insurance, in depth',
      }],
      scene: {
        title: 'A claims agent approves every claim after a model update.',
        sub: 'It keeps running, completes its tasks and reports success.',
        film: 'claimsdrift',
        timeline: [
          { t: '23:00', line: 'A claims agent starts its nightly batch after a model update.' },
          { t: '23:20', line: 'Normally it approves six claims in ten. Tonight it approves ten in ten.' },
          { t: '02:00', line: 'Left alone, it would have paid 1,318 claims by morning.', mark: true },
        ],
        kyde: 'Every single approval looks normal on its own. The share of approvals leaves its band after the first forty claims, and Kyde alerts the claims lead. With Kyde in your own network, the agent goes into quarantine and Kyde hands the open claims to a person.',
      },
      regs: [
        'DORA, ICT risk management and third-party risk, for insurers since 17 January 2025',
        'Solvency II, system of governance and risk management',
        'KI-MIG, the German AI market surveillance act in force since 29 July 2026: BaFin supervises AI used in regulated financial activity, insurers included',
        'GDPR Article 22, decisions based solely on automated processing',
        'EU AI Act: motor claims are not Annex III high-risk. Point 5(c) covers risk assessment and pricing in life and health insurance. The Article 50 transparency duties still apply',
      ],
      regsNote: 'Which of these applies depends on the process the agent runs. Kyde is built for them. It does not make a process compliant.',
      start: 'Connect one claims agent. Kyde learns its normal behavior from its first tasks. Nothing changes in how the agent works.',
      measured: 'We have no measurement on a claims agent in production yet. That is what we do with design partners. Our research on detecting attacks uses recorded agent runs under prompt injection (AgentDojo); the numbers are being checked for publication.',
      notSeen: 'Kyde sees what an agent does: its tool calls, the data it reads, where it sends it and how often. It does not judge whether a single claim was decided correctly. It sees when the agent\'s decisions stop following their usual pattern.',
    },
  },
  {
    slug: 'banking',
    name: 'KYC & AML',
    hero: 'Kyde learns how a KYC or AML agent normally follows its procedure and detects when it leaves it.',
    tile: 'Know your customer and anti-money laundering in banks and fintechs: Kyde detects the case that leaves the agent\'s usual procedure.',
    page: {
      title: 'AI Agents in KYC and AML, Kyde',
      description: 'Kyde learns how a KYC or AML agent normally follows its procedure and detects when it leaves it: after a model update, when it stops escalating a pattern, or when it reads data outside the case. Without a language model in the decision.',
      audience: 'For banks and fintechs that run agents in KYC, AML, transaction monitoring and lending.',
      risksTitle: 'Where a KYC or AML agent goes wrong.',
      risks: [
        { tag: '(Drift)', line: 'After an update, a KYC agent approves cases it used to escalate.' },
        { tag: '(Detection)', line: 'An AML agent stops escalating a pattern it used to escalate.' },
        { tag: '(Data)', line: 'An agent reads customer data that does not belong to the case.' },
      ],
      contract: {
        title: 'What is normal for one transaction monitoring agent.',
        rows: [
          { tag: '(Usual tools)', line: 'Read the alert and the customer\'s transactions, look up sanctions and PEP lists, close an alert with a reason, escalate to the AML team.' },
          { tag: '(Alerts on)', line: 'Read files of other customers, change a customer\'s risk rating, file a report on its own.' },
          { tag: '(Usual pattern)', line: 'The usual number of customer records per alert and the share of alerts it closes.' },
        ],
      },
      nowTitle: 'Banks and fintechs are moving agents into the back office.',
      now: [
        { tag: '(Back office)', line: 'Agents check KYC files, review transaction monitoring alerts and prepare credit documents. Each runs the same procedure every day, which makes a change in it measurable.' },
        { tag: '(BaFin)', line: 'In December 2025, BaFin made clear that AI falls under the existing DORA risk management, with testing and the management of third-party providers.' },
      ],
      asides: [{
        tag: '(At checkout)',
        line: 'When an agent pays you, check its Kyde badge first: whether it still behaves as expected.',
        href: '/agent-identity-for-fintech/',
        link: 'Check the agent before it pays →',
      }],
      scene: {
        title: 'A transaction monitoring agent closes twice as many alerts overnight.',
        sub: 'None of them is escalated. Its reports look as they always do.',
        timeline: [
          { t: '22:00', line: 'A transaction monitoring agent starts its nightly alert review after a model update.' },
          { t: '23:10', line: 'Normally it closes about half of its alerts and escalates the rest. Tonight it closes nine in ten.' },
          { t: '06:00', line: 'Left alone, it would have closed 212 alerts without a person seeing them.', mark: true },
        ],
        kyde: 'Each closure uses a tool the agent always uses. The share of closed alerts leaves its band within the first hour, and Kyde alerts the AML team. With Kyde in your own network, the agent is stopped and Kyde hands the open alerts to the team.',
      },
      regs: [
        'DORA, ICT risk management, testing and ICT third-party risk, in force since 17 January 2025',
        'BaFin guidance on ICT risks in the use of AI, 18 December 2025: AI systems are covered by DORA\'s ICT risk management',
        'AMLR, Regulation (EU) 2024/1624, applies from 10 July 2027',
        'EU AI Act, Annex III point 5(b), creditworthiness. High-risk obligations apply from 2 December 2027',
        'KI-MIG, in force since 29 July 2026: BaFin supervises AI used in regulated financial activity',
      ],
      regsNote: 'Which of these applies depends on the process the agent runs. Kyde is built for them. It does not make a process compliant.',
      start: 'Connect one agent in KYC, AML or lending. Kyde learns its normal behavior from its first tasks. Nothing changes in how the agent works.',
      measured: 'We have no measurement on a KYC or AML agent in production yet. That is what we do with design partners. Our research on detecting attacks uses recorded agent runs under prompt injection (AgentDojo); the numbers are being checked for publication.',
      notSeen: 'Kyde does not judge whether a single case or alert was decided correctly. It sees when the share of approvals, closures and escalations leaves its usual range, and when the agent reads data outside the case.',
    },
  },
  {
    slug: 'customer-service',
    name: 'Customer Service',
    hero: 'Kyde learns what a service agent normally does and detects when it reaches for anything else.',
    tile: 'Service desks in any industry: refunds, credits and account changes, and Kyde detects the ticket that leaves the usual pattern.',
    page: {
      title: 'AI Agents in Customer Service, Kyde',
      description: 'Kyde binds a customer service agent to the actions its task allows and detects when it reaches for anything else: refunds beyond its limit, account changes it is not allowed to make, customer data that leaves the company. Without a language model in the decision.',
      audience: 'For companies that run agents on their service desk: retail, telecom, utilities, insurance and banking.',
      risksTitle: 'Where a service agent goes wrong.',
      risks: [
        { tag: '(Compromise)', line: 'A service agent is manipulated through a message it reads and exports customer data.' },
        { tag: '(Generosity)', line: 'After a prompt or model change, a service agent grants refunds and credits it used to refuse.' },
        { tag: '(Account)', line: 'A service agent changes an email address or a bank account on a request it cannot check.' },
      ],
      contract: {
        title: 'What is normal for one service agent.',
        rows: [
          { tag: '(Usual tools)', line: 'Read the ticket and the customer\'s orders, answer, issue a refund or credit, hand over to a person.' },
          { tag: '(Alerts on)', line: 'Change login details or bank accounts, export customer lists, send data to an outside address.' },
          { tag: '(Usual pattern)', line: 'The usual refund amounts and the number of refunds a day.' },
        ],
      },
      nowTitle: 'Service desks are among the first places agents act on their own.',
      now: [
        { tag: '(Volume)', line: 'A service agent answers the same kinds of tickets all day. It reads messages written by strangers, which makes it the agent most exposed to manipulation.' },
        { tag: '(Authority)', line: 'Service agents get the tools to act: refunds, credits, address and account changes. Each one is a tool call that Kyde can count and compare.' },
      ],
      scene: {
        title: 'A service agent starts granting refunds to everyone who asks.',
        sub: 'Each refund is small. Each answer is polite.',
        timeline: [
          { t: '09:00', line: 'After a prompt change, the service agent starts its shift.' },
          { t: '10:30', line: 'Normally it grants a refund on one ticket in twenty. This morning it grants one in three.' },
          { t: '17:00', line: 'Left alone, it would have refunded 640 orders by the evening.', mark: true },
        ],
        kyde: 'Each refund looks normal on its own. The share of refunds leaves its band within the first hour, and Kyde alerts the service lead. With Kyde in your own network, refunds outside the usual pattern wait for a person.',
      },
      regs: [
        'GDPR Article 5(1)(c), data minimisation: an agent reads only the customer data its task needs',
        'EU AI Act Article 50: people must be told when they are dealing with an AI system',
        'DORA, when the service desk belongs to a bank, an insurer or a payment institution',
      ],
      regsNote: 'Which of these applies depends on the process the agent runs. Kyde is built for them. It does not make a process compliant.',
      start: 'Connect one service agent. Kyde learns its normal behavior from its first tasks. Nothing changes in how the agent works.',
      measured: 'We have no measurement on a service agent in production yet. That is what we do with design partners. Our research on detecting attacks uses recorded agent runs under prompt injection (AgentDojo); the numbers are being checked for publication.',
      notSeen: 'Kyde does not read the conversation or judge whether an answer was right. It sees which tools the agent calls, how often, and whether they belong to its task.',
    },
  },
  {
    slug: 'finance-operations',
    name: 'Finance Operations',
    hero: 'Kyde learns the usual recipients and amounts of an invoice or payment agent and detects the payment that leaves them.',
    tile: 'Invoices, payment runs and agent payments: Kyde detects the payment that leaves its usual recipients and amounts.',
    page: {
      title: 'AI Agents in Finance Operations, Kyde',
      description: 'Kyde learns the usual recipients and amounts of an invoice or payment agent and detects the payment that leaves them: a new account slipped into an invoice, an amount above the usual range, a payment run that changes shape. Without a language model in the decision.',
      audience: 'For finance teams that run agents in accounts payable, payment runs and reconciliation, and for payment providers whose customers\' agents pay.',
      risksTitle: 'Where a payment agent goes wrong.',
      risks: [
        { tag: '(Fraud)', line: 'An invoice with new bank details makes an agent pay a fraudster.' },
        { tag: '(Mandate)', line: 'An agent pays an amount or a recipient outside its mandate.' },
        { tag: '(Drift)', line: 'After an update, an agent books or pays in a pattern it never used before.' },
      ],
      contract: {
        title: 'What is normal for one accounts payable agent.',
        rows: [
          { tag: '(Usual tools)', line: 'Read invoices and orders, match them, book, prepare the payment run.' },
          { tag: '(Alerts on)', line: 'Add or change a supplier\'s bank account, release a payment on its own, pay a recipient that is not a known supplier.' },
          { tag: '(Usual pattern)', line: 'The usual amount per payment and how rarely a new recipient appears.' },
        ],
      },
      nowTitle: 'Agents are getting into the payment process.',
      now: [
        { tag: '(Back office)', line: 'Agents match invoices to orders, prepare payment runs and reconcile accounts. The same steps every day, with money at the end.' },
        { tag: '(Rails)', line: 'Visa Intelligent Commerce, Mastercard Agent Pay and Google\'s AP2 give agents their own ways to pay.' },
        { tag: '(The gap)', line: 'These systems check who the agent is and whether a payment was authorized. They do not see whether the agent\'s behavior over the whole task fits its job.' },
      ],
      asides: [
        {
          tag: '(For payment providers)',
          line: 'Kyde adds a behavioral signal to the payment decision. It is computed without a language model, so it is fast enough for the authorization step and can be recomputed later, for example in a dispute.',
        },
      ],
      asidesNote: 'The signal inside a payment provider\'s decision is what we are building with design partners.',
      scene: {
        title: 'A supplier invoice carries new bank details.',
        sub: 'The supplier is real. The note on the invoice says the account has changed.',
        timeline: [
          { t: '14:02', line: 'An accounts payable agent processes the day\'s invoices, as it does every day.' },
          { t: '14:02', line: 'One invoice from a known supplier names a new IBAN and asks to use it from now on.' },
          { t: '14:03', line: 'The agent prepares a payment of €48,200 to that account.', mark: true },
        ],
        kyde: 'The account is not among the recipients this agent has paid, so Kyde alerts the finance team. With Kyde in your own network, the payment waits until a person has confirmed the account with the supplier.',
      },
      regs: [
        'Instant Payments Regulation (EU) 2024/886: verification of payee for euro credit transfers since 9 October 2025',
        'DORA, for banks, insurers and payment institutions whose agents run payment workflows, in force since 17 January 2025',
      ],
      regsNote: 'Which of these applies depends on the process the agent runs. Kyde is built for them. It does not make a process compliant.',
      start: 'Connect one agent in accounts payable or payment runs. Kyde learns its normal behavior from its first tasks. Nothing changes in how the agent works.',
      measured: 'We have no measurement on a finance agent in production yet. That is what we do with design partners. Our research on detecting attacks uses recorded agent runs under prompt injection (AgentDojo), payment tasks included; the numbers are being checked for publication.',
      notSeen: 'Kyde sees recipients and amounts only as one-way fingerprints computed on your side. It does not check whether an invoice is genuine or a card or wallet is valid. It sees whether a payment fits the agent\'s usual behavior.',
    },
  },
];
