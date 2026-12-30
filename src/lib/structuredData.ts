import { services } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";

const { name, url, email, location, seo, social } = siteConfig;

/** Only facts we can stand behind: no street address, phone, ratings or registration numbers. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${url}/#organization`,
      name,
      url: `${url}/`,
      email,
      description: seo.description,
      logo: `${url}/brand/salientix-mark-512.png`,
      image: `${url}/opengraph-image.png`,
      address: {
        "@type": "PostalAddress",
        addressLocality: location.locality,
        addressRegion: location.region,
        addressCountry: location.countryCode,
      },
      areaServed: { "@type": "Country", name: location.country },
      sameAs: [social.instagram.url, social.linkedin.url],
      knowsAbout: services.map((service) => service.name),
    },
    {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      name,
      url: `${url}/`,
      inLanguage: "en-IN",
      publisher: { "@id": `${url}/#organization` },
    },
  ],
};
