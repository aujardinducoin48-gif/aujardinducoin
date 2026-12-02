import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/hero.jpg";

const PHOTOS = Object.entries(
  import.meta.glob("@/assets/photos/*.jpg", { eager: true, import: "default" }) as Record<string, string>,
)
  .filter(([path]) => !/photo-(11|21)\.jpg$/.test(path))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

const AVANT_APRES = [
  { titre: "Parterre devant la maison", avant: "photo-19", apres: "photo-04" },
  { titre: "Pelouse du jardin", avant: "photo-06", apres: "photo-22" },
  { titre: "Massif au pied du mur", avant: "photo-10", apres: "photo-01" },
  { titre: "Arbre et cour", avant: "photo-17", apres: "photo-08" },
] as const;

const PHOTO_BY_NAME = Object.fromEntries(
  Object.entries(
    import.meta.glob("@/assets/photos/*.jpg", { eager: true, import: "default" }) as Record<string, string>,
  ).map(([path, src]) => [path.split("/").pop()!.replace(".jpg", ""), src]),
) as Record<string, string>;

const PHONE = "0493 46 49 00";
const TEL = "+32493464900";
const EMAIL = "aujardinducoin48@gmail.com";

const TITLE = "Jardinier à Welkenraedt | Au Jardin du Coin";
const DESC =
  "Votre jardinier à Welkenraedt : tonte, taille de haies, débroussaillage et petit élagage. Devis gratuit. Appelez le 0493 46 49 00.";

const SERVICES = [
  ["Tonte et entretien régulier", "Une pelouse nette toute la saison, avec des passages réguliers selon vos besoins."],
  ["Taille de haies et d'arbustes", "Des haies droites et des arbustes bien formés, déchets évacués."],
  ["Scarification de pelouse", "Retrait de la mousse et du feutre pour une pelouse plus dense."],
  ["Débroussaillage et broyage", "Remise en état des terrains envahis, broyage des branches sur place."],
  ["Abattage et élagage", "Petits abattages et élagages réalisés en toute sécurité."],
  ["Plantation", "Haies, arbres et massifs choisis pour votre sol et votre exposition."],
  ["Désherbage et terrasses", "Désherbage des allées et nettoyage haute pression des terrasses."],
  ["Robots tondeuses", "Installation, câblage et réglage de votre robot tondeuse."],
] as const;

const FAQ = [
  ["Combien coûte un jardinier à Welkenraedt ?", "Le devis est gratuit et sans engagement. Je me déplace, j'évalue votre jardin et je vous remets un prix clair."],
  ["Intervenez-vous en dehors de Welkenraedt ?", "Oui, dans un rayon d'environ 20 km autour de Lambermont."],
  ["Quand faut-il tailler ses haies ?", "En général en fin d'hiver et en été, en dehors de la période de nidification des oiseaux."],
  ["Évacuez-vous les déchets verts ?", "Oui. Tout est enlevé après l'intervention."],
] as const;

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export const Route = createFileRoute("/jardinier-welkenraedt")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aujardinducoin.be/jardinier-welkenraedt" },
    ],
    links: [{ rel: "canonical", href: "https://aujardinducoin.be/jardinier-welkenraedt" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(SCHEMA) }],
  }),
  component: JardinierWelkenraedt,
});

function BeforeAfter({ avant, apres, alt }: { avant: string; apres: string; alt: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-xl md:aspect-[16/10]">
      <img src={apres} alt={`${alt} : après`} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      <img
        src={avant}
        alt={`${alt} : avant`}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }} />
      <span className="pointer-events-none absolute left-2 top-2 rounded bg-black/60 px-2 py-1 text-xs font-semibold text-white">Avant</span>
      <span className="pointer-events-none absolute right-2 top-2 rounded bg-black/60 px-2 py-1 text-xs font-semibold text-white">Après</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Faire glisser pour comparer avant et après : ${alt}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}

function JardinierWelkenraedt() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b px-5 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link to="/" className="font-semibold">Au Jardin du Coin</Link>
          <a href={`tel:${TEL}`} className="text-sm font-medium">{PHONE}</a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-4xl leading-tight md:text-5xl">
          Jardinier à Welkenraedt : entretien et aménagement de votre jardin
        </h1>

        <img
          src={hero}
          alt="Jardin entretenu à Welkenraedt par Au Jardin du Coin"
          width={1920}
          height={1088}
          className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover shadow-soft"
        />

        <p className="mt-6 text-lg opacity-90">
          Au Jardin du Coin est un jardinier paysagiste indépendant basé à Lambermont. J'interviens à Welkenraedt
          et dans les villages alentour, dans un rayon d'environ 20 km. Pelouse, haies, massifs ou terrasse : je
          m'occupe de votre extérieur comme s'il était le mien.
        </p>

        <h2 className="mt-12 text-2xl">Avant / après</h2>
        <div className="mt-6 space-y-10">
          {AVANT_APRES.map((p) => (
            <figure key={p.titre}>
              <figcaption className="mb-3 font-semibold">{p.titre}</figcaption>
              <BeforeAfter avant={PHOTO_BY_NAME[p.avant]} apres={PHOTO_BY_NAME[p.apres]} alt={p.titre} />
            </figure>
          ))}
        </div>

        <h2 className="mt-12 text-2xl">Quelques réalisations</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
          {PHOTOS.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`Réalisation de jardinage à Welkenraedt, photo ${i + 1}`}
              loading="lazy"
              className="aspect-square w-full rounded-xl object-cover"
            />
          ))}
        </div>

        <h2 className="mt-12 text-2xl">Les services proposés à Welkenraedt</h2>
        <ul className="mt-6 space-y-4">
          {SERVICES.map(([t, d]) => (
            <li key={t}>
              <h3 className="font-semibold">{t}</h3>
              <p className="opacity-90">{d}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-12 text-2xl">Pourquoi faire appel à un jardinier local ?</h2>
        <p className="mt-4 opacity-90">
          Un artisan de la région connaît les sols, le climat et les contraintes du terrain. Vous gagnez en
          réactivité : une réponse rapide, des interventions planifiées sans attente. Le matériel est professionnel
          et entretenu, le chantier est rangé et les déchets verts sont évacués après mon passage.
        </p>

        <h2 className="mt-12 text-2xl">Zone d'intervention</h2>
        <p className="mt-4 opacity-90">
          Welkenraedt, Lambermont, Verviers, Henri-Chapelle, Baelen, Limbourg, Dison, Herve, Aubel et Eupen.
        </p>

        <h2 className="mt-12 text-2xl">Questions fréquentes</h2>
        <div className="mt-6 space-y-6">
          {FAQ.map(([q, a]) => (
            <div key={q}>
              <h3 className="font-semibold">{q}</h3>
              <p className="mt-1 opacity-90">{a}</p>
            </div>
          ))}
        </div>

        <section className="mt-16 rounded-lg bg-forest p-8 text-primary-foreground">
          <h2 className="text-2xl">Demander un devis</h2>
          <p className="mt-3 opacity-90">Appelez-moi, je vous réponds rapidement.</p>
          <p className="mt-4 text-lg font-semibold">
            <a href={`tel:${TEL}`}>{PHONE}</a> · <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <Link to="/" className="mt-6 inline-block underline">Voir toutes mes prestations et réalisations</Link>
        </section>
      </main>
      <footer className="border-t px-5 py-8 text-sm">
        <div className="mx-auto flex max-w-3xl flex-wrap gap-6">
          <Link to="/mentions-legales" className="underline">Mentions légales</Link>
          <Link to="/confidentialite" className="underline">Confidentialité et cookies</Link>
        </div>
      </footer>
    </div>
  );
}
