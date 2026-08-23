export type Lesson = {
  slug: string;
  number: string;
  title: string;
  oneSentence: string;
  analogy: string;
  minutes: number;
  sections: { heading: string; body: string[] }[];
  table?: { caption: string; headers: string[]; rows: string[][] };
  remember: string[];
  relatedScenario?: string;
};

export const lessons: Lesson[] = [
  {
    slug: "what-is-ops",
    number: "01",
    title: "What operations management actually is",
    oneSentence:
      "Operations is designing, running, and improving the systems that deliver value — not just building something once.",
    analogy:
      "A restaurant can have a famous chef and still fail if the kitchen cannot serve 50 tables, every night, the same way.",
    minutes: 4,
    sections: [
      {
        heading: "In plain words",
        body: [
          "A company can have a great idea and still fail if it cannot deliver that idea every day. Operations management is the work that makes delivery reliable.",
          "It is not only factories. For a computer science student, operations is how software stays up, how client work ships on time, and how hardware is built without defects.",
        ],
      },
      {
        heading: "Where it starts and ends",
        body: [
          "Operations starts when you design the system. It does not end at launch. As long as customers use the system, someone must run it, watch it, and improve it.",
          "Customer needs change. Systems slow down. Competitors copy what worked last year. That is why operations never really stops.",
        ],
      },
      {
        heading: "The job of operations",
        body: [
          "Strategy says what we want. Operations makes it happen — through processes, people, machines, quality rules, and cost control.",
          "Writing code is not the same as running a service. “It works on my machine” is not an operations success.",
        ],
      },
    ],
    remember: [
      "Operations = design + run + improve systems that deliver value.",
      "There is no finish line while customers are still being served.",
      "The hard part is keeping value consistent, not creating it once.",
    ],
    relatedScenario: "midnight-crash",
  },
  {
    slug: "five-pillars",
    number: "02",
    title: "The five pillars you will see everywhere",
    oneSentence:
      "Every operations problem comes back to process, resources, capacity, quality, and continuous improvement.",
    analogy:
      "Ask five questions: How do we do it? With what? How much can we handle? Is it good enough? How do we get better?",
    minutes: 5,
    sections: [
      {
        heading: "Process",
        body: [
          "A process is the sequence of steps that turns inputs into outputs. In software: requirements → build → test → deploy → running service.",
          "If the sequence is unclear, people guess. Guessing creates bottlenecks, rework, and blame.",
        ],
      },
      {
        heading: "Resources",
        body: [
          "Resources are the people, tools, time, and money needed to run the process.",
          "A brilliant process still fails if the wrong person is on the task, the server is too small, or the budget is gone.",
        ],
      },
      {
        heading: "Capacity",
        body: [
          "Capacity is the most a system can handle well — users per server, engineer hours, units per day.",
          "Demand above capacity = the system breaks. Capacity far above demand = you waste money. Good operations matches the two, with a little spare.",
        ],
      },
      {
        heading: "Quality",
        body: [
          "Quality means doing the right thing the same way every time — as the customer defines it, not as the builder prefers it.",
          "For software that may mean uptime and speed. For IT services, meeting the SLA. For hardware, a defect-free device.",
        ],
      },
      {
        heading: "Continuous improvement",
        body: [
          "The fifth pillar sits under the other four. You keep measuring, learning, and adjusting. Small weekly fixes beat a giant cleanup after a crisis.",
        ],
      },
    ],
    table: {
      caption: "Name the pillar when something goes wrong",
      headers: ["If you see…", "The pillar is…"],
      rows: [
        ["Unclear steps, rework, waiting", "Process"],
        ["Wrong people, missing tools, no budget", "Resources"],
        ["Queues, crashes, idle machines", "Capacity"],
        ["Bugs, SLA misses, defects", "Quality"],
        ["Same failure twice, no metrics", "Continuous improvement"],
      ],
    },
    remember: [
      "Name the five: process, resources, capacity, quality, improvement.",
      "If something is going wrong, ask which pillar was ignored.",
    ],
    relatedScenario: "overworked-team",
  },
  {
    slug: "three-industries",
    number: "03",
    title: "The three industries CSE students actually enter",
    oneSentence:
      "Software products, IT services, and hardware use the same operations ideas — but failure looks different in each.",
    analogy:
      "Same driving rules. Different vehicles. A software crash is a flat tire. A service miss is a missed flight. A hardware defect is a car that has to be recalled.",
    minutes: 5,
    sections: [
      {
        heading: "Software development",
        body: [
          "This industry makes digital products: apps, SaaS, cloud platforms. Change is fast. Copying software is almost free. Scale can be huge.",
          "Operations here means continuous deployment, uptime, and surviving traffic spikes. A few hours of downtime can cost real revenue and users.",
        ],
      },
      {
        heading: "IT services",
        body: [
          "This industry sells work, not a product: outsourcing, support, system integration, managed cloud, cybersecurity.",
          "The client is in the room. Delivery is judged by SLAs and dates. If you miss, the client sees it immediately. Process discipline and communication matter as much as code.",
        ],
      },
      {
        heading: "Hardware manufacturing",
        body: [
          "This industry makes physical things with tech inside: IoT devices, networking gear, embedded systems.",
          "Factories, inventory, and suppliers are expensive. You cannot patch a cracked board with a late-night deploy. A defect can mean a recall, huge cost, and brand damage.",
        ],
      },
    ],
    table: {
      caption: "How the three industries compare",
      headers: ["Aspect", "Software", "IT services", "Hardware"],
      rows: [
        ["Output", "Digital product", "A service", "Physical product"],
        ["Change speed", "Very fast", "Medium", "Slow"],
        ["How ops runs", "Continuous", "SLA-based", "Process-driven"],
        ["Failure cost", "High (downtime)", "High (client loss)", "Very high (recall)"],
      ],
    },
    remember: [
      "Same five pillars. Different speed, cost, and visibility of failure.",
      "Software bugs can be patched. Hardware defects are expensive. Service delays are visible at once.",
    ],
    relatedScenario: "recalled-device",
  },
  {
    slug: "process",
    number: "04",
    title: "Process: input, work, output",
    oneSentence:
      "Every operation is a pipeline: something goes in, work happens in a set order, something useful comes out.",
    analogy:
      "A coffee shop: beans and an order go in, grind–brew–pour happens, a cup comes out. If the grinder is slow, the whole line waits — that is a bottleneck.",
    minutes: 4,
    sections: [
      {
        heading: "The universal model",
        body: [
          "Every operation answers three questions: what happens, in what order, and who does it. If those are fuzzy, people invent their own path.",
          "Process mapping draws the current steps so you can see delays. The whole system can only go as fast as its slowest step.",
        ],
      },
      {
        heading: "Lean, in one idea",
        body: [
          "Lean means remove waste without hurting quality. Waiting, rework, extra handoffs, and unused features are waste.",
          "You do not need a factory to use this. A code review that sits three days is a bottleneck. An extra approval that adds no safety is waste.",
        ],
      },
    ],
    table: {
      caption: "Input → process → output",
      headers: ["Industry", "Input", "Output"],
      rows: [
        ["Software", "Code, data, requirements", "Running application"],
        ["IT services", "Client requirements", "Client solution"],
        ["Hardware", "Raw materials", "Physical product"],
      ],
    },
    remember: [
      "Write the process down. If it only lives in someone’s head, it is not a process.",
      "Fix the bottleneck, not the busiest-looking step.",
    ],
    relatedScenario: "works-on-my-machine",
  },
  {
    slug: "resources-capacity",
    number: "05",
    title: "Resources and capacity: enough, not too much",
    oneSentence:
      "You need the right people, tools, time, and money — and you need enough of them for real demand, with a little spare.",
    analogy:
      "A bus with 20 seats and 40 passengers fails. A bus with 200 seats and 8 passengers wastes money. Aim for a match, plus a few empty seats.",
    minutes: 5,
    sections: [
      {
        heading: "Four kinds of resource",
        body: [
          "People: engineers, operators, specialists. Skills matter more than headcount.",
          "Technology: servers, cloud, licenses, test devices.",
          "Time: deadlines, on-call windows, lead times.",
          "Money: the budget that pays for the other three.",
        ],
      },
      {
        heading: "The capacity balance",
        body: [
          "Demand greater than capacity → the system fails. Queues explode, pages fire, clients wait.",
          "Capacity much greater than demand → you pay for idle people and idle machines.",
          "The aim is a match, plus a buffer for spikes. Buffer is not waste. Zero buffer is a bet that nothing unusual will happen.",
        ],
      },
    ],
    table: {
      caption: "What capacity looks like",
      headers: ["Industry", "Capacity is measured as…"],
      rows: [
        ["Software", "Users per server, requests per second, API throughput"],
        ["IT services", "Engineer hours, team size, concurrent projects"],
        ["Hardware", "Units per day, assembly line speed"],
      ],
    },
    remember: [
      "Even a perfect design fails if resources are poorly assigned.",
      "Plan capacity before launch, not after the crash.",
    ],
    relatedScenario: "empty-line",
  },
  {
    slug: "quality-tradeoffs",
    number: "06",
    title: "Quality, cost, speed — you cannot max all three",
    oneSentence:
      "Quality is what the customer says it is. Cost, speed, and reliability pull against each other, so you must choose a priority.",
    analogy:
      "You can have a cheap pizza, a fast pizza, or a great pizza. Two at once is possible. All three at once is a speech, not a plan.",
    minutes: 5,
    sections: [
      {
        heading: "Quality is not “no bugs in the lab”",
        body: [
          "If the customer is unhappy, quality failed — even if the team is proud of the code.",
          "Software: few defects, fast responses, high availability. IT services: SLA met, work delivered when promised. Hardware: the device matches spec and lasts.",
        ],
      },
      {
        heading: "The trade-off triangle",
        body: [
          "Low cost + high quality usually means slower delivery.",
          "High quality + high speed usually costs more (more people, more tests, more spare capacity).",
          "Low cost + high speed usually means lower quality.",
          "You can improve the whole triangle over time with better process. You cannot pretend the trade-off is gone on Tuesday afternoon.",
        ],
      },
    ],
    table: {
      caption: "What each industry usually protects",
      headers: ["Industry", "Typical priority"],
      rows: [
        ["Software", "Reliability and uptime"],
        ["IT services", "Delivery speed and SLA"],
        ["Hardware", "Cost efficiency and consistent quality"],
      ],
    },
    remember: [
      "The customer defines quality.",
      "When leaders say “faster, cheaper, and perfect,” ask which one they will actually protect.",
    ],
    relatedScenario: "cheap-fast-good",
  },
  {
    slug: "why-ops-fail",
    number: "07",
    title: "Why operations fail (it is usually not the code)",
    oneSentence:
      "Most operational failures come from design and planning — unclear process, ignored limits, silos, and flying blind.",
    analogy:
      "A car can have a perfect engine and still crash if nobody looks at the road, the tank is empty, and two drivers fight over the wheel.",
    minutes: 4,
    sections: [
      {
        heading: "Four common failure modes",
        body: [
          "Poor process design: missing steps, confusing order, hidden handoffs. People stall or do the same work twice.",
          "Ignoring capacity: you ship to the world on a box that only survived a demo with ten users.",
          "Weak coordination: teams do not talk. Work is duplicated or dropped in the gap.",
          "No monitoring: you find out from Twitter, or from the client, that the system is down.",
        ],
      },
      {
        heading: "A useful distinction",
        body: [
          "A coding failure is “this function returns the wrong number.” An operations failure is “we never planned for Monday morning traffic, nobody owned rollback, and no alert fired.”",
          "Engineers who only debug the function will miss the real problem.",
        ],
      },
    ],
    remember: [
      "Operations failure ≠ coding failure.",
      "If you cannot see the system, you cannot run the system.",
    ],
    relatedScenario: "silent-dashboard",
  },
  {
    slug: "projects-vs-ops",
    number: "08",
    title: "Projects create. Operations protect.",
    oneSentence:
      "A project has a start and an end. Operations keep going for as long as customers are served.",
    analogy:
      "Building a house is a project. Living in it — cleaning, fixing the roof, paying the bills — is operations.",
    minutes: 4,
    sections: [
      {
        heading: "Where they meet",
        body: [
          "A project may build a new product, improve a process, or shut something down. At those points, people and knowledge must transfer cleanly into (or out of) operations.",
          "A launch that has no owner for monitoring, on-call, and support is a project that abandoned operations.",
        ],
      },
    ],
    table: {
      caption: "Project vs operations",
      headers: ["", "Project", "Operations"],
      rows: [
        ["Time", "Temporary — start and end", "Continuous — never “done”"],
        ["Focus", "New features and capability", "Performance and reliability"],
        ["Success", "Hit the goal on time", "Value keeps arriving every day"],
      ],
    },
    remember: [
      "Projects create value. Operations protect value.",
      "Shipping is not the finish line. It is the start of running.",
    ],
    relatedScenario: "midnight-crash",
  },
  {
    slug: "software-ops",
    number: "09",
    title: "What “running software” really includes",
    oneSentence:
      "For engineers, operations is version control, testing, deployment, monitoring, and incident response — including holidays.",
    analogy:
      "Writing a play is not the same as putting it on stage every night, with lights, understudies, and a plan if someone gets sick.",
    minutes: 5,
    sections: [
      {
        heading: "Five everyday activities",
        body: [
          "Version control: branches, reviews, a history you can trust.",
          "Testing: automated checks so quality does not depend on one person’s memory.",
          "Deployment: CI/CD, releases, and a rollback plan if the release is bad.",
          "Monitoring: live health, performance, and alerts — before users complain.",
          "Incident response: detect, diagnose, fix, then write down what you learned.",
        ],
      },
      {
        heading: "How software is built in practice",
        body: [
          "The SDLC is the long loop: requirements, design, implementation, testing, deployment, maintenance.",
          "Waterfall does those steps in a strict line — useful when requirements are stable. Agile and Scrum do short sprints so you can change course. DevOps joins build and run so the people who ship also keep it alive.",
        ],
      },
      {
        heading: "Decisions at three heights",
        body: [
          "Strategic: long-term bets (build a new platform, enter a market).",
          "Tactical: medium-term (team size, process design, which tools).",
          "Operational: today (who is on-call, which bug ships in the hotfix).",
        ],
      },
    ],
    remember: [
      "Maintenance is part of the lifecycle, not an afterthought.",
      "If you cannot roll back, you are not ready to deploy.",
    ],
    relatedScenario: "works-on-my-machine",
  },
  {
    slug: "hardware-services",
    number: "10",
    title: "Hardware, services, and how the work differs",
    oneSentence:
      "Hardware is slow and physical. IT services are judged in front of the client. Both still rest on the same five pillars.",
    analogy:
      "Patching an app is like editing a document. Fixing a shipped device is like calling back every printed book. Serving a client is like cooking at their table — they watch.",
    minutes: 5,
    sections: [
      {
        heading: "Hardware operations",
        body: [
          "Focus: stable process, consistent quality, cost control.",
          "Daily work: production planning, quality checkpoints, inventory and suppliers.",
          "A software bug can be patched. A hardware defect may already be in a thousand homes.",
        ],
      },
      {
        heading: "IT services operations",
        body: [
          "Focus: keep promises, hit SLAs, deliver on the date.",
          "Daily work: assign engineers, balance load, escalate incidents.",
          "Client satisfaction is the scoreboard. Delay and quality issues are public to the person paying the invoice.",
        ],
      },
      {
        heading: "Risks to watch",
        body: [
          "Technical: the design will not scale, or a security hole is hiding.",
          "Market: customers want something else.",
          "Supply chain: a chip does not arrive (especially hardware).",
          "Mitigation is boring and valuable: tests, extra suppliers, a plan B, and watching the numbers.",
        ],
      },
    ],
    table: {
      caption: "Software vs hardware operations",
      headers: ["", "Software", "Hardware"],
      rows: [
        ["Cycles", "Short, iterative (Agile)", "Longer, more linear"],
        ["Flexibility", "Change the code", "Often means re-tooling"],
        ["Cost", "Mostly people", "Materials, factories, supply chain"],
      ],
    },
    remember: [
      "Pick the industry, then pick the failure you cannot afford.",
      "Silos between product, engineering, and operations are themselves an operations failure.",
    ],
    relatedScenario: "angry-client",
  },
];

export function getLesson(slug: string) {
  return lessons.find((l) => l.slug === slug);
}

export function lessonIndex(slug: string) {
  return lessons.findIndex((l) => l.slug === slug);
}
