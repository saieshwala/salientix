import type { IconName } from "@/components/Icon";

export type Sector = {
  /** Used to pre-select the sector in the contact form. Keep it unique. */
  id: string;
  icon: IconName;
  name: string;
  audience: string;
  summary: string;
  problems: string[];
  systems: string[];
  related: string;
  /** Ids from work.ts. Visitors can jump straight to these. */
  relatedWorkIds: string[];
};

export const sectors: Sector[] = [
  {
    id: "healthcare",
    icon: "stethoscope",
    name: "Healthcare",
    audience: "Clinics, hospitals, pharmacies and diagnostic labs",
    summary: "Less chaos at the front desk, and a doctor who is prepared before the patient walks in.",
    problems: [
      "Appointment chaos at the front desk",
      "Patients repeating their history every visit",
      "Receptionists handling calls, queues and files at once",
      "Prescriptions and reports that never meet",
      "Poor follow-up after the visit",
    ],
    systems: [
      "Patient intake",
      "Appointment priority",
      "Doctor pre-visit summary",
      "Pharmacy queue",
      "Lab report flow",
      "Reminders",
      "Consent-based sharing",
    ],
    related: "SwasthyaLink by Salientix, our own product, in development",
    relatedWorkIds: ["swasthyalink"],
  },
  {
    id: "food",
    icon: "utensils",
    name: "Food, cafés and restaurants",
    audience: "Cafés, restaurants and quick-service counters",
    summary: "Orders go straight from the table to the kitchen, in the guest’s own words.",
    problems: [
      "Guests waiting for someone to take the order",
      "Mistakes between the table and the kitchen",
      "Confusion in the kitchen at rush hour",
      "Slow service and slow table turnover",
    ],
    systems: [
      "QR table ordering",
      "Live kitchen tracking",
      "Menu and combo management",
      "Admin panel",
      "Order status for guests",
    ],
    related: "CafeQ System",
    relatedWorkIds: ["cafeq"],
  },
  {
    id: "ecommerce",
    icon: "bag",
    name: "E-commerce and retail",
    audience: "Online sellers, D2C brands and retail shops",
    summary: "Shoppers get an answer while they are still interested, and your team gets the lead.",
    problems: [
      "Product questions left unanswered",
      "Visitors who leave without a trace",
      "Follow-ups done by hand, or not at all",
    ],
    systems: [
      "AI seller chatbot",
      "Product recommendation",
      "Lead capture",
      "Website assistant",
      "Follow-up automation",
    ],
    related: "Chat With Seller and AI Website Assistant",
    relatedWorkIds: ["chat-with-seller", "ai-website-assistant"],
  },
  {
    id: "real-estate",
    icon: "building",
    name: "Real estate and property",
    audience: "Developers, builders and property sales teams",
    summary: "Buyers understand the building before the site visit, so sales conversations start further ahead.",
    problems: [
      "Brochures and photos that do not explain the project",
      "Sales teams repeating the same explanation to every buyer",
    ],
    systems: [
      "Interactive project viewing pages",
      "Floor-wise exploration",
      "Clickable plans and rooms",
      "Visual walkthrough journeys",
      "Enquiry capture",
    ],
    related: "Interactive viewing experience for a mixed-use commercial project in Phaltan",
    relatedWorkIds: ["real-estate-viewer"],
  },
  {
    id: "education",
    icon: "graduation",
    name: "Education and institutions",
    audience: "Schools, colleges, trusts and training institutes",
    summary: "A website and enquiry system that stays accurate, because your own staff can keep it that way.",
    problems: [
      "Outdated websites",
      "Enquiries handled by hand",
      "Information scattered across notices and messages",
      "Systems that stop working when nobody maintains them",
    ],
    systems: [
      "Institution websites",
      "Enquiry and admission flows",
      "Admin dashboards",
      "Notice and information systems",
      "Maintainable web platforms",
    ],
    related: "Website and digital system work for a school",
    relatedWorkIds: ["school-platform"],
  },
  {
    id: "operations",
    icon: "chart",
    name: "Growing businesses and operations",
    audience: "Service companies, distributors and multi-person teams",
    summary: "Customers, orders, tasks and follow-ups in one view that everyone trusts.",
    problems: [
      "The same manual work repeated every day",
      "Spreadsheets and messages scattered across people",
      "No single view of customers, orders, tasks or follow-ups",
    ],
    systems: [
      "Custom dashboards",
      "Portals",
      "Booking systems",
      "Internal tools",
      "Automation",
      "AI assistants built around your workflow",
    ],
    related: "Custom automation and web systems",
    relatedWorkIds: ["custom-systems"],
  },
];
