import { sectors } from "./sectors";
import { services } from "./services";
import { workItems } from "./work";

export const contact = {
  title: "Let’s build something useful.",
  intro:
    "Tell us what is slow, repetitive or confusing today. You do not need a specification, just the problem in your own words.",
};

/** Optional budget choices in the contact form. Edit freely. */
export const budgetOptions = [
  "Not sure yet",
  "Under ₹50,000",
  "₹50,000 to ₹2 lakh",
  "₹2 lakh to ₹5 lakh",
  "Above ₹5 lakh",
];

export const sectorOptions = [
  ...sectors.map((s) => ({ value: s.id, label: s.name })),
  { value: "other", label: "Something else" },
];

/** Buttons across the site pre-select one of these topics. */
export const topicGroups = [
  {
    label: "General",
    options: [
      { value: "general", label: "General enquiry" },
      { value: "quote", label: "Get a quote" },
      { value: "workflow", label: "Discuss our workflow" },
      { value: "clinic-pilot", label: "SwasthyaLink clinic pilot" },
    ],
  },
  { label: "Services", options: services.map((s) => ({ value: s.id, label: s.name })) },
  {
    label: "Something similar to",
    options: workItems.map((w) => ({ value: `similar-${w.id}`, label: `Similar to ${w.title}` })),
  },
];

export const allTopics = topicGroups.flatMap((g) => g.options);
