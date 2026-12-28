import { WHATSAPP_NUMBER } from '../data/siteData';

const ASK = ` Pose la question à Jude sur WhatsApp au ${WHATSAPP_NUMBER}.`;

export const DEFAULT_FALLBACK_REPLY = `Je n'ai pas encore la réponse à cette question. Écris à Jude sur WhatsApp au ${WHATSAPP_NUMBER}. Tu peux aussi me demander le prix, le paiement, le programme, ou des conseils sur la vente en ligne.`;

export const ASSISTANT_GREETING =
  "Bonjour ! Je suis l'assistant de Jude Christ, fondateur. Pose-moi ta question sur l'accompagnement, je te réponds directement.";

export const STARTER_QUESTIONS = [
  'Quel est le prix ?',
  'Comment payer ?',
  'Que contient le programme ?',
  'Clients à l’international ?',
];

interface FaqRule {
  pattern: RegExp;
  answer: string;
}

const RAW_FAQ: ReadonlyArray<[string, string]> = [
  [
    'rembours\\w*|garantie de remboursement',
    `Les conditions de remboursement ne sont pas indiquées sur le site.${ASK}`,
  ],
  [
    'reduction|promo\\w*|moins cher|remise|negoci\\w*',
    "L'accompagnement est en promo : 15 000 FCFA au lieu de 30 000 FCFA.",
  ],
  [
    'internationa\\w*|clients? (a l.?etranger|etrangers?)|marches? etrangers?',
    "Oui, l'accompagnement t'aide à trouver des clients à l'international, sur les marchés étrangers.",
  ],
  [
    'plusieurs fois|tranches?|echelonn\\w*|avance',
    `Le paiement en plusieurs fois n'est pas indiqué sur le site.${ASK}`,
  ],
  [
    'certificat|attestation|diplome',
    `Le site n'annonce pas de certificat pour cet accompagnement.${ASK}`,
  ],
  [
    'duree|combien de (temps|jours|semaines|mois)|dure\\b',
    `La durée n'est pas précisée sur le site, et aucun délai de résultat n'est garanti.${ASK}`,
  ],
  [
    'horaires?|quand (commence|debute)|date de (debut|demarrage)',
    `La date de démarrage n'est pas indiquée sur le site.${ASK}`,
  ],
  [
    'prix|combien|tarifs?|cout|coute|frais|montant',
    "L'accompagnement est en promo à 15 000 FCFA au lieu de 30 000 FCFA.",
  ],
  [
    'pay|paye\\w*|payer|paie\\w*|paiement|momo|mobile money|mtn|moov|celtiis|inscri\\w*|achet\\w*|reserv\\w*|rejoindre|commander',
    "Touche « Payer la formation » : WhatsApp s'ouvre avec un message déjà prêt, et Jude t'indique comment payer.",
  ],
  [
    'togo|cote d.?ivoire|senegal|burkina|niger|mali|cameroun|gabon|france|etranger|autre pays',
    `Les échanges se font sur WhatsApp. Pour payer depuis ton pays, écris à Jude au ${WHATSAPP_NUMBER}.`,
  ],
  [
    'debutant\\w*|experience|zero|jamais fait|je ne connais rien',
    "Le plan d'action est adapté à ta situation. Pour débuter, choisis un problème que tu sais résoudre et teste une offre simple.",
  ],
  [
    'telephone|smartphone|ordinateur|pc',
    `Beaucoup d'actions (publier, discuter avec des clients) se font avec un téléphone.${ASK}`,
  ],
  [
    'idees?|niche|quoi vendre|que vendre|vendre quoi',
    "Pars d'un problème que tu sais résoudre, vérifie que des gens cherchent la solution, puis propose un petit produit pour tester.",
  ],
  [
    'ebooks?|livre numerique',
    'Un ebook est un livre numérique. Choisis un sujet précis, écris des étapes simples, ajoute une couverture claire, puis vends-le en ligne.',
  ],
  [
    'c.?est quoi un produit|produits? digita\\w*|produits? numerique\\w*',
    'Un produit digital est un contenu vendu en ligne : ebook, formation vidéo, modèle ou guide. On le crée une fois et on peut le vendre plusieurs fois.',
  ],
  [
    'chariow|maketou|plateforme|boutique',
    'Chariow et MakeTou sont des plateformes pour vendre des produits digitaux. Les captures de résultats du site en viennent.',
  ],
  [
    'canva|couverture|affiche|visuel\\w*|design',
    'Canva est pratique pour créer des couvertures et des affiches : garde un titre lisible et peu de couleurs.',
  ],
  [
    'facebook|ads|publicite|pub|sponsoris\\w*',
    'Commence avec un petit budget, teste plusieurs visuels et textes, puis garde ce qui attire de vrais messages. La publicité ne garantit pas de ventes.',
  ],
  [
    'tiktok|instagram|reels?|videos? courtes?',
    "Publie régulièrement des vidéos courtes qui répondent à une question précise de ta cible, avec une invitation à t'écrire.",
  ],
  [
    'statuts?|whatsapp business',
    'Sur WhatsApp, publie des statuts utiles, montre des preuves honnêtes et réponds vite aux messages.',
  ],
  [
    'clients?|prospects?|audience|abonnes?',
    'Choisis une cible précise, publie des contenus utiles, discute avec les personnes intéressées et relance poliment.',
  ],
  [
    'vendre|ventes?|convaincre|texte de vente|copywriting',
    "Présente le problème de ton client, ta solution, ce qu'il reçoit et le prix, puis termine par une action claire.",
  ],
  [
    'automatis\\w*|tunnel',
    "L'automatisation consiste à préparer des messages, une page de vente et un paiement qui travaillent même quand tu es absent. C'est au programme.",
  ],
  [
    'motiv\\w*|decourag\\w*|peur|abandonn\\w*',
    "C'est normal de douter. Avance par petites actions : un sujet, une offre, une publication aujourd'hui.",
  ],
  [
    'gagner|(je|on|tu) (vais |peux |peut )?gagne\\w*|revenus?|garanti\\w*|argent|riche',
    "Aucun revenu n'est garanti : cela dépend de ton travail, de ton offre et de ton marché.",
  ],
  [
    'preuves?|resultats?|temoignages?|avis|arnaque|fiable|confiance|serieux',
    "Regarde les sections « Résultats » et « Témoignages » : ce sont des captures. Les résultats varient d'une personne à l'autre.",
  ],
  [
    'groupe',
    'Il y a un groupe WhatsApp privé ouvert à tous : touche « Rejoindre le groupe » sur le site.',
  ],
  [
    'contact\\w*|joindre|numero|appel\\w*|whatsapp|parler',
    `Tu peux écrire à Jude sur WhatsApp au ${WHATSAPP_NUMBER}.`,
  ],
  [
    'programme|contenu|apprend\\w*|compris|accompagnement|formations?|coaching|offre|service',
    "L'accompagnement (15 000 FCFA) t'aide à créer et vendre ton produit digital, trouver des clients, faire de la publicité Facebook Ads et automatiser, avec des échanges sur WhatsApp.",
  ],
  [
    'business|en ligne|entrepreneur\\w*|commencer|lancer|demarrer',
    "Commence par un problème précis, crée une offre simple, présente-la à des personnes concernées et améliore-la avec leurs retours.",
  ],
  [
    'jude|qui es[- ]tu|qui est.?ce|fondateur|formateur',
    "Jude Christ est entrepreneur digital et formateur : il crée et vend des produits digitaux et accompagne d'autres personnes.",
  ],
  ['ca va|comment vas', 'Je vais bien, merci ! Que veux-tu savoir ?'],
  ['joyeux noel|bonne annee|bonnes fetes', 'Merci, et très belles fêtes à toi !'],
  ['au revoir|bye|a bientot|bonne (journee|soiree|nuit)', 'Au revoir et à bientôt !'],
  [
    'bonjour|bonsoir|salut|hello|coucou|bjr|bsr|slt',
    'Bonjour ! Que veux-tu savoir ? Prix, paiement, programme ou conseils pour vendre en ligne.',
  ],
  ['merci|super|d.accord|ok', 'Avec plaisir !'],
];

const FAQ_RULES: ReadonlyArray<FaqRule> = RAW_FAQ.map(([keywords, answer]) => ({
  pattern: new RegExp(`\\b(?:${keywords})\\b`),
  answer,
}));

/**
 * Normalize a French query by lowercasing, stripping diacritics, and replacing curly apostrophes.
 */
export function normalizeQuestion(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/’/g, "'")
    .trim();
}

/**
 * Compute the assistant's reply for a visitor question using the site's FAQ knowledge base.
 */
export function getAssistantReply(question: string): string {
  const normalized = normalizeQuestion(question);
  if (!normalized) {
    return DEFAULT_FALLBACK_REPLY;
  }
  const match = FAQ_RULES.find((rule) => rule.pattern.test(normalized));
  return match ? match.answer : DEFAULT_FALLBACK_REPLY;
}
