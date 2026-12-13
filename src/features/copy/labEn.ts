export const labEn = {
  title: "The Decision Lab",
  episode: "Episode 01 — The AI Productivity Paradox",
  headline: "Your developers are twice as fast. Why are your customers waiting longer?",
  subtitle: "Three decisions. One engineering organization. Explore what happens when AI accelerates development faster than the organization can adapt.",
  note: "Fictional scenario and metrics · 2–3 minutes",
  start: "Start episode", restart: "Restart", previous: "Previous", next: "Next", finish: "See my decisions",
  reveal: "Explore consequences", result: "What could follow", summary: "Your decisions",
  labels: ["What you prioritized", "What may improve", "Risks that remain", "What you may have overlooked"],
  metrics: ["Development time per task", "Pull requests", "Wait for code review", "Wait for QA", "End-to-end lead time", "Customer-facing features delivered", "Production defects"],
  quote: "“We invested in AI to deliver faster. Why are our customers waiting longer?” — CEO",
  rounds: [
    {
      title: "The productivity paradox",
      context: "You lead Product & Technology at an enterprise software company. Six months into using AI coding agents, these are the changes. You cannot add headcount.",
      prompt: "Where do you intervene first?",
      choices: [
        ["Expand AI adoption across engineering.", "Broader access could speed up routine changes.", "Training takes time and more submissions may overwhelm reviewers.", "Which work actually benefits from an agent?"],
        ["Set engineering standards and run AI-assisted checks before review.", "Reviewers could spend less time on repeat mistakes.", "Writing and tuning checks slows delivery initially. A compliant change can still solve the wrong problem.", "Who investigates false alarms and missed defects?"],
        ["Move engineers to the review and testing queues.", "Finished work could reach customers sooner.", "Feature work slows and the queues may refill when engineers return.", "What keeps sending work back for another review?"],
        ["Limit work in progress and trace delivery from request to release.", "Following a few features can expose hidden waits and handoffs.", "New starts slip. Analysis alone cannot clear the backlog.", "Which customer commitments cannot wait for the investigation?"]
      ]
    },
    {
      title: "Quality under pressure",
      context: "Many defects and revisions trace back to misunderstood requirements, missed edge cases and inconsistent implementation choices. QA keeps rediscovering problems from earlier releases.",
      prompt: "What would you change? Choose one or two.",
      choices: [
        ["Tighten final QA gates.", "A release check could catch serious defects before customers do.", "Late fixes are expensive and the test queue may grow.", "Which failures should actually block release?"],
        ["Turn QA knowledge into reusable AI-assisted checks in developer workflows.", "Developers could catch familiar mistakes while coding.", "Teams need training and someone must maintain the checks as the product changes.", "How will testers flag advice that has gone stale?"],
        ["Bring QA into discovery, interactive prototypes and acceptance criteria.", "Testing assumptions in a prototype can uncover missing requirements early.", "Discovery takes more time and draws testers away from current releases.", "Who checks that the implementation still matches the prototype?"],
        ["Automate more regression tests.", "Repeatable tests can catch the return of known faults.", "Building a reliable suite takes time and flaky tests can erode trust.", "Which new behavior lies outside the existing suite?"]
      ]
    },
    {
      title: "Innovation vs stability",
      context: "A small team used a new AI-assisted approach to prototype a replacement frontend. Early customer feedback is promising. Active customers depend on the current product, critical commitments are due and engineering capacity is limited.",
      prompt: "How do you proceed?",
      choices: [
        ["Integrate the experimental frontend immediately.", "Customers could use the improvements sooner and give feedback in production.", "Prototype shortcuts become technical debt. Migration failures put current customers and commitments at risk.", "Can customers return to the existing interface safely?"],
        ["Keep the work separate until the replacement is complete.", "The team can explore a coherent design while protecting current users.", "Maintaining two interfaces duplicates work and delays integration feedback.", "How far might the two products diverge before migration?"],
        ["Run a separate experiment track with explicit criteria for roadmap transfer.", "A validated workflow could move into the roadmap once customer testing, compatibility and support ownership are clear.", "Parallel work consumes capacity and handoffs can slow adoption.", "What evidence would justify stopping the experiment?"],
        ["Pause experiments until delivery stabilizes.", "Engineers can focus on reliability and current commitments.", "The team loses learning time and promising feedback may go stale.", "What would trigger a return to the prototype?"]
      ]
    }
  ],
  branches: [
    "More engineers now use agents. Reviewers see similar errors across teams.",
    "Your checks cover coding conventions. Reviewers still disagree about expected behavior.",
    "Engineers helping QA notice that the same issues keep reopening.",
    "Tracing work reveals that several changes travel back and forth between development and QA."
  ],
  pairs: {
    "01": "Use release failures to update developer checks. Reserve the final gate for risks those checks miss.",
    "02": "Early and final reviews compete for the same testers. Decide which changes warrant both.",
    "03": "Automated results can inform release decisions. A flaky test could also hold an entire release.",
    "12": "Turn examples from discovery into developer checks. Budget time to revise them when requirements change.",
    "13": "Use developer guidance for likely mistakes and regression tests for observable behavior. Keep the two in sync.",
    "23": "Turn acceptance examples into regression tests. Decide who maintains them when the workflow changes."
  },
  adoption: "Allow time for training, maintenance and adoption. Which existing work will you defer?",
  perspective: "My perspective",
  paragraphs: [
    "When we brought AI deeper into engineering, productivity didn’t improve overnight. We first had to agree on engineering policies that made AI-assisted changes consistent and easier to review.",
    "As development sped up, quality became a constraint. We involved QA in prototypes and early validation, then turned lessons from previous test cycles into reusable AI-assisted engineering workflows.",
    "We also made room for experiments alongside stable product development. Promising ideas could mature before we committed to delivering them more broadly.",
    "I see AI adoption as a question of organizational design as much as a technology investment."
  ],
  closing: "When AI accelerates one part of an organization, leadership must rethink the entire system."
} as const;
