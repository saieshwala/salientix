/**
 * Company-wide details. Change them here and they update everywhere:
 * header, footer, contact section, metadata, structured data and legal pages.
 */
export const siteConfig = {
  name: "Salientix",
  url: "https://www.salientix.com",
  email: "saiesh@salientix.com",

  location: {
    locality: "Pune",
    region: "Maharashtra",
    country: "India",
    countryCode: "IN",
  },

  /**
   * PLACEHOLDER: WhatsApp number.
   * Leave empty to keep the WhatsApp button hidden.
   * To switch it on, use the full number with country code, digits only,
   * for example "91XXXXXXXXXX".
   */
  whatsappNumber: "",

  social: {
    instagram: {
      label: "Salientix.ai",
      url: "https://www.instagram.com/salientix.ai",
    },
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/company/salientix/",
    },
  },

  seo: {
    title: "Salientix — AI Automation & Custom Web Systems",
    description:
      "Salientix builds AI automation, custom web systems, digital ordering, chatbots and healthcare and business workflows. Based in Pune, Maharashtra, India.",
    /** Keeps the existing Bing Webmaster Tools verification from the old site. */
    bingVerification: "98EF0146AE296EE32BE4D973F5B3B28F",
    /** Google Search Console code. Leave empty if you verify through DNS. */
    googleVerification: "",
  },
} as const;

/** Location as visitors see it. Region and country stay in the search engine data. */
export const locationLine = siteConfig.location.locality;

export const whatsappUrl = siteConfig.whatsappNumber
  ? `https://wa.me/${siteConfig.whatsappNumber}`
  : null;

/** Header and footer navigation. `id` must match a section id on the home page. */
export const navigation = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "sectors", label: "Sectors" },
  { id: "work", label: "Work" },
  { id: "process", label: "How we work" },
  { id: "contact", label: "Contact" },
] as const;
