export const workCategories = [
  "Healthcare",
  "Food Tech",
  "E-commerce",
  "Real Estate",
  "Education",
  "Automation",
] as const;

export type WorkCategory = (typeof workCategories)[number];

/** Only use "Live" when real customers are using it. */
export type WorkStatus = "Live" | "Built" | "In development" | "Concept";

/** Code-drawn illustrations. See components/work/WorkVisual.tsx. */
export type WorkVisualId =
  | "swasthyalink"
  | "cafeq"
  | "chat"
  | "assistant"
  | "building"
  | "school"
  | "systems";

export type WorkItem = {
  id: string;
  title: string;
  /** Shown on the card. */
  categoryLabel: string;
  /** Which filters the item appears under. */
  categories: WorkCategory[];
  status: WorkStatus;
  problem: string;
  built: [string, string, string];
  tags: string[];
  /** Drawn in code. Used until `image` is set. */
  visual: WorkVisualId;
  /**
   * SCREENSHOT SLOT. Put the file in /public/work and set, for example:
   * image: { src: "/work/cafeq.webp", alt: "CafeQ kitchen order board" }
   * Best size: 1600 x 1000 px (16:10).
   */
  image: { src: string; alt: string } | null;
};

export const workItems: WorkItem[] = [
  {
    id: "swasthyalink",
    title: "SwasthyaLink by Salientix",
    categoryLabel: "Healthcare",
    categories: ["Healthcare"],
    status: "In development",
    problem:
      "Patients repeat their history at every desk, while reception, doctor, pharmacy and lab each work from separate records.",
    built: [
      "Separate experiences for patient, doctor, reception, pharmacy and labs",
      "Onboarding by voice or text in the patient’s language, with an adaptive 10-question health profile",
      "Pre-visit summaries for doctors, and data sharing that patients control",
    ],
    tags: ["AI workflow", "Role-based access", "Voice and text input", "Responsive web app"],
    visual: "swasthyalink",
    image: null, // slot: /public/work/swasthyalink.webp
  },
  {
    id: "cafeq",
    title: "CafeQ System",
    categoryLabel: "Food Tech",
    categories: ["Food Tech"],
    status: "Built",
    problem: "Guests wait to be noticed, and orders get lost between the table and the kitchen.",
    built: [
      "QR ordering from the table, without waiting for staff",
      "Live kitchen board that tracks each order",
      "Admin panel for the menu and combos",
    ],
    tags: ["QR ordering", "Real-time updates", "Admin dashboard"],
    visual: "cafeq",
    image: null, // slot: /public/work/cafeq.webp
  },
  {
    id: "chat-with-seller",
    title: "Chat With Seller",
    categoryLabel: "E-commerce AI",
    categories: ["E-commerce"],
    status: "Built",
    problem: "Shoppers leave when a product question goes unanswered, usually after the seller has gone home.",
    built: [
      "Chatbot that answers product questions",
      "Suggestions for suitable products",
      "Customer support while the seller is offline",
    ],
    tags: ["AI chatbot", "Product recommendation", "Customer support"],
    visual: "chat",
    image: null, // slot: /public/work/chat-with-seller.webp
  },
  {
    id: "ai-website-assistant",
    title: "AI Website Assistant",
    categoryLabel: "Automation and lead generation",
    categories: ["Automation", "E-commerce"],
    status: "Built",
    problem: "Visitors cannot find what they need, and the business never learns that they came.",
    built: [
      "Assistant that guides visitors to the right page",
      "Answers to common queries",
      "Automatic lead capture for follow-up",
    ],
    tags: ["AI assistant", "Lead capture", "Follow-up workflow"],
    visual: "assistant",
    image: null, // slot: /public/work/ai-website-assistant.webp
  },
  {
    id: "real-estate-viewer",
    title: "Interactive Real Estate Viewing Experience",
    categoryLabel: "Real Estate",
    categories: ["Real Estate"],
    status: "Built",
    problem: "A mixed-use commercial building is hard to understand from static images and a brochure.",
    built: [
      "Exterior and floor-by-floor exploration",
      "Shops, offices, lodging, hotel, banquet and rooftop areas",
      "Plans that open room by room",
    ],
    tags: ["Interactive floors", "Clickable plans", "Responsive web app"],
    visual: "building",
    image: null, // slot: /public/work/real-estate-viewer.webp
  },
  {
    id: "school-platform",
    title: "School Digital Platform",
    categoryLabel: "Education",
    categories: ["Education"],
    status: "Built",
    problem: "Parents cannot find current information, and the school cannot easily keep its site up to date.",
    built: [
      "Website organised around what parents look for",
      "Structure that staff can maintain",
      "Reliable online presence for the school",
    ],
    tags: ["Institution website", "Easy to maintain", "Responsive design"],
    visual: "school",
    image: null, // slot: /public/work/school-platform.webp
  },
  {
    id: "custom-systems",
    title: "Custom Automation and Web Systems",
    categoryLabel: "Business operations",
    categories: ["Automation"],
    status: "Built",
    problem: "Generic software makes the business change its process to suit the template.",
    built: [
      "Dashboards and portals shaped around the real process",
      "Booking and internal systems",
      "Automation between the steps people used to do by hand",
    ],
    tags: ["Admin dashboard", "Role-based access", "Workflow automation"],
    visual: "systems",
    image: null, // slot: /public/work/custom-systems.webp
  },
];
