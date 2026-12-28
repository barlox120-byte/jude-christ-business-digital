export interface MediaItem {
  id: string;
  src: string;
  caption: string;
}

export const WHATSAPP_NUMBER = '+229 47 14 60 37';

export const WHATSAPP_PAY_URL =
  'https://wa.me/22947146037?text=Bonjour%20Jude%20Christ%2C%20je%20viens%20de%20visiter%20ton%20site.%20Je%20veux%20payer%20la%20formation%20%28accompagnement%20en%20produits%20digitaux%29%20%C3%A0%2015%20000%20FCFA.%20Peux-tu%20m%27indiquer%20comment%20effectuer%20le%20paiement%20et%20les%20prochaines%20%C3%A9tapes%20%3F%20Merci.';

export const WHATSAPP_INFO_URL =
  'https://wa.me/22947146037?text=Bonjour%20Jude%20Christ%2C%20je%20viens%20de%20visiter%20ton%20site%20et%20j%27aimerais%20avoir%20des%20informations%20sur%20ton%20accompagnement%20en%20produits%20digitaux.%20Merci.';

export const WHATSAPP_GROUP_URL =
  'https://api.whatsapp.com/send/?phone=22947146037&text=Bonjour+Jude+Christ%2C+je+viens+de+visiter+ton+site+et+j%27aimerais+avoir+des+informations+sur+ton+accompagnement+en+produits+digitaux.+Merci.&type=phone_number&app_absent=0';

export const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Résultats', href: '#resultats' },
  { label: 'Témoignages', href: '#impressions' },
  { label: 'Accompagnement', href: '#offres' },
  { label: 'À propos', href: '#apropos' },
];

export const HERO_PORTRAITS = [
  {
    src: '/images/hero_portrait_1.webp',
    alt: 'Portrait de Jude Christ en chemise bleue',
    width: 900,
    height: 1132,
  },
  {
    src: '/images/hero_portrait_2.webp',
    alt: 'Jude Christ en costume bleu et cravate rouge',
    width: 900,
    height: 1125,
  },
];

export const AVATAR_JUDE = '/images/avatar_jude.webp';

export const TICKER_TOPICS = [
  'Produits digitaux',
  'Vente en ligne',
  'Facebook Ads',
  'Trouver des clients',
  'Automatisation',
];

export const LEARNING_ITEMS = [
  'Comment te lancer dans le business digital',
  'Comment trouver des clients et les fidéliser',
  'Comment créer des produits digitaux et les vendre',
  'Comment faire de la publicité Facebook Ads',
  'Un système automatisé qui vend pour toi, même quand tu dors',
];

export const ABOUT_ITEMS = [
  'Se lancer dans le business digital',
  'Créer et vendre des produits digitaux',
  'Trouver et fidéliser des clients',
  'Faire de la publicité Facebook Ads',
  'Mettre en place un système automatisé',
  'Des modèles pour TikTok, WhatsApp et Instagram',
];

export const OFFER_BENEFITS = [
  { text: 'Échanges directs sur WhatsApp', bold: false },
  { text: "Un plan d'action adapté à ta situation", bold: false },
  {
    text: 'Un appui pour créer et vendre ton produit digital, et trouver tes clients',
    bold: false,
  },
  {
    text: "Une aide pour trouver des clients à l'international, sur les marchés étrangers",
    bold: true,
  },
  { text: 'Des retours sur ce que tu mets en place', bold: false },
  { text: 'Des conseils marketing, Facebook Ads et automatisation', bold: false },
];

export const PERSONAL_RESULTS_DECK: MediaItem[] = [
  {
    id: 'r_maketou',
    src: '/images/r_maketou.webp',
    caption: 'Tableau de bord MakeTou : 92 004 XOF, 25 clients',
  },
  {
    id: 'r_chariow',
    src: '/images/r_chariow.webp',
    caption: 'Tableau de bord Chariow : 40 500 F CFA, 38 clients',
  },
  {
    id: 'r_client',
    src: '/images/r_client.webp',
    caption: 'Paiement client confirmé sur Chariow',
  },
  {
    id: 'n_v3',
    src: '/images/n_v3.webp',
    caption: 'Ventes enregistrées sur Chariow',
  },
  {
    id: 'n_mk',
    src: '/images/n_mk.webp',
    caption: 'Notification MakeTou : nouvelle vente réussie',
  },
  {
    id: 'n_nA',
    src: '/images/n_nA.webp',
    caption: 'Notifications de ventes Chariow (1/3)',
  },
  {
    id: 'n_nB',
    src: '/images/n_nB.webp',
    caption: 'Notifications de ventes Chariow (2/3)',
  },
  {
    id: 'n_nC',
    src: '/images/n_nC.webp',
    caption: 'Notifications de ventes et de revenus Chariow (3/3)',
  },
  {
    id: 'p_mk',
    src: '/images/p_mk.webp',
    caption: 'Transactions MakeTou : ventes confirmées et demande de retrait de 75 620 XOF',
  },
];

export const MOBILE_MONEY_DECK: MediaItem[] = [
  {
    id: 'm_momo10k',
    src: '/images/m_momo10k.webp',
    caption: 'Transfert de 10 000 F reçu (11 oct.)',
  },
  {
    id: 'm_celtiis',
    src: '/images/m_celtiis.webp',
    caption: 'Dépôt de 5 100 F reçu (27 nov.)',
  },
  {
    id: 'm_depot28',
    src: '/images/m_depot28.webp',
    caption: 'Dépôt de 3 000 F reçu (28 oct.)',
  },
  {
    id: 'm_momo1',
    src: '/images/m_momo1.webp',
    caption: 'Dépôt de 3 000 F reçu (1er oct.)',
  },
  {
    id: 'm_d5000',
    src: '/images/m_d5000.webp',
    caption: 'Dépôt de 5 000 F reçu (2 oct.)',
  },
  {
    id: 'm_d3000b',
    src: '/images/m_d3000b.webp',
    caption: 'Dépôt de 3 000 F reçu (3 oct.)',
  },
  {
    id: 'm_t10250',
    src: '/images/m_t10250.webp',
    caption: 'Transfert de 10 250 F reçu (3 oct.)',
  },
  {
    id: 'p_ghiso',
    src: '/images/p_ghiso.webp',
    caption: 'Paiement de 2 500 F reçu par Mobile Money pour une formation, confirmé au client',
  },
];

export const STUDENT_RESULTS_DECK: MediaItem[] = [
  {
    id: 'e_michel',
    src: '/images/e_michel.webp',
    caption: 'Michel : 66 000 XOF avec 3 clients pour sa formation en montage vidéo',
  },
  {
    id: 'e_mathieu',
    src: '/images/e_mathieu.webp',
    caption: 'Mathieu : 34 425 FCFA de revenus sur Chariow',
  },
  {
    id: 'e_jeanot',
    src: '/images/e_jeanot.webp',
    caption: 'Jeanot Design lance sa propre formation',
  },
  {
    id: 's_jeanot',
    src: '/images/s_jeanot.webp',
    caption: 'Jeanot Design remercie pour la formation après sa première vente',
  },
  {
    id: 's_milo',
    src: '/images/s_milo.webp',
    caption: 'Jeanot Design partage ses premières réalisations après la formation',
  },
  {
    id: 's_merci',
    src: '/images/s_merci.webp',
    caption: 'Jeanot Design remercie son coach',
  },
  {
    id: 'p_dovi',
    src: '/images/p_dovi.webp',
    caption:
      'Publication Facebook : de 1 000 FCFA à 20 000 FCFA après la formation, avec remerciements au coach Jude Christ',
  },
  {
    id: 'p_vente',
    src: '/images/p_vente.webp',
    caption: 'Jeanot Design : encore une vente grâce à la formation',
  },
  {
    id: 'p_matin',
    src: '/images/p_matin.webp',
    caption: 'Jeanot Design : nouvelle vente reçue sur MakeTou ce matin',
  },
];

export const TESTIMONIALS_WALL: MediaItem[] = [
  {
    id: 't_brun',
    src: '/images/t_brun.webp',
    caption: 'Noé Brun : une formation très pratique',
  },
  {
    id: 't_christ',
    src: '/images/t_christ.webp',
    caption: "Christhostie : j'aime ce que je lis dans l'ebook",
  },
  {
    id: 't_lucas',
    src: '/images/t_lucas.webp',
    caption: 'Lucas Digital : très réaliste',
  },
  {
    id: 't_w1',
    src: '/images/t_w1.webp',
    caption: "Retour d'un participant après la première séance : « Qui a l'information a le pouvoir »",
  },
  {
    id: 't_w2',
    src: '/images/t_w2.webp',
    caption: 'Retours du groupe après le call : « Tout fut clair »',
  },
  ...Array.from({ length: 11 }, (_, index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      id: `i${num}`,
      src: `/images/i${num}.webp`,
      caption: "Impression d'un participant de la masterclass",
    };
  }),
];
