import { business, demo, domain, mapUrl } from "../config/business";

/** HairSalon é o subtipo de LocalBusiness mais próximo de barbearia. Só dados com fonte. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: business.name,
    description: business.intro,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: business.city,
      addressRegion: business.state,
      addressCountry: "BR",
    },
    hasMap: mapUrl,
    ...(business.phoneConfirmed ? { telephone: "+" + business.number } : {}),
    ...(business.instagram ? { sameAs: [business.instagram] } : {}),
    ...(business.hours.length
      ? {
          openingHoursSpecification: business.hours.map((item) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: item.days,
            opens: item.opens,
            closes: item.closes,
          })),
        }
      : {}),
    ...(demo ? {} : { url: domain, image: domain + "/images/og.jpg" }),
  };
}
