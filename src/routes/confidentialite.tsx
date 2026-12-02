import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/LegalLayout";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: [
      { title: "Confidentialité et cookies | Au Jardin du Coin" },
      { name: "description", content: "Comment Au Jardin du Coin traite vos données personnelles et utilise les cookies." },
    ],
    links: [{ rel: "canonical", href: "https://aujardinducoin.be/confidentialite" }],
  }),
  component: Confidentialite,
});

function Confidentialite() {
  return (
    <LegalLayout title="Confidentialité et cookies">
      <h2 className="pt-4 text-2xl">Données collectées</h2>
      <p>
        Lorsque vous envoyez une demande de devis, Au Jardin du Coin collecte les données que vous saisissez : nom,
        téléphone, e-mail (facultatif), commune, description de votre projet et photos éventuelles.
      </p>

      <h2 className="pt-4 text-2xl">Pourquoi ces données</h2>
      <p>
        Elles servent uniquement à répondre à votre demande et à établir un devis. Elles ne sont ni vendues, ni louées,
        ni cédées à des tiers à des fins commerciales.
      </p>

      <h2 className="pt-4 text-2xl">Qui reçoit votre demande</h2>
      <p>
        Votre demande est transmise par e-mail à Au Jardin du Coin via le service FormSubmit, qui relaie le message sans
        l'utiliser à d'autres fins. Le site est hébergé par Netlify.
      </p>

      <h2 className="pt-4 text-2xl">Durée de conservation</h2>
      <p>
        Les demandes sont conservées le temps nécessaire au suivi du devis, puis supprimées. Vous pouvez demander leur
        suppression plus tôt à tout moment.
      </p>

      <h2 className="pt-4 text-2xl">Vos droits</h2>
      <p>
        Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et d'opposition. Pour l'exercer,
        écrivez à <a href="mailto:aujardinducoin48@gmail.com" className="underline">aujardinducoin48@gmail.com</a>. Vous
        pouvez aussi introduire une réclamation auprès de l'Autorité de protection des données (autoriteprotectiondonnees.be).
      </p>

      <h2 className="pt-4 text-2xl">Cookies</h2>
      <p>
        Ce site n'utilise que des éléments techniques nécessaires à son fonctionnement. Il ne dépose aucun cookie
        publicitaire ni de suivi d'audience.
      </p>
      <p>
        La carte Google de la page Contact n'est chargée qu'après un clic sur « Afficher la carte ». À ce moment, Google
        peut déposer ses propres cookies, selon sa politique de confidentialité.
      </p>
    </LegalLayout>
  );
}
