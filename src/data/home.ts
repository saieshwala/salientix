/** Copy for the hero, capability strip, "Why Salientix", SwasthyaLink and pricing sections. */
import type { IconName } from "@/components/Icon";

export const hero = {
  eyebrow: "Engineering Intelligent Systems for Scalable Growth",
  headline: "We build systems that work while you grow.",
  subheadline:
    "Salientix designs AI automation, custom web platforms and connected digital workflows for healthcare, food businesses, e-commerce, real estate, education and growing companies. Practical systems, built around how your team actually works.",
  primaryCta: "Start a conversation",
  secondaryCta: "Explore our work",
  trustLine:
    "Based in Pune. Working with businesses and institutions across India.",
};

export type FlowScenario = {
  id: string;
  label: string;
  /** Always four steps: request → AI/workflow → team dashboard → result. */
  steps: { role: string; title: string; detail: string; icon: IconName }[];
};

/** Example flows for the animated hero diagram. These are illustrations, not client data. */
export const flowScenarios: FlowScenario[] = [
  {
    id: "clinic",
    label: "Clinic",
    steps: [
      { role: "Patient", title: "Requests a visit", detail: "By voice or text", icon: "user" },
      { role: "AI workflow", title: "Prepares a summary", detail: "Sets a priority", icon: "workflow" },
      { role: "Clinic team", title: "Confirms the slot", detail: "People decide", icon: "dashboard" },
      { role: "Result", title: "Doctor is ready", detail: "Before the visit", icon: "circleCheck" },
    ],
  },
  {
    id: "cafe",
    label: "Café",
    steps: [
      { role: "Guest", title: "Scans the table QR", detail: "Picks from the menu", icon: "qr" },
      { role: "Workflow", title: "Routes the order", detail: "Table and items", icon: "workflow" },
      { role: "Kitchen", title: "Accepts and cooks", detail: "Live order board", icon: "dashboard" },
      { role: "Result", title: "Served sooner", detail: "Guest sees status", icon: "circleCheck" },
    ],
  },
  {
    id: "store",
    label: "Online store",
    steps: [
      { role: "Shopper", title: "Asks a question", detail: "Even after hours", icon: "message" },
      { role: "AI assistant", title: "Answers, suggests", detail: "From your catalogue", icon: "workflow" },
      { role: "Sales team", title: "Reviews the lead", detail: "Full chat history", icon: "dashboard" },
      { role: "Result", title: "Follow-up is set", detail: "No lead forgotten", icon: "circleCheck" },
    ],
  },
];

export const capabilities = [
  "AI Automation",
  "Custom Web Apps",
  "Digital Ordering",
  "Chatbots",
  "Dashboards",
  "Healthcare Workflows",
  "Interactive Experiences",
];

export const whySalientix = {
  title: "Why build with Salientix",
  intro:
    "You get a system your people will open every day, and a team that explains what it is building and why.",
  points: [
    {
      title: "Built around your workflow",
      text: "We start from how your team works today. The software follows that, not the other way round.",
    },
    {
      title: "Practical AI, human control",
      text: "AI handles the repetitive part. Your people approve anything that carries a real decision.",
    },
    {
      title: "Fully custom, not template-forced",
      text: "Screens, roles and rules are designed for you, so there are no unused modules to work around.",
    },
    {
      title: "Responsive on phone, tablet and laptop",
      text: "The counter, the site visit and the office use different devices. Your system works on all of them.",
    },
    {
      title: "Clear communication",
      text: "You see progress regularly, in plain language, and you know what comes next.",
    },
    {
      title: "Support after launch",
      text: "We stay available to fix issues and improve the system as real usage shows what matters.",
    },
  ],
};

export const swasthyaLink = {
  name: "SwasthyaLink",
  status: "In development" as const,
  tagline: "Doctors digital. Patients connected.",
  intro:
    "SwasthyaLink is our own healthcare product. It gives patients, reception, doctors, pharmacies and labs separate screens that share one connected flow, so a patient does not have to repeat their history at every desk.",
  journey: [
    {
      role: "Patient",
      icon: "user",
      text: "Chooses a language, speaks or types, and answers a short adaptive health questionnaire.",
    },
    {
      role: "Receptionist",
      icon: "clipboard",
      text: "Receives the appointment request with its priority already marked.",
    },
    {
      role: "Doctor",
      icon: "stethoscope",
      text: "Reads a pre-visit summary, examines the patient and makes the decision.",
    },
    {
      role: "Pharmacy and labs",
      icon: "flask",
      text: "Get the prescription or test request directly, without a paper relay.",
    },
    {
      role: "Reminders and reports",
      icon: "bell",
      text: "Reach the patient. Lab reports go to the patient and the doctor.",
    },
  ] satisfies { role: string; icon: IconName; text: string }[],
  safeguards: [
    {
      title: "The doctor decides",
      text: "AI never suggests medicine directly to patients. The doctor makes the final medical decision.",
    },
    {
      title: "The patient controls access",
      text: "Patients choose who can see their health data, and for how long.",
    },
  ],
  pilotNote:
    "SwasthyaLink is still in development and is not yet deployed in clinics. We are open to pilot conversations with clinics, hospitals, pharmacies and labs that want to help shape it.",
  cta: "Discuss a clinic pilot",
};

export const pricing = {
  title: "Pricing follows the problem, not a package",
  intro:
    "A café ordering system and a hospital workflow are different jobs. We scope yours first, then put a clear number on it.",
  points: [
    { title: "Free initial discussion", text: "Tell us what is slowing you down. The first conversation costs nothing." },
    { title: "Tailored to scope", text: "You pay for the system you need, built in the order that matters to you." },
    { title: "Clear quote before we build", text: "Once we understand the problem, you get the scope and the price in writing." },
    { title: "No hidden lock-in", text: "Your data and your system stay understandable, so you are never stuck with us." },
  ],
  cta: "Get a quote",
};
