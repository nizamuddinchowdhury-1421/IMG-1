export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  correct: number;
  why: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "def",
    prompt: "In one line, operations management is the work of…",
    choices: [
      "Writing a business plan and raising money",
      "Designing, running, and improving systems that deliver value",
      "Hiring engineers as fast as possible",
      "Launching a product and then moving to the next idea",
    ],
    correct: 1,
    why: "Operations is design + run + improve. Launch is not the end. Value has to keep arriving.",
  },
  {
    id: "continuous",
    prompt: "Why is operations continuous rather than a one-time project?",
    choices: [
      "Because contracts legally never expire",
      "Because customer needs change, systems degrade, and competitors move",
      "Because developers prefer long meetings",
      "Because hardware cannot be updated",
    ],
    correct: 1,
    why: "Needs evolve, systems wear out, and advantage fades. So the work of running and improving does not stop.",
  },
  {
    id: "pillars",
    prompt: "Which set is the five pillars used in this course?",
    choices: [
      "Marketing, sales, legal, finance, HR",
      "Process, resources, capacity, quality, continuous improvement",
      "Frontend, backend, database, DevOps, QA",
      "Cost, price, profit, tax, dividend",
    ],
    correct: 1,
    why: "Those five show up in software, IT services, and hardware alike.",
  },
  {
    id: "capacity-fail",
    prompt: "Demand is higher than capacity. What should you expect?",
    choices: [
      "Wasted cost from idle machines",
      "A healthier profit margin",
      "System failure: queues, downtime, missed dates",
      "Automatically better quality",
    ],
    correct: 2,
    why: "Demand > capacity = the system cannot keep up. The opposite problem (capacity >> demand) is wasted cost.",
  },
  {
    id: "capacity-waste",
    prompt: "A factory can make 5,000 units a day but sells 400. This is…",
    choices: [
      "Healthy buffer",
      "A quality problem",
      "Wasted cost from excess capacity",
      "Proof the process is world-class",
    ],
    correct: 2,
    why: "A little buffer is wise. Capacity far above demand ties up money, people, and space.",
  },
  {
    id: "quality-who",
    prompt: "Who defines quality in operations?",
    choices: [
      "The developer who wrote the code",
      "The customer (and the standard they expect)",
      "The cheapest supplier",
      "Whoever shouts in the stand-up",
    ],
    correct: 1,
    why: "Quality is consistency against customer expectations — uptime, SLA, or a defect-free device — not the builder’s taste.",
  },
  {
    id: "triangle",
    prompt: "You cut cost and also demand very high speed. What usually moves?",
    choices: [
      "Quality goes up",
      "Quality is at risk (the third corner of the triangle)",
      "Capacity becomes infinite",
      "Nothing — the triangle is only for factories",
    ],
    correct: 1,
    why: "Low cost + fast speed typically means lower quality unless the process itself has been improved over time.",
  },
  {
    id: "sw-priority",
    prompt: "For a live software product, which priority is most typical?",
    choices: [
      "Cheapest possible servers, even if they flap",
      "Reliability and uptime",
      "Slow, fully manual releases only",
      "Ignoring incidents after 6pm",
    ],
    correct: 1,
    why: "Users leave after outages. Software operations usually protects reliability — and it does not stop at midnight.",
  },
  {
    id: "it-visible",
    prompt: "In IT services, why is failure especially painful?",
    choices: [
      "Because servers cannot be restarted",
      "Because the client sees delays and quality issues immediately",
      "Because code cannot be tested",
      "Because SLAs are illegal",
    ],
    correct: 1,
    why: "You are selling a promise in front of the client. SLA misses and late delivery are visible at once.",
  },
  {
    id: "hw-patch",
    prompt: "Why are hardware defects often worse than software bugs?",
    choices: [
      "Hardware teams never test",
      "You cannot cheaply patch a physical unit already in the field; recalls are expensive",
      "Software never causes brand damage",
      "Hardware has no process",
    ],
    correct: 1,
    why: "Physical goods, inventory, and suppliers make defects costly. Software can often ship a fix; hardware may need a recall.",
  },
  {
    id: "proj-ops",
    prompt: "Which statement is accurate?",
    choices: [
      "Projects are continuous; operations end at launch",
      "Projects create value; operations protect value",
      "Operations is only for factories",
      "A project and operations never interact",
    ],
    correct: 1,
    why: "Projects are temporary and create capability. Operations keep delivering. They hand off at launch, upgrades, and shutdown.",
  },
  {
    id: "fail-mode",
    prompt: "A service is down all weekend. Nobody is paged. Users complain on Monday. The main failure mode is…",
    choices: [
      "Too much documentation",
      "No monitoring or feedback (flying blind)",
      "Too much capacity",
      "Using git",
    ],
    correct: 1,
    why: "Without a working detect → alert → respond loop, you learn from customers instead of from the system.",
  },
  {
    id: "not-coding",
    prompt: "“Operations failure ≠ coding failure” means…",
    choices: [
      "Code quality does not matter",
      "Most operational collapses come from design and planning, not one bad function",
      "Only managers cause outages",
      "Tests are optional",
    ],
    correct: 1,
    why: "Unclear process, ignored limits, silos, and no metrics take systems down even when functions are correct.",
  },
  {
    id: "sdlc-end",
    prompt: "In the software lifecycle, what comes after deployment?",
    choices: [
      "The work is finished forever",
      "Maintenance: support, updates, and ongoing operations",
      "Deleting the repository",
      "Only marketing remains",
    ],
    correct: 1,
    why: "SDLC includes maintenance. Running, watching, and improving the service is operations.",
  },
  {
    id: "waterfall",
    prompt: "Waterfall is a reasonable process when…",
    choices: [
      "Users change their minds every week",
      "Requirements are well-defined and stable",
      "You want the fastest possible learning",
      "You have no tests",
    ],
    correct: 1,
    why: "Waterfall is sequential and hard to reverse. Use it when the need is known. Use Agile when the need will move.",
  },
  {
    id: "silos",
    prompt: "Frontend, backend, and ops each say “not our bug,” and checkout is still broken. This is mainly…",
    choices: [
      "A font problem",
      "Weak coordination — nobody owns the whole path",
      "Proof that monitoring is unnecessary",
      "A reason to skip post-mortems",
    ],
    correct: 1,
    why: "Silos are an operations failure. If three teams can each be “right” and the customer is still broken, nobody owns the system.",
  },
  {
    id: "buffer",
    prompt: "A little spare capacity for spikes is…",
    choices: [
      "Always waste and should be cut",
      "A planned buffer — insurance, not a 12× factory",
      "The same as ignoring demand",
      "Only allowed in hardware",
    ],
    correct: 1,
    why: "Zero buffer is a bet that nothing unusual happens. Huge unused capacity is wasted cost. Match demand, plus a little spare.",
  },
];
