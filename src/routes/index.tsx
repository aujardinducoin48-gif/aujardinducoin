import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Leaf, Scissors, Sprout, Shovel, TreePine, Sparkles, Bot,
  Phone, Mail, MapPin, Menu, X, CheckCircle2, Wrench, Zap, Star, MessageCircle, Euro,
} from "lucide-react";
import hero from "@/assets/photos/photo-23.jpg";
import e1 from "@/assets/photos/photo-22.jpg";
import e2 from "@/assets/photos/photo-14.jpg";
import e3 from "@/assets/photos/photo-12.jpg";
import massifAvant from "@/assets/photos/photo-10.jpg";
import massifApres from "@/assets/photos/photo-01.jpg";
import coinAvant from "@/assets/photos/photo-15.jpg";
import coinApres from "@/assets/photos/photo-05.jpg";
import pelouseAvant from "@/assets/photos/photo-06.jpg";
import pelouseApres from "@/assets/photos/photo-02.jpg";
import arbreAvant from "@/assets/photos/photo-17.jpg";
import arbreApres from "@/assets/photos/photo-08.jpg";
import haieTaillee from "@/assets/photos/photo-16.jpg";
import haieThuyas from "@/assets/photos/photo-18.jpg";
import terrain from "@/assets/photos/photo-09.jpg";
import materiel from "@/assets/photos/photo-23.jpg";
import sc1 from "@/assets/photos/photo-13.jpg";
import sc2 from "@/assets/photos/photo-07.jpg";
import sc3 from "@/assets/photos/photo-21.jpg";
import haieHetre from "@/assets/photos/photo-20.jpg";
import parterreAvant from "@/assets/photos/photo-19.jpg";
import parterreApres from "@/assets/photos/photo-04.jpg";

// Coordonnées à remplacer par les vraies
const PHONE = "0493 46 49 00";
const EMAIL = "aujardinducoin48@gmail.com";
const WHATSAPP = "32493464900";

const TITLE = "Jardinier à Welkenraedt | Tonte, taille et entretien de jardin";
const DESC =
  "Jardinier à Welkenraedt et Verviers : tonte, taille de haies, débroussaillage, petit élagage. Devis gratuit, réponse rapide. Appelez le 0493 46 49 00.";

const LOCAL_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Au Jardin du Coin",
  description: DESC,
  url: "https://aujardinducoin.be/",
  telephone: "+32493464900",
  email: "aujardinducoin48@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Lambermont", addressRegion: "Liège", addressCountry: "BE" },
  areaServed: ["Welkenraedt", "Lambermont", "Verviers", "Henri-Chapelle", "Baelen", "Limbourg", "Dison", "Herve", "Aubel", "Eupen"],
  vatID: "BE1024789855",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "jardinier Verviers, jardinier Welkenraedt, entretien jardin Lambermont, taille de haies Verviers, abattage arbre Dison, paysagiste Herve" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aujardinducoin.be/" },
      { property: "og:site_name", content: "Au Jardin du Coin" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://aujardinducoin.be/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(LOCAL_SCHEMA) }],
  }),
  component: Index,
});

const NAV = [
  ["services", "Services"],
  ["realisations", "Réalisations"],
  ["histoire", "Mon histoire"],
  ["zone", "Zone"],
  ["avis", "Avis"],
  ["contact", "Contact"],
] as const;

const SERVICES = [
  { icon: Leaf, t: "Tonte & entretien régulier", d: "Pelouse nette toute la saison, passages réguliers selon vos besoins." },
  { icon: Scissors, t: "Taille de haies & arbustes", d: "Des haies droites et des arbustes bien formés, déchets évacués." },
  { icon: Wrench, t: "Scarification de pelouse", d: "Retrait de la mousse et du feutre pour une pelouse qui respire et repousse plus dense." },
  { icon: Sprout, t: "Plantation", d: "Haies, arbres et massifs choisis pour votre sol et votre exposition." },
  { icon: Shovel, t: "Débroussaillage & broyage", d: "Remise en état des terrains envahis, broyage des branches sur place." },
  { icon: TreePine, t: "Abattage & élagage", d: "Petits abattages et élagages réalisés en toute sécurité." },
  { icon: Sparkles, t: "Désherbage & terrasses", d: "Désherbage des allées et nettoyage haute pression des terrasses." },
  { icon: Bot, t: "Robots tondeuses", d: "Installation, câblage et réglage de votre robot tondeuse." },
];

const GALLERY = [
  { src: haieTaillee, cat: "Taille", alt: "Haie taillée bien à plat" },
  { src: haieThuyas, cat: "Taille", alt: "Taille d'une grande haie de thuyas" },
  { src: haieHetre, cat: "Taille", alt: "Haie de hêtres taillée le long de la rue" },
  { src: parterreApres, cat: "Plantation", alt: "Parterre rafraîchi avec paillage et graminées" },
  { src: terrain, cat: "Plantation", alt: "Terrain préparé avant semis de pelouse" },
  { src: e1, cat: "Entretien", alt: "Pelouse tondue avec abri de jardin" },
  { src: massifApres, cat: "Plantation", alt: "Massif replanté et paillé le long de la façade" },
  { src: coinApres, cat: "Plantation", alt: "Coin d'entrée aménagé avec graminées et paillage" },
  { src: e2, cat: "Entretien", alt: "Grande pelouse tondue en bandes" },
  { src: e3, cat: "Entretien", alt: "Bande de pelouse tondue le long d'une allée" },
  { src: sc1, cat: "Scarification", alt: "Pelouse scarifiée avec le scarificateur" },
  { src: sc2, cat: "Scarification", alt: "Andains de mousse et de feutre retirés de la pelouse" },
  { src: sc3, cat: "Scarification", alt: "Mousse et herbe morte retirées par la scarification" },
];
const CATS = ["Tous", "Taille", "Plantation", "Entretien", "Scarification"];

const SERVICE_OPTIONS = [
  "Tonte / entretien", "Scarification", "Taille de haies", "Plantation", "Débroussaillage",
  "Abattage / élagage", "Désherbage / terrasse", "Robot tondeuse", "Autre",
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  useReveal();
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Gallery />
      <Story />
      <Why />
      <Zone />
      <Reviews />
      <Contact />
      <Footer />
      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft md:hidden"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}

function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="reveal mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-terracotta">{kicker}</p>
      <h2 className="text-4xl text-primary md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${solid ? "bg-background/95 shadow-soft backdrop-blur" : ""}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className={`font-serif text-2xl ${solid ? "text-primary" : "text-primary-foreground"}`}>
          Au Jardin du Coin
        </a>
        <nav className="hidden gap-7 md:flex">
          {NAV.map(([id, l]) => (
            <a key={id} href={`#${id}`} className={`text-sm font-medium hover:text-terracotta ${solid ? "text-foreground" : "text-primary-foreground"}`}>
              {l}
            </a>
          ))}
        </nav>
        <button onClick={() => setOpen(!open)} className={`md:hidden ${solid ? "text-primary" : "text-primary-foreground"}`} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t bg-background px-5 pb-5 md:hidden">
          {NAV.map(([id, l]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-3 text-lg text-primary">
              {l}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92vh] items-end overflow-hidden">
      <img src={hero} alt="Jardin entretenu par Au Jardin du Coin" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
      <div className="bg-hero-overlay absolute inset-0" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-32 text-primary-foreground">
        <p className="mb-4 text-sm uppercase tracking-[0.25em] text-sage">Jardinier paysagiste · Lambermont</p>
        <h1 className="max-w-3xl text-5xl leading-[1.05] md:text-7xl">
          Jardinier à Welkenraedt : votre jardin entre de bonnes mains
        </h1>
        <p className="mt-6 max-w-xl text-lg opacity-90">
          Entretien, plantation et aménagement à Lambermont, Welkenraedt, Verviers et alentours.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#contact" className="rounded-full bg-accent px-7 py-3.5 font-medium text-accent-foreground transition hover:brightness-110">
            Demander un devis
          </a>
          <a href="#realisations" className="rounded-full border border-primary-foreground/60 px-7 py-3.5 font-medium transition hover:bg-primary-foreground/10">
            Voir mes réalisations
          </a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="Mes services" title="Tout pour un extérieur soigné" sub="De l'entretien régulier aux petits aménagements, je m'occupe de votre jardin comme si c'était le mien." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ icon: Icon, t, d }) => (
            <div key={t} className="reveal rounded-2xl border bg-card p-6 transition hover:-translate-y-1 hover:shadow-soft">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-secondary text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl text-primary">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfter({ before, after, label }: { before: string; after: string; label: string }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="reveal"><div className="relative aspect-[3/4] select-none overflow-hidden rounded-2xl shadow-soft sm:aspect-[4/3] ">
      <img src={after} alt={`${label} : après`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={`${label} : avant`} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-y-0 w-0.5 bg-primary-foreground" style={{ left: `${pos}%` }} />
      <span className="absolute left-4 top-4 rounded-full bg-foreground/70 px-3 py-1 text-xs text-background">Avant</span>
      <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs text-primary-foreground">Après</span>
      <input
        type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)}
        aria-label="Comparer avant et après"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
    <figcaption className="mt-3 text-center text-sm text-muted-foreground">{label}</figcaption></figure>
  );
}

function Gallery() {
  const [cat, setCat] = useState("Tous");
  const [open, setOpen] = useState<number | null>(null);
  const items = GALLERY.filter((g) => cat === "Tous" || g.cat === cat);
  return (
    <section id="realisations" className="bg-secondary/50 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="Mes réalisations" title="Quelques chantiers récents" />
        <div className="reveal mb-8 flex flex-wrap justify-center gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2 text-sm transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-muted"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {items.map((g) => (
            <button key={g.alt} onClick={() => setOpen(GALLERY.indexOf(g))} className="group relative aspect-[4/3] overflow-hidden rounded-xl">
              <img src={g.src} alt={g.alt} loading="lazy" width={1024} height={768} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs text-primary">{g.cat}</span>
            </button>
          ))}
        </div>
        <h3 className="reveal mt-20 mb-8 text-center text-3xl text-primary">Avant / après</h3>
        <div className="grid gap-8 md:grid-cols-2">
          <BeforeAfter before={pelouseAvant} after={pelouseApres} label="Remise en état d'une pelouse" />
          <BeforeAfter before={arbreAvant} after={arbreApres} label="Abattage d'un arbre" />
          <BeforeAfter before={parterreAvant} after={parterreApres} label="Rafraîchissement d'un parterre" />
          <BeforeAfter before={massifAvant} after={massifApres} label="Plantation et paillage d'un massif" />
          <BeforeAfter before={coinAvant} after={coinApres} label="Aménagement d'un coin d'entrée" />
        </div>
      </div>
      {open !== null && GALLERY[open] && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-foreground/90 p-4" onClick={() => setOpen(null)}>
          <button className="absolute right-5 top-5 text-background" aria-label="Fermer"><X className="h-8 w-8" /></button>
          <img src={GALLERY[open]!.src} alt={GALLERY[open]!.alt} className="max-h-[85vh] max-w-full rounded-lg" />
        </div>
      )}
    </section>
  );
}

function Story() {
  return (
    <section id="histoire" className="px-5 py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-2">
        <img src={materiel} alt="La camionnette et la remorque Au Jardin du Coin" loading="lazy" width={1600} height={1200} className="reveal aspect-[4/3] w-full rounded-2xl object-cover shadow-soft md:sticky md:top-24" />
        <div className="reveal">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-terracotta">Mon histoire</p>
          <h2 className="text-4xl text-primary md:text-5xl">Transformer votre extérieur avec le soin et la précision que votre jardin mérite</h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p className="font-medium text-primary">Passionné par le travail en extérieur et entrepreneur dans l'âme.</p>
            <p>J'ai décidé de mettre mon dynamisme et mon matériel au service de vos extérieurs. Mon objectif ? Vous offrir un travail soigné, que ce soit pour l'entretien de votre pelouse ou la manutention de charges lourdes.</p>
            <p>Pour répondre à vos besoins, je dispose d'un équipement complet et adapté :</p>
            <ul className="space-y-3 border-l-2 border-sage pl-4">
              <li><span className="font-medium text-primary">Entretien pelouse :</span> un tracteur tondeuse et deux tondeuses de précision pour un résultat impeccable, quelle que soit la taille de votre terrain.</li>
              <li><span className="font-medium text-primary">Force de frappe :</span> un Deutz 7206 pour les travaux plus lourds (déplacement de grumes, travail en prairie).</li>
              <li><span className="font-medium text-primary">Logistique :</span> une camionnette et une remorque pour la livraison de votre bois ou l'évacuation de déchets verts.</li>
            </ul>
            <p>En choisissant de travailler avec moi, vous soutenez un projet local basé sur la valeur du travail bien fait et le respect des engagements. Je mise sur la rigueur d'un jeune passionné pour vous garantir une entière satisfaction.</p>
            <p className="italic text-primary">Hâte de collaborer avec vous et de mettre mes machines au service de vos projets !</p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3">
            {["Travail soigné", "Ponctualité", "Honnêteté", "Écoute du client"].map((v) => (
              <li key={v} className="flex items-center gap-2 text-primary"><CheckCircle2 className="h-5 w-5 text-terracotta" />{v}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    { icon: Euro, t: "Devis gratuit", d: "Je me déplace et vous remets un prix clair, sans engagement." },
    { icon: Wrench, t: "Matériel professionnel", d: "Des outils performants et entretenus pour un résultat net." },
    { icon: Zap, t: "Réactivité", d: "Une réponse rapide et des interventions planifiées sans attendre." },
    { icon: Sparkles, t: "Travail propre", d: "Chantier rangé et déchets verts évacués après mon passage." },
  ];
  return (
    <section className="bg-primary px-5 py-24 text-primary-foreground">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-sage">Pourquoi me choisir</p>
          <h2 className="text-4xl md:text-5xl">La confiance d'un artisan local</h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="reveal text-center">
              <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-primary-foreground/10 text-sage"><Icon className="h-7 w-7" /></div>
              <h3 className="text-2xl">{t}</h3>
              <p className="mt-2 text-sm opacity-80">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Zone() {
  const towns: [string, number, number, boolean?][] = [
    ["Lambermont", 200, 170, true], ["Verviers", 165, 205], ["Welkenraedt", 300, 110], ["Dison", 215, 130],
    ["Limbourg", 285, 180], ["Baelen", 350, 175], ["Henri-Chapelle", 290, 60], ["Aubel", 225, 45],
    ["Herve", 130, 110], ["Eupen", 420, 140],
  ];
  return (
    <section id="zone" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="Zone d'intervention" title="Verviers, Welkenraedt et alentours" sub="Basé à Lambermont, j'interviens dans un rayon d'environ 20 km." />
        <div className="reveal mx-auto max-w-3xl rounded-3xl bg-secondary/60 p-4">
          <svg viewBox="0 0 520 260" className="w-full">
            <circle cx="220" cy="140" r="170" className="fill-sage/30" />
            <circle cx="220" cy="140" r="100" className="fill-sage/40" />
            {towns.map(([n, x, y, main]) => (
              <g key={n}>
                <circle cx={x} cy={y} r={main ? 9 : 5} className={main ? "fill-terracotta" : "fill-primary"} />
                <text x={x + 12} y={y + 5} className={`fill-primary ${main ? "text-[16px] font-semibold" : "text-[12px]"}`}>{n}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const r = [
    { n: "Yvonne T.", c: "Avis Google", t: "Communication aisée, devis en bonne forme, travail professionnel et facture avec possibilité de scanner. Je suis très satisfaite du travail effectué. A recommander !" },
  ];
  return (
    <section id="avis" className="bg-muted px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="Avis clients" title="Ils m'ont fait confiance" sub="Retrouvez tous les avis publiés sur ma fiche Google." />
        <div className="mx-auto grid max-w-4xl gap-6">
          {r.map((x) => (
            <figure key={x.n} className="reveal rounded-2xl bg-card p-7 shadow-soft">
              <div className="mb-4 flex gap-1 text-terracotta">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <blockquote className="text-foreground">« {x.t} »</blockquote>
              <figcaption className="mt-5 text-sm text-muted-foreground"><span className="font-medium text-primary">{x.n}</span>{` · ${x.c}`}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="https://g.page/r/CfifvTqcb6p8EBM/review" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground hover:brightness-110">
            <Star className="h-4 w-4 fill-current" /> Laisser un avis sur Google
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [err, setErr] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const [prefilled, setPrefilled] = useState(false);
  const [summary, setSummary] = useState<{ name: string; phone: string; email: string; commune: string; service: string; message: string; photos: number } | null>(null);
  useEffect(() => {
    const f = (e: Event) => {
      const ta = formRef.current?.elements.namedItem("message") as HTMLTextAreaElement | null;
      if (!ta) return;
      ta.value = String((e as CustomEvent).detail ?? "");
      setPrefilled(true);
      setState("idle");
      setTimeout(() => (formRef.current?.elements.namedItem("name") as HTMLInputElement | null)?.focus({ preventScroll: true }), 600);
    };
    window.addEventListener("prefill-contact", f);
    return () => window.removeEventListener("prefill-contact", f);
  }, []);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    try {
      // Envoi direct par FormSubmit (pas de serveur nécessaire, compatible Netlify).
      fd.append("_subject", `Nouvelle demande de devis – ${String(fd.get("name") ?? "")}`);
      fd.append("_template", "table");
      fd.append("_captcha", "false");
      const res = await fetch("https://formsubmit.co/ajax/aujardinducoin48@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });
      if (!res.ok) throw new Error("envoi impossible");
      const out = (await res.json().catch(() => ({}))) as { success?: boolean | string };
      if (out.success === false || out.success === "false") throw new Error("envoi refusé");
      setSummary({
        name: String(fd.get("name") ?? ""),
        phone: String(fd.get("phone") ?? ""),
        email: String(fd.get("email") ?? ""),
        commune: String(fd.get("commune") ?? ""),
        service: String(fd.get("service") ?? ""),
        message: String(fd.get("message") ?? ""),
        photos: fd.getAll("photos").filter((f) => f instanceof File && f.size > 0).length,
      });
      setPrefilled(false);
      setState("ok");
      formRef.current?.reset();
    } catch (x) {
      setErr("Vérifiez les champs (nom, téléphone, message) et réessayez.");
      setState("error");
    }
  }
  const input = "w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring";
  return (
    <section id="contact" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="Contact" title="Parlons de votre jardin" sub="Demandez votre devis gratuit, je vous réponds rapidement." />
        <div className="grid gap-10 lg:grid-cols-5">
          <form ref={formRef} onSubmit={onSubmit} className="reveal grid gap-4 rounded-2xl border bg-card p-6 sm:grid-cols-2 lg:col-span-3 md:p-8">
            <input name="name" required maxLength={100} placeholder="Nom *" className={input} />
            <input name="phone" required type="tel" maxLength={30} placeholder="Téléphone *" className={input} />
            <input name="email" type="email" maxLength={255} placeholder="E-mail" className={input} />
            <input name="commune" maxLength={100} placeholder="Commune" className={input} />
            <select name="service" defaultValue="" className={`${input} sm:col-span-2`}>
              <option value="" disabled>Type de service</option>
              {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
            </select>
            {prefilled && <p className="rounded-lg bg-secondary px-4 py-3 text-sm text-primary sm:col-span-2">Votre description et les idées sont déjà dans le message. Ajoutez votre nom et votre téléphone, puis envoyez.</p>}
            <textarea name="message" required maxLength={2000} rows={5} placeholder="Votre message *" className={`${input} sm:col-span-2`} />
            <label className="text-sm text-muted-foreground sm:col-span-2">
              Photos de votre jardin (optionnel, 5 max)
              <input name="photos" type="file" accept="image/*" multiple className="mt-2 block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-secondary file:px-4 file:py-2 file:text-primary" />
            </label>
            <label className="flex items-start gap-3 text-sm text-muted-foreground sm:col-span-2">
              <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0" />
              <span>J'accepte que mes données soient utilisées pour répondre à ma demande de devis. Je peux les faire supprimer à tout moment.</span>
            </label>
            <button disabled={state === "sending"} className="rounded-full bg-accent px-7 py-3.5 font-medium text-accent-foreground transition hover:brightness-110 disabled:opacity-60 sm:col-span-2">
              {state === "sending" ? "Envoi…" : "Envoyer ma demande"}
            </button>
            {state === "ok" && summary && (
              <div role="status" className="rounded-xl border border-primary/30 bg-secondary p-5 text-sm sm:col-span-2">
                <p className="text-lg font-medium text-primary">Merci {summary.name} ! Votre demande est bien envoyée.</p>
                <p className="mt-1 text-muted-foreground">Je vous recontacte en général sous 24 à 48 h (jours ouvrables). Pour une urgence, appelez le {PHONE}.</p>
                <dl className="mt-4 grid gap-x-4 gap-y-1 sm:grid-cols-[auto_1fr]">
                  <dt className="font-medium">Téléphone</dt><dd>{summary.phone}</dd>
                  {summary.email && <><dt className="font-medium">E-mail</dt><dd>{summary.email}</dd></>}
                  {summary.commune && <><dt className="font-medium">Commune</dt><dd>{summary.commune}</dd></>}
                  {summary.service && <><dt className="font-medium">Service</dt><dd>{summary.service}</dd></>}
                  {summary.photos > 0 && <><dt className="font-medium">Photos</dt><dd>{summary.photos}</dd></>}
                  <dt className="font-medium">Message</dt><dd className="line-clamp-6 whitespace-pre-line">{summary.message}</dd>
                </dl>
              </div>
            )}
            {state === "error" && <p className="text-destructive sm:col-span-2">{err}</p>}
          </form>
          <div className="reveal space-y-5 lg:col-span-2">
            <a href={`tel:+32493464900`} className="flex items-center gap-4 rounded-2xl bg-primary p-5 text-primary-foreground">
              <Phone className="h-6 w-6" /><span><span className="block text-sm opacity-80">Appelez-moi</span><span className="text-lg">{PHONE}</span></span>
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 rounded-2xl bg-secondary p-5 text-primary">
              <Mail className="h-6 w-6" /><span className="break-all">{EMAIL}</span>
            </a>
            <div className="flex items-center gap-4 px-5 text-muted-foreground"><MapPin className="h-5 w-5" /> Lambermont, Verviers</div>
            <MapOnDemand />
          </div>
        </div>
      </div>
    </section>
  );
}

function MapOnDemand() {
  const [show, setShow] = useState(false);
  if (!show) {
    return (
      <button
        type="button"
        onClick={() => setShow(true)}
        className="flex h-64 w-full flex-col items-center justify-center gap-2 rounded-2xl border bg-card text-center text-primary transition hover:bg-muted"
      >
        <MapPin className="h-6 w-6" />
        <span className="font-medium">Afficher la carte</span>
        <span className="max-w-xs text-xs text-muted-foreground">Google ne sera chargé qu'après votre clic.</span>
      </button>
    );
  }
  return (
    <iframe
      title="Carte Lambermont"
      src="https://www.google.com/maps?q=Lambermont,+Verviers,+Belgique&z=12&output=embed"
      loading="lazy"
      className="h-64 w-full rounded-2xl border-0"
    />
  );
}

function Footer() {
  return (
    <footer className="bg-forest px-5 py-12 text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-2xl">Au Jardin du Coin</p>
          <p className="mt-1 text-sm opacity-70">Jardinier paysagiste · Lambermont · BCE/TVA BE 1024.789.855</p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm opacity-80">
          <a href="https://g.page/r/CfifvTqcb6p8EBM/review" target="_blank" rel="noopener noreferrer" className="hover:opacity-100">Laisser un avis Google</a>
          <a href="/jardinier-welkenraedt" className="hover:opacity-100">Jardinier à Welkenraedt</a>
          <a href="/mentions-legales" className="hover:opacity-100">Mentions légales</a>
          <a href="/confidentialite" className="hover:opacity-100">Confidentialité et cookies</a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
