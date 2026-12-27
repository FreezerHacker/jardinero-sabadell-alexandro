import { absoluteUrl, mapsUrl, site } from "./site";
import { services } from "./services";

export const businessId = `${site.domain}/#negocio`;

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": businessId,
  name: site.name,
  description: "Jardinero en Sabadell: mantenimiento, diseño, poda, césped artificial, riego y desbroce.",
  url: site.domain,
  logo: absoluteUrl("/logo.svg"),
  image: absoluteUrl("/opengraph-image"),
  telephone: site.phoneE164,
  email: site.email,
  hasMap: mapsUrl,
  areaServed: { "@type": "City", name: site.city },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
    addressLocality: site.address.locality,
    addressRegion: site.province,
    addressCountry: "ES",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: site.openDays,
    opens: site.opens,
    closes: site.closes,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de jardinería",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(`/servicios/${s.slug}`) },
    })),
  },
};
