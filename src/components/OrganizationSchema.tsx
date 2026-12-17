import { SITE, whatsappLink } from "@/lib/constants";

// Rendered once in the root layout, so it's present on every page.
// Google needs absolute addresses for url and logo, so the live domain is the
// fallback when NEXT_PUBLIC_SITE_URL is not set.
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://zafayemedia.com").replace(/\/$/, "");

export default function OrganizationSchema() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE_URL,
    logo: `${SITE_URL}/logo-avatar.png`,
    email: SITE.email,
    telephone: `+${SITE.whatsappNumber}`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: SITE.email,
      telephone: `+${SITE.whatsappNumber}`,
      url: whatsappLink(),
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "East Setauket",
      addressRegion: "NY",
      postalCode: "11733",
      addressCountry: "US",
    },
    sameAs: ["https://instagram.com/zafaye.media", "https://www.facebook.com/zafaye.media"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
