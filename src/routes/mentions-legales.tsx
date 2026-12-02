import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/LegalLayout";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales | Au Jardin du Coin" },
      { name: "description", content: "Mentions légales du site Au Jardin du Coin, jardinier à Lambermont." },
    ],
    links: [{ rel: "canonical", href: "https://aujardinducoin.be/mentions-legales" }],
  }),
  component: MentionsLegales,
});

function MentionsLegales() {
  return (
    <LegalLayout title="Mentions légales">
      <p>
        <strong>Éditeur du site :</strong> Au Jardin du Coin, [nom du titulaire], [adresse de rue], Lambermont, Belgique.
      </p>
      <p>
        <strong>Numéro d'entreprise (BCE) et TVA :</strong> BE 1024.789.855.
      </p>
      <p>
        <strong>Téléphone :</strong> 0493 46 49 00. <strong>E-mail :</strong> aujardinducoin48@gmail.com.
      </p>
      <p>
        <strong>Hébergement :</strong> Netlify, Inc., États-Unis.
      </p>
      <p>
        <strong>Propriété intellectuelle :</strong> les textes, photos et éléments graphiques de ce site appartiennent à
        Au Jardin du Coin. Toute reproduction sans autorisation écrite est interdite.
      </p>
      <p>
        <strong>Responsabilité :</strong> les informations de ce site sont données à titre indicatif. Les devis sont
        établis après une visite sur place.
      </p>
      <p>
        <strong>Données personnelles et cookies :</strong> voir la page{" "}
        <a href="/confidentialite" className="underline">Confidentialité et cookies</a>.
      </p>
    </LegalLayout>
  );
}
