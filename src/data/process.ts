export const processIntro = {
  title: "We understand the work before we write the software",
  text: "Software goes wrong when nobody has watched how the job is really done. So that is where we begin.",
  timelineNote: "Timelines depend on scope. We confirm yours after discovery.",
};

export type ProcessStep = {
  title: string;
  text: string;
  /** What the client has in hand when the step ends. */
  outcome: string;
};

export const processSteps: ProcessStep[] = [
  {
    title: "Understand the problem",
    text: "We study how your work happens today: who does what, where time is wasted, where customers wait, where information gets lost and what result you want.",
    outcome: "A shared picture of the real workflow",
  },
  {
    title: "Design the system",
    text: "We map the user journeys, roles, screens, data flow and automation points. You see the proposed flow before heavy development starts.",
    outcome: "A flow you can question and change",
  },
  {
    title: "Build in stages",
    text: "We build the core system first, then add features in priority order. You get regular progress updates and can test real flows early.",
    outcome: "A working core you can try",
  },
  {
    title: "Test with real use",
    text: "We test on mobile, tablet and laptop. We check edge cases, permissions, loading speed and whether your team can use it without confusion.",
    outcome: "A system your team can operate",
  },
  {
    title: "Launch and train",
    text: "We deploy the system, connect the domain, set up basic analytics and SEO where needed, and show your team how to use and manage it.",
    outcome: "A live system and a trained team",
  },
  {
    title: "Support and improve",
    text: "After launch, we fix issues, monitor what is working and improve the system based on real usage instead of guesswork.",
    outcome: "Improvements based on evidence",
  },
];

export const principles = [
  "Built around your workflow, not a generic template",
  "Human control where decisions matter",
  "Clear communication, no unnecessary jargon",
  "Transparent scope and pricing before building",
  "No lock-in: your data and system stay understandable",
  "Privacy and role-based access from the start",
];
