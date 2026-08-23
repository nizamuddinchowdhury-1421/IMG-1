export type ScenarioQuestion = {
  id: string;
  prompt: string;
  hint: string;
  shortAnswer: string;
  why: string;
};

export type Scenario = {
  id: string;
  title: string;
  industry: "Software" | "IT Services" | "Hardware";
  pillar: string;
  minutes: number;
  setup: string[];
  questions: ScenarioQuestion[];
  takeaway: string;
};

export const scenarios: Scenario[] = [
  {
    id: "midnight-crash",
    title: "The midnight crash",
    industry: "Software",
    pillar: "Capacity",
    minutes: 6,
    setup: [
      "A student startup builds a campus event app. In testing with 40 friends, everything feels snappy. They post on social media and get 8,000 sign-ups in three hours.",
      "By midnight the app is down. The single small server is at 100% CPU. There is no auto-scale, no status page, and the only “monitoring” is the founder refreshing the site. Users tweet that the product is fake. A competitor launches a simple form the next morning and takes the crowd.",
    ],
    questions: [
      {
        id: "q1",
        prompt: "Is this mainly a coding issue or an operations issue? Why?",
        hint: "The app worked for 40 users. What changed?",
        shortAnswer:
          "Operations. The code worked at small scale. Capacity, monitoring, and the launch process failed.",
        why: "Nobody asked “what happens if 8,000 people arrive at once?” and nobody was watching the system. A coding bug might exist, but the collapse matches ignored capacity and no feedback loop — two operations pillars, not a single bad function.",
      },
      {
        id: "q2",
        prompt: "Which of the five pillars were ignored? Name at least three and say how.",
        hint: "Process, resources, capacity, quality, continuous improvement.",
        shortAnswer:
          "Capacity (one small server), resources (no spare machines or on-call), process (no rollout or rollback), and monitoring (they learned from tweets).",
        why: "Quality also dropped because availability is part of quality for a live app. The feature set is not the main story. Development “worked” in the lab. Operations did not plan for real demand.",
      },
      {
        id: "q3",
        prompt: "What should they have planned before the public post?",
        hint: "Think about tests, buffers, and who is awake at midnight.",
        shortAnswer:
          "Load-test, add spare capacity or auto-scale, set alerts, have a rollback or waiting-room page, and release in stages.",
        why: "A demo is not a production system. Staff an on-call person. Campus first, then public. After an incident, write a short post-mortem so the next launch is not a repeat. Capacity and monitoring are launch work, not “later” work.",
      },
    ],
    takeaway:
      "A demo is not a production system. Capacity and monitoring are launch work, not later work.",
  },
  {
    id: "angry-client",
    title: "The angry client",
    industry: "IT Services",
    pillar: "Quality",
    minutes: 5,
    setup: [
      "You work at a small IT services firm. A bank hired you to migrate their internal portal. The contract has an SLA: severity-1 issues must get a first response in 30 minutes, and the go-live date is Friday.",
      "Two senior engineers are already on another account. A junior engineer is left on this project and does not escalate when a database script fails on Thursday night. Friday morning the portal is down. The client’s operations head is on a call asking who owns the incident. Your firm has no written escalation path.",
    ],
    questions: [
      {
        id: "q1",
        prompt: "What is the client actually buying — a product or a promise? How does that change the failure?",
        hint: "IT services are judged in front of the person paying.",
        shortAnswer:
          "A promise: a working portal on a date, plus a 30-minute response SLA. Failure is immediately visible to the client.",
        why: "In product software you might patch quietly. Here the relationship, the invoice, and future work are all at risk the moment the call starts. Quality in IT services is SLA compliance and on-time delivery, not just “the code exists.”",
      },
      {
        id: "q2",
        prompt: "Which operations activities broke down?",
        hint: "Think people, schedule, and escalation — not only the script.",
        shortAnswer:
          "Resource allocation, scheduling, and incident escalation. The junior had no path to raise a Sev-1.",
        why: "Two seniors were already booked, so the project was under-staffed for a go-live. The firm accepted a Friday date without spare capacity. There was no written escalation, no go-live checklist, and no on-call owner. The script is a symptom. The process is the cause.",
      },
      {
        id: "q3",
        prompt: "If you were the operations lead, what would you put in place this month?",
        hint: "Make the next Thursday night boring.",
        shortAnswer:
          "A named incident owner, a 30-minute escalation ladder juniors must use, and no Friday cutover without a senior on the roster.",
        why: "Add a go-live checklist (backups, rollback, who is awake). Track SLA clocks on a shared dashboard. After this incident, a blameless review with the client on facts and the new process — not a speech about how hard people worked.",
      },
    ],
    takeaway:
      "In IT services, the client sees the failure in real time. Escalation is a process, not a personality trait.",
  },
  {
    id: "recalled-device",
    title: "The recalled device",
    industry: "Hardware",
    pillar: "Quality",
    minutes: 5,
    setup: [
      "A company ships 20,000 smart plugs. Firmware was tested in the lab. To hit a retail date, the factory skipped a heat test on the final supplier’s cheaper power chip. After three weeks in customer homes, a small number of units overheat. A video spreads. Retailers freeze orders. A recall is announced.",
      "Engineering says “we can push a firmware update that lowers power.” Legal and operations say the plastic and the chip are already in the wild. Finance is counting the cost of returns, replacements, and lost shelf space.",
    ],
    questions: [
      {
        id: "q1",
        prompt: "Why is this failure more expensive than a typical software bug?",
        hint: "You cannot patch plastic.",
        shortAnswer:
          "The units are already manufactured, shipped, and sitting in homes. A firmware tweak cannot unsell a suspect chip.",
        why: "Costs include logistics, replacements, possible safety liability, and brand damage. Software downtime is painful. A recall is a different order of magnitude because inventory and supply chain are involved.",
      },
      {
        id: "q2",
        prompt: "Which operations choices created the defect — not just the chip itself?",
        hint: "Date vs. checkpoint.",
        shortAnswer:
          "A quality gate (the heat test) was skipped to hit a date, and a cheaper chip was used without re-qualifying it.",
        why: "The trade-off triangle was decided as “speed and cost over quality” without naming the safety risk. There was no hold-at-gate rule that says “no ship if the new part is untested.” That is operations design, not bad luck.",
      },
      {
        id: "q3",
        prompt: "What should a hardware operations plan include before a retail date?",
        hint: "Checkpoints you are not allowed to skip.",
        shortAnswer:
          "Locked quality gates that a date cannot override, especially for safety. Qualify every new supplier part.",
        why: "Sample-test from the actual production line, not only the lab prototype. Keep traceability so you know which batch used which chip. A slower ship is cheaper than a recall. Treat the skipped test as a process bug and fix the rule, not only the chip.",
      },
    ],
    takeaway:
      "Software bugs can be patched. Hardware defects travel with the box. Dates do not outrank safety gates.",
  },
  {
    id: "empty-line",
    title: "The empty assembly line",
    industry: "Hardware",
    pillar: "Capacity",
    minutes: 4,
    setup: [
      "A hardware startup is proud of a new automated line that can make 5,000 devices a day. Real demand is about 400 a day. The line still needs technicians, power, and a warehouse. Finished goods pile up. Cash is stuck in inventory. Six months later they cut shifts — after burning a large part of the budget.",
      "Meanwhile a rival with a smaller line and a make-to-order process is profitable on the same product.",
    ],
    questions: [
      {
        id: "q1",
        prompt: "Name the capacity mistake in one sentence.",
        hint: "Demand > capacity = failure. Capacity >> demand = wasted cost.",
        shortAnswer:
          "Capacity is far above demand, so extra machines, people, and stock are wasted cost.",
        why: "This is the other side of the capacity balance. Teams remember “too little capacity crashes the system” and forget that too much capacity quietly drains cash.",
      },
      {
        id: "q2",
        prompt: "What would “matching resources to demand with a buffer” look like here?",
        hint: "Not zero spare. Not 12× spare.",
        shortAnswer:
          "Size the line near 400–600 units a day. Keep a modest buffer you can turn on, not a 12× factory.",
        why: "A second shift, or a contract manufacturer, is insurance. A warehouse full of unsold devices is not. Review demand monthly and add capacity in steps. Buffer is planned spare. A 12× factory is a bet you did not need to make yet.",
      },
    ],
    takeaway:
      "Too little capacity crashes the system. Too much capacity quietly drains the company. Both are operations errors.",
  },
  {
    id: "works-on-my-machine",
    title: "“It works on my machine”",
    industry: "Software",
    pillar: "Process",
    minutes: 5,
    setup: [
      "A team of four students builds a web app for a course fair. Each person runs the project on their laptop with slightly different library versions. There are no automated tests. On demo day they copy files onto a lab computer. The app fails because a dependency is missing. They spend the slot debugging in front of the class.",
      "One teammate says, “But it worked on my machine all week.”",
    ],
    questions: [
      {
        id: "q1",
        prompt: "Translate that sentence into operations language. What was missing?",
        hint: "Version control, testing, deployment.",
        shortAnswer:
          "Local success is not operational success. The process for turning code into a running service was not defined.",
        why: "Missing pieces: a shared, versioned environment (lockfile or container), automated tests that run the same way for everyone, and a deployment path that is not “copy files at the last minute.” The output that matters is the app running on the target machine.",
      },
      {
        id: "q2",
        prompt: "Design a minimum process this team could have used in one week.",
        hint: "Keep it small enough for a student team.",
        shortAnswer:
          "One git repo with a lockfile, a tiny test suite on every push, and a live deploy two days before the demo.",
        why: "A short README with the exact run command. One person owns “it is up” the night before. That is version control, testing, and deployment — the first three software operations activities — at student scale.",
      },
    ],
    takeaway:
      "“Works on my machine” describes a private input, not a delivered output. Operations cares about the output.",
  },
  {
    id: "overworked-team",
    title: "The overworked team",
    industry: "IT Services",
    pillar: "Resources",
    minutes: 5,
    setup: [
      "A 6-person engineering team is assigned to five client projects at once. Everyone is “helpful,” so they context-switch all day. Two people are also on night support. Velocity drops. Small bugs leak. One client is happy because they shout the loudest. Another quiet client is about to cancel.",
      "Leadership’s view: “We just need people to work smarter.” The team’s view: “There are not enough hours.”",
    ],
    questions: [
      {
        id: "q1",
        prompt: "Is the scarce resource talent, or time? What is the operations diagnosis?",
        hint: "Resources include people and time. Capacity is concurrent projects.",
        shortAnswer:
          "Focused time is the scarce resource. Six people cannot run five projects plus nights. This is a capacity and allocation problem, not a motivation problem.",
        why: "Context-switching is waste in the process. Quality falls because tired people skip checks. The loudest client has become an unofficial (and unfair) scheduling system. Saying “work smarter” hides the real numbers.",
      },
      {
        id: "q2",
        prompt: "Propose a fair operations fix that does not magically add headcount tomorrow.",
        hint: "Cut work in process. Protect a buffer.",
        shortAnswer:
          "Cap active work: maybe two projects, one on-call rotation, the rest wait in a visible queue.",
        why: "Put dates on that queue so sales cannot silently add a sixth project. Pair a senior with support nights so the same two people are not always burned. Measure load in engineer-hours, not in “number of clients we said yes to.” If demand stays above capacity, the honest options are hire, delay, or drop work.",
      },
    ],
    takeaway:
      "People are a capacity limit. Saying yes to every project is how you fail the quiet client.",
  },
  {
    id: "cheap-fast-good",
    title: "Cheap, fast, or good?",
    industry: "Software",
    pillar: "Quality",
    minutes: 5,
    setup: [
      "A product manager wants a payments feature in 10 days for a marketing campaign. Security wants a full review (about 4 extra days). Finance wants to use a cheaper payment vendor that the team has never integrated. The CEO says: “Do not slip the date, do not spend more, and do not ship something that can lose money.”",
      "The engineers estimate: current vendor + tests = 12 days. New cheap vendor + tests = 18 days. Skip tests = maybe 8 days, with real risk of double-charges.",
    ],
    questions: [
      {
        id: "q1",
        prompt: "Map the CEO’s request onto the cost–speed–reliability triangle. What is impossible?",
        hint: "Improving one side usually costs another.",
        shortAnswer:
          "The CEO asked for all three at once. That point does not exist on this team’s estimates.",
        why: "Skipping tests buys speed and maybe cost, and spends quality. The cheap vendor buys cost and spends time (and risk). Keeping the known vendor and slipping two days spends a little speed to protect quality. Someone has to pick the side that is allowed to move.",
      },
      {
        id: "q2",
        prompt: "If users punish money errors, which side should you protect — and what do you say to the CEO?",
        hint: "Software products usually protect reliability.",
        shortAnswer:
          "Protect reliability. Keep the known vendor, take the 12-day plan, slip the campaign two days, and do not skip tests.",
        why: "Payments errors are quality failures the customer will not forgive, and they are expensive to reverse. If the date is truly immovable, cut scope (one payment method, not three) rather than cut verification. Write the trade-off in one paragraph so the decision is explicit, not a silent gamble by engineering.",
      },
    ],
    takeaway:
      "“Faster, cheaper, and perfect” is not a plan. Name the side you will not sacrifice.",
  },
  {
    id: "silent-dashboard",
    title: "The silent dashboard",
    industry: "Software",
    pillar: "Continuous improvement",
    minutes: 5,
    setup: [
      "A SaaS tool has been live for a year. There are graphs, but nobody looks at them. Alerts were muted during a noisy week and never turned back on. A disk fills up on Saturday. The app starts returning errors. The team finds out Monday when a big customer emails. Logs from Saturday were not retained. Nobody can say how long users were broken.",
      "A junior engineer asks, “We have monitoring. How did this happen?”",
    ],
    questions: [
      {
        id: "q1",
        prompt: "What failure mode from the lecture is this? Why is “we have dashboards” not enough?",
        hint: "Flying blind.",
        shortAnswer:
          "No monitoring or feedback — in practice, not on paper. Dashboards nobody watches are the same as no monitoring.",
        why: "Operations needs a closed loop: measure → notice → act → learn. Without that loop you detect problems from a customer email, and you cannot improve because you lack facts (here, even the duration is unknown).",
      },
      {
        id: "q2",
        prompt: "Design a minimum feedback loop for a small team.",
        hint: "Detect, diagnose, resolve, learn.",
        shortAnswer:
          "A few alerts that page a human, a rule that muted alerts expire, weekend on-call, and a one-page note after each incident.",
        why: "Page on error rate, latency, disk, and uptime. Look at trends for 20 minutes once a week, not only during incidents. Keep logs long enough to investigate. That is incident response plus continuous improvement — how operations stays alive after launch.",
      },
    ],
    takeaway:
      "If nothing can wake a human, you do not have monitoring. You have decoration.",
  },
  {
    id: "wrong-process",
    title: "The 18-month plan",
    industry: "Software",
    pillar: "Process",
    minutes: 5,
    setup: [
      "A bank asks a student team to build an internal mobile app. A senior manager insists on Waterfall: freeze requirements for six months, then design, then code, then test, then launch in month 18.",
      "Users in the branches change their minds every few weeks. A competitor ships a simpler app in four months. By month 12 the original requirements document is already wrong. The team is afraid to change it because “the phase is closed.”",
    ],
    questions: [
      {
        id: "q1",
        prompt: "When is Waterfall a good process, and why is it a bad fit here?",
        hint: "Waterfall needs stable requirements.",
        shortAnswer:
          "Waterfall fits when needs are known and will not change. Here, users change their minds weekly, so a frozen 18-month plan will ship the wrong product.",
        why: "Waterfall is sequential and hard to reverse. That is useful for a well-defined hardware-like project. It is waste for a mobile app with moving needs. Agile short sprints exist so you can learn and change course. The process itself became the bottleneck.",
      },
      {
        id: "q2",
        prompt: "What process would you recommend instead, in one paragraph a manager can accept?",
        hint: "Short cycles, working software, feedback.",
        shortAnswer:
          "Ship a thin first version in 6–8 weeks, then 2-week sprints with branch users in the room. Keep a rollback. Change the backlog when they change their minds.",
        why: "You still write requirements — just for the next slice, not for 18 months. Testing and deployment happen every sprint (CI/CD), not once at the end. That is operations as a living process, not a document that cannot be edited.",
      },
    ],
    takeaway:
      "Pick the process to match how fast the world changes. A perfect plan for the wrong process is still a failure.",
  },
  {
    id: "nobody-owns-it",
    title: "Nobody owns the bug",
    industry: "Software",
    pillar: "Process",
    minutes: 5,
    setup: [
      "Checkout fails for some users on Friday evening. Frontend says “the API returned 500.” Backend says “the request is malformed.” Operations says “CPU is fine, not our problem.” Each team has a dashboard. None of them shows the full path of one order.",
      "The bug sits all weekend. Monday, support has 200 tickets. A post-mortem later finds the real cause: a deploy on Thursday changed an error format, and no team owned the handoff.",
    ],
    questions: [
      {
        id: "q1",
        prompt: "Which failure mode is this, and why did three dashboards not help?",
        hint: "Weak coordination. Silos.",
        shortAnswer:
          "Weak coordination. Each team could see its own piece and still miss the handoff. Nobody owned the whole path of an order.",
        why: "This is also a process-design problem: the deploy had no cross-team check, and incident response had no single owner. Monitoring that is split by team is still flying blind at the system level. Operations failure ≠ one bad line of code.",
      },
      {
        id: "q2",
        prompt: "What would a healthy operations response look like on Friday night?",
        hint: "One owner, one path, then a fix to the handoff.",
        shortAnswer:
          "One incident commander, a shared timeline, rollback of Thursday’s change if needed, then a rule that API contract changes need a joint check.",
        why: "Product, engineering, and operations must share one picture of “an order succeeding.” Afterward, add a contract test and an alert on checkout error rate — so the next handoff failure pages a human instead of waiting for Monday tickets.",
      },
    ],
    takeaway:
      "Silos are an operations failure. If three teams can each be “right” and the customer is still broken, nobody owns the system.",
  },
];

export function getScenario(id: string) {
  return scenarios.find((s) => s.id === id);
}
