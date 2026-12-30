import type { IconName } from "@/components/Icon";

export type Service = {
  /** Used in links and to pre-select the contact form. Keep it unique. */
  id: string;
  icon: IconName;
  name: string;
  outcome: string;
  capabilities: [string, string, string];
  bestFor: string;
};

export const services: Service[] = [
  {
    id: "ai-automation",
    icon: "workflow",
    name: "AI Automation",
    outcome: "Hand over the repetitive work and keep the decisions.",
    capabilities: [
      "Follow-ups, reminders and notifications that go out on time",
      "Data entry and document flows without the copy-paste",
      "Human approval steps wherever a decision matters",
    ],
    bestFor: "Teams losing hours each week to the same manual tasks",
  },
  {
    id: "custom-web-systems",
    icon: "dashboard",
    name: "Custom Web Systems",
    outcome: "One place to run the work, instead of five spreadsheets.",
    capabilities: [
      "Dashboards, admin panels and customer portals",
      "Booking systems and internal tools",
      "Role-based access, so each person sees what they need",
    ],
    bestFor: "Growing companies that have outgrown sheets and chat groups",
  },
  {
    id: "digital-ordering",
    icon: "qr",
    name: "Digital Ordering Systems",
    outcome: "Guests order from the table. The kitchen sees it at once.",
    capabilities: [
      "QR table ordering without waiting for staff",
      "Live kitchen order tracking",
      "Menu, combo and admin controls you manage yourself",
    ],
    bestFor: "Cafés, restaurants and food counters",
  },
  {
    id: "chatbots",
    icon: "messages",
    name: "AI Chatbots and Website Assistants",
    outcome: "Visitors get an answer even when your team is offline.",
    capabilities: [
      "Answers to common customer questions",
      "Product recommendations and visitor guidance",
      "Lead capture, passed to your team for follow-up",
    ],
    bestFor: "Online sellers and service businesses",
  },
  {
    id: "healthcare-workflows",
    icon: "heartPulse",
    name: "Healthcare Workflow Systems",
    outcome: "Patient, doctor, reception, pharmacy and lab on one flow.",
    capabilities: [
      "Appointment requests, priority queues and pre-visit summaries",
      "Prescriptions, lab reports and reminders",
      "Data sharing that the patient controls",
    ],
    bestFor: "Clinics, hospitals, pharmacies and diagnostic labs",
  },
  {
    id: "interactive-experiences",
    icon: "pointer",
    name: "Interactive Digital Experiences",
    outcome: "Let people explore it, not just read about it.",
    capabilities: [
      "Real-estate viewing pages with floor and plan exploration",
      "Visual product journeys",
      "Launch pages and motion-led brand experiences",
    ],
    bestFor: "Property developers, product launches and brands",
  },
  {
    id: "automation-consulting",
    icon: "compass",
    name: "Business Automation Consulting",
    outcome: "Know what to fix first, before you spend on software.",
    capabilities: [
      "A study of your current manual process",
      "Where time and money are leaking, and why",
      "A practical roadmap before any building starts",
    ],
    bestFor: "Owners who know something is slow but not where to start",
  },
];
