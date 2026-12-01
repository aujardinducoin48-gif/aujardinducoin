import partage from "@/assets/partage.jpg.asset.json";

// Adresse publique actuelle du site. À remplacer par https://aujardinducoin.be une fois le domaine connecté.
export const SITE_URL = "https://aujardinducoin.lovable.app";
export const OG_IMAGE = `${SITE_URL}${partage.url}`;

export const BUSINESS = {
  name: "Au Jardin du Coin",
  phone: "0493 46 49 00",
  phoneIntl: "+32493464900",
  email: "aujardinducoin48@gmail.com",
  vat: "BE1024789855",
  towns: ["Lambermont", "Verviers", "Welkenraedt", "Dison", "Limbourg", "Baelen", "Henri-Chapelle", "Aubel", "Herve", "Eupen"],
};

export const FAQ = [
  { q: "Le devis est-il gratuit ?", a: "Oui. Le devis est gratuit et sans engagement. Vous pouvez le demander via le formulaire du site, par téléphone au 0493 46 49 00 ou sur WhatsApp." },
  { q: "Dans quelles communes intervenez-vous ?", a: "Je suis basé à Lambermont et j'interviens dans un rayon d'environ 20 km : Verviers, Welkenraedt, Dison, Limbourg, Baelen, Henri-Chapelle, Aubel, Herve et Eupen." },
  { q: "Combien coûte l'entretien d'un jardin ?", a: "Chaque jardin est différent : le prix dépend de la surface, de l'accès et du travail à faire. Je vous donne un prix clair dans le devis, avant de commencer." },
  { q: "À quelle fréquence faut-il tondre la pelouse ?", a: "En pleine pousse, au printemps, une tonte chaque semaine est souvent nécessaire. En été et en automne, toutes les une à deux semaines suffisent en général, selon la météo." },
  { q: "Quand faut-il scarifier une pelouse ?", a: "Les meilleurs moments sont le printemps (mars-avril) et la fin de l'été ou le début de l'automne (septembre), quand la pelouse a le temps de repousser avant les fortes chaleurs ou le froid." },
  { q: "Évacuez-vous les déchets verts ?", a: "Oui. Avec ma camionnette et ma remorque, j'évacue les tontes, les branches et les autres déchets verts après le chantier." },
];

export function businessJsonLd(services: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE_URL}/#entreprise`,
    name: BUSINESS.name,
    description: "Jardinier paysagiste indépendant à Lambermont : tonte, scarification, taille de haies, plantation, abattage et entretien de jardin.",
    url: `${SITE_URL}/`,
    image: OG_IMAGE,
    telephone: BUSINESS.phoneIntl,
    email: BUSINESS.email,
    vatID: BUSINESS.vat,
    address: { "@type": "PostalAddress", addressLocality: "Lambermont", postalCode: "4800", addressRegion: "Liège", addressCountry: "BE" },
    areaServed: BUSINESS.towns.map((name) => ({ "@type": "City", name })),
    priceRange: "Devis gratuit",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services de jardinage",
      itemListElement: services.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}