import e2 from "@/assets/entretien-5153.jpg.asset.json";
import haieThuyas from "@/assets/haie-thuyas.jpg.asset.json";
import sc1 from "@/assets/scarification-5060.jpg.asset.json";
import massifApres from "@/assets/massif-apres.jpg.asset.json";
import arbreApres from "@/assets/arbre-apres.jpg.asset.json";
import terrain from "@/assets/terrain.jpg.asset.json";

export type ServicePage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  image: string;
  imageAlt: string;
  sections: { h2: string; p: string[] }[];
  points: string[];
};

const ZONE = "Lambermont, Verviers, Welkenraedt, Dison, Limbourg, Baelen, Henri-Chapelle, Aubel, Herve et Eupen";

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "tonte-entretien-pelouse",
    name: "Tonte & entretien",
    title: "Tonte de pelouse à Verviers et Lambermont | Au Jardin du Coin",
    description: "Tonte et entretien régulier de pelouse à Verviers, Lambermont, Welkenraedt et alentours. Tracteur tondeuse et tondeuses de précision. Devis gratuit.",
    h1: "Tonte et entretien de pelouse à Verviers et alentours",
    image: e2.url,
    imageAlt: "Grande pelouse tondue en bandes par Au Jardin du Coin",
    sections: [
      { h2: "Une pelouse nette toute la saison", p: [
        "Une belle pelouse demande surtout de la régularité. Je passe chez vous selon un rythme adapté à votre terrain et à la saison : chaque semaine au printemps, quand l'herbe pousse vite, puis toutes les une à deux semaines en été et en automne. Vous n'avez plus à y penser.",
        "Je travaille avec un tracteur tondeuse pour les grandes surfaces et deux tondeuses de précision pour les petits jardins, les bordures et les coins difficiles. Le résultat reste propre, que votre terrain fasse quelques dizaines de mètres carrés ou plusieurs ares.",
      ] },
      { h2: "Plus qu'une simple tonte", p: [
        "L'entretien comprend aussi les finitions : bordures le long des allées, des massifs et des murs, et nettoyage des allées après le passage. Les tontes peuvent être évacuées avec ma camionnette et ma remorque si vous ne souhaitez pas les garder.",
        "Si votre pelouse est abîmée, envahie par la mousse ou clairsemée, je vous conseille sur la suite : scarification, regarnissage ou simple changement de hauteur de coupe. Le but est d'avoir une pelouse dense, qui résiste mieux à la sécheresse et aux mauvaises herbes.",
      ] },
      { h2: "Où j'interviens", p: [
        `Basé à Lambermont, j'interviens dans un rayon d'environ 20 km : ${ZONE}. Pour un devis gratuit, décrivez votre terrain dans le formulaire, ajoutez une photo si vous le souhaitez, et je vous recontacte.`,
      ] },
    ],
    points: ["Passages réguliers ou ponctuels", "Tracteur tondeuse pour les grandes surfaces", "Bordures et finitions soignées", "Évacuation des tontes sur demande"],
  },
  {
    slug: "taille-de-haies",
    name: "Taille de haies",
    title: "Taille de haies à Welkenraedt et Verviers | Au Jardin du Coin",
    description: "Taille de haies de thuyas, hêtres et arbustes à Welkenraedt, Verviers, Lambermont et environs. Coupe nette et déchets évacués. Devis gratuit.",
    h1: "Taille de haies et d'arbustes à Welkenraedt, Verviers et alentours",
    image: haieThuyas.url,
    imageAlt: "Grande haie de thuyas taillée par Au Jardin du Coin",
    sections: [
      { h2: "Des haies droites et bien formées", p: [
        "Une haie bien taillée met tout le jardin en valeur. Je taille les haies de thuyas, de hêtres, de charmes, de laurier et les arbustes d'ornement, avec des faces droites et un dessus bien à plat. Je respecte la forme de chaque haie, qu'elle soit haute, longue ou en bord de rue.",
        "La taille régulière garde aussi la haie en bonne santé : elle reste dense jusqu'au pied, ne se dégarnit pas et ne déborde pas sur le trottoir ou chez le voisin.",
      ] },
      { h2: "Quand tailler sa haie ?", p: [
        "La plupart des haies se taillent une à deux fois par an, en général à la fin du printemps et à la fin de l'été. Il vaut mieux éviter les périodes de gel et de forte chaleur. En Belgique, pensez aussi à la période de nidification des oiseaux, au printemps, pendant laquelle une taille légère est préférable.",
      ] },
      { h2: "Chantier propre, déchets évacués", p: [
        "Après la taille, je ramasse les branches et je nettoie le chantier. Les déchets verts partent dans ma remorque : vous n'avez rien à faire. Les grosses branches peuvent aussi être broyées sur place.",
        `J'interviens à ${ZONE}. Envoyez-moi une photo de votre haie et sa longueur approximative dans le formulaire pour recevoir un devis gratuit.`,
      ] },
    ],
    points: ["Thuyas, hêtres, charmes, lauriers, arbustes", "Haies hautes et longues", "Ramassage et évacuation des déchets", "Devis gratuit sur photo"],
  },
  {
    slug: "scarification-pelouse",
    name: "Scarification",
    title: "Scarification de pelouse à Verviers et environs | Au Jardin du Coin",
    description: "Scarification de pelouse à Verviers, Lambermont, Dison et Herve : retrait de la mousse et du feutre pour une pelouse plus dense. Devis gratuit.",
    h1: "Scarification de pelouse à Verviers, Lambermont et alentours",
    image: sc1.url,
    imageAlt: "Pelouse scarifiée avec le scarificateur Au Jardin du Coin",
    sections: [
      { h2: "Pourquoi scarifier sa pelouse ?", p: [
        "Avec le temps, la mousse et l'herbe morte forment une couche de feutre au pied du gazon. Cette couche empêche l'eau, l'air et l'engrais d'atteindre les racines. La pelouse devient jaune, molle et clairsemée, et la mousse prend encore plus de place.",
        "La scarification arrache cette couche avec des lames qui griffent le sol. Le gazon respire à nouveau, les racines se renforcent et la pelouse repousse plus dense et plus verte.",
      ] },
      { h2: "La bonne saison", p: [
        "Le printemps (mars-avril) et la fin de l'été ou le début de l'automne (septembre) sont les meilleurs moments. Le sol est humide et chaud, et la pelouse a le temps de repousser avant les grosses chaleurs ou le froid. Juste après la scarification, la pelouse paraît abîmée : c'est normal, elle reverdit en quelques semaines.",
        "Selon l'état du gazon, je peux compléter par un regarnissage (semis sur les zones vides) pour un résultat plus rapide.",
      ] },
      { h2: "Mousse ramassée et évacuée", p: [
        "Une scarification produit beaucoup de déchets : mousse, herbe morte et feutre. Je les ramasse et je les évacue avec ma remorque. Votre pelouse est propre à la fin du chantier.",
        `J'interviens à ${ZONE}. Demandez votre devis gratuit en indiquant la surface approximative de votre pelouse.`,
      ] },
    ],
    points: ["Retrait de la mousse et du feutre", "Printemps ou début d'automne", "Regarnissage possible", "Déchets ramassés et évacués"],
  },
  {
    slug: "plantation-amenagement",
    name: "Plantation",
    title: "Plantation et aménagement de jardin à Lambermont | Au Jardin du Coin",
    description: "Plantation de haies, arbres et massifs, paillage et petits aménagements à Lambermont, Verviers, Welkenraedt et environs. Devis gratuit.",
    h1: "Plantation et aménagement de jardin à Lambermont et alentours",
    image: massifApres.url,
    imageAlt: "Massif replanté et paillé le long d'une façade",
    sections: [
      { h2: "Des plantes adaptées à votre jardin", p: [
        "Une plantation réussie commence par le bon choix : des plantes adaptées à votre sol, à l'exposition (soleil ou ombre) et au temps que vous voulez consacrer à l'entretien. Je plante des haies, des arbres, des arbustes et des massifs, et je vous conseille sur les espèces qui conviennent à notre région.",
        "Je prépare le terrain avant de planter : retrait des anciennes plantes et des mauvaises herbes, travail du sol et apport de terreau si nécessaire.",
      ] },
      { h2: "Rafraîchir un parterre ou un coin d'entrée", p: [
        "Un parterre fatigué ou envahi peut retrouver une seconde vie. Je nettoie, je replante avec des graminées, des vivaces ou des arbustes, puis je pose un paillage qui limite les mauvaises herbes et garde l'humidité. Vous pouvez voir plusieurs exemples avant/après sur la page d'accueil.",
        "Je prépare aussi les terrains avant un semis de pelouse : nivellement, retrait des pierres et des racines, et préparation du lit de semence.",
      ] },
      { h2: "Un projet près de chez vous ?", p: [
        `J'interviens à ${ZONE}. Décrivez votre projet dans le formulaire, avec une photo de l'endroit, pour recevoir un devis gratuit.`,
      ] },
    ],
    points: ["Haies, arbres, arbustes et massifs", "Préparation du sol", "Paillage contre les mauvaises herbes", "Préparation de terrain pour pelouse"],
  },
  {
    slug: "abattage-elagage",
    name: "Abattage & élagage",
    title: "Abattage et élagage d'arbres à Verviers | Au Jardin du Coin",
    description: "Petits abattages et élagages d'arbres en sécurité à Verviers, Dison, Limbourg et alentours. Évacuation ou déplacement du bois. Devis gratuit.",
    h1: "Abattage et élagage d'arbres à Verviers et alentours",
    image: arbreApres.url,
    imageAlt: "Jardin dégagé après l'abattage d'un arbre",
    sections: [
      { h2: "Petits abattages en toute sécurité", p: [
        "Un arbre malade, trop grand, trop proche de la maison ou qui fait trop d'ombre peut devoir être abattu. Je réalise les petits abattages en sécurité, en contrôlant la direction de la chute et en protégeant ce qui se trouve autour : maison, clôture, plantations.",
        "Pour un arbre très grand ou très proche d'un bâtiment ou d'une ligne électrique, je vous le dis honnêtement lors du devis, et je vous oriente si le chantier demande un matériel spécialisé.",
      ] },
      { h2: "Élagage : alléger sans abîmer", p: [
        "L'élagage retire les branches mortes, gênantes ou dangereuses, et laisse passer la lumière. Une taille bien faite respecte la forme naturelle de l'arbre et l'aide à rester en bonne santé. La fin de l'hiver est souvent une bonne période, hors gel.",
      ] },
      { h2: "Le bois, j'en fais quoi ?", p: [
        "Après le chantier, les branches peuvent être broyées sur place ou évacuées. Avec mon tracteur Deutz 7206, je peux aussi déplacer des grumes, et avec ma camionnette et ma remorque, livrer ou évacuer du bois.",
        `J'interviens à ${ZONE}. Envoyez une photo de l'arbre dans le formulaire pour un devis gratuit.`,
      ] },
    ],
    points: ["Petits abattages sécurisés", "Élagage et branches mortes", "Broyage ou évacuation", "Déplacement de grumes avec tracteur"],
  },
  {
    slug: "debroussaillage",
    name: "Débroussaillage",
    title: "Débroussaillage de terrain à Herve et Verviers | Au Jardin du Coin",
    description: "Débroussaillage et remise en état de terrains envahis à Herve, Verviers, Aubel, Baelen et environs. Broyage des branches sur place. Devis gratuit.",
    h1: "Débroussaillage et remise en état de terrain à Herve, Verviers et alentours",
    image: terrain.url,
    imageAlt: "Terrain remis en état et préparé",
    sections: [
      { h2: "Un terrain envahi ? Je le remets en état", p: [
        "Ronces, orties, hautes herbes, jeunes arbres : un terrain laissé quelques saisons peut vite devenir impraticable. Je débroussaille les jardins, les fonds de parcelle, les talus et les prairies pour leur rendre un aspect propre et utilisable.",
        "Pour les grandes surfaces et le travail en prairie, mon tracteur Deutz 7206 permet d'avancer vite, même sur un terrain difficile.",
      ] },
      { h2: "Broyage et évacuation", p: [
        "Les branches peuvent être broyées sur place : le broyat sert ensuite de paillage dans vos massifs. Le reste des déchets verts est évacué avec ma camionnette et ma remorque.",
        "Après le débroussaillage, je peux préparer le terrain pour la suite : semis de pelouse, plantation d'une haie ou simple entretien régulier pour éviter que les broussailles reviennent.",
      ] },
      { h2: "Avant une vente, une location ou un nouveau projet", p: [
        "Un terrain dégagé se vend et se loue plus facilement, et c'est la première étape avant tout aménagement.",
        `J'interviens à ${ZONE}. Indiquez la surface approximative et ajoutez une photo dans le formulaire pour un devis gratuit.`,
      ] },
    ],
    points: ["Ronces, hautes herbes, jeunes arbres", "Tracteur pour les grandes surfaces", "Broyage des branches sur place", "Préparation du terrain pour la suite"],
  },
];

export function getServicePage(slug: string) {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}