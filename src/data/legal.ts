import { locationLine, siteConfig } from "./siteConfig";

/**
 * STARTER TEXT. It describes what this website does today and is not legal advice.
 * Please review it (ideally with a professional) before launch, and add your
 * registered business details if you want them shown.
 */
type LegalPage = {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const privacyPolicy: LegalPage = {
  title: "Privacy Policy",
  description: "How Salientix handles the information you share through this website.",
  updated: "30 December 2026",
  intro: `This page explains what happens to the information you share with ${siteConfig.name} through this website. It covers this website only. Any system we build for a client has its own terms and privacy arrangements.`,
  sections: [
    {
      heading: "What we collect",
      paragraphs: [
        "If you use the contact form, we receive what you type into it: your name, business or organisation, email address, sector, enquiry topic and message, plus your phone number and budget range if you choose to add them.",
        "If you email us directly, we receive your email address and whatever you include in the message.",
        "Please do not send medical records or other sensitive personal information through the contact form.",
      ],
    },
    {
      heading: "How we use it",
      paragraphs: [
        "We use your details to reply to you, understand your requirement and prepare a proposal if you ask for one. We do not sell your information, and we do not add you to a mailing list without asking.",
      ],
    },
    {
      heading: "Services that process it",
      paragraphs: [
        "This website runs on a hosting provider, and contact form messages are delivered through an email service. These providers process data on our behalf so that the site and the form can work. Hosting providers may keep standard technical logs, such as IP addresses, for security.",
      ],
    },
    {
      heading: "Cookies and analytics",
      paragraphs: [
        "This website does not set advertising cookies and does not currently use analytics cookies. If that changes, we will update this page first.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "We keep enquiries for as long as we need them to respond and to maintain a record of our discussions. You can ask us to delete yours sooner.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [
        `You can ask what information we hold about you, ask us to correct it or ask us to delete it. Write to ${siteConfig.email}.`,
      ],
    },
  ],
};

export const terms: LegalPage = {
  title: "Terms of Use",
  description: "The basic terms for using the Salientix website.",
  updated: "30 December 2026",
  intro: `These terms apply to your use of this website. Project work is covered by a separate written agreement between you and ${siteConfig.name}.`,
  sections: [
    {
      heading: "About the information here",
      paragraphs: [
        "We try to keep this website accurate and current. It gives general information about our work and is not a binding offer. Scope, price and timelines are confirmed in writing for each project.",
      ],
    },
    {
      heading: "Illustrations and product status",
      paragraphs: [
        "Interface visuals on this website are illustrations and may differ from the actual product. Each work item carries a status label. SwasthyaLink is in development and is not available as a deployed medical product.",
      ],
    },
    {
      heading: "Not medical advice",
      paragraphs: [
        "Nothing on this website is medical advice. Please speak to a qualified doctor about any health concern.",
      ],
    },
    {
      heading: "Our content",
      paragraphs: [
        `The text, design and graphics on this website belong to ${siteConfig.name} unless stated otherwise. Please ask before you reuse them.`,
      ],
    },
    {
      heading: "Links to other websites",
      paragraphs: [
        "We may link to websites we do not control, such as Instagram. Their own terms and privacy policies apply there.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        `${siteConfig.name} is based in ${locationLine}. For questions about these terms, write to ${siteConfig.email}.`,
      ],
    },
  ],
};
