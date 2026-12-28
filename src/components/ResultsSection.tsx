import { Masonry } from './Masonry';
import type { MasonryItem } from '../utils/masonryLayout';

const PERSONAL_RESULTS_ITEMS: MasonryItem[] = [
  {
    id: 'r_maketou',
    img: '/images/r_maketou.webp',
    width: 540,
    height: 520,
    title: 'MakeTou · 92 004 XOF',
    description: 'Tableau de bord des ventes : 25 clients en organique',
    alt: 'Tableau de bord MakeTou : 92 004 XOF, 25 clients',
    category: 'platforms',
  },
  {
    id: 'r_chariow',
    img: '/images/r_chariow.webp',
    width: 540,
    height: 790,
    title: 'Chariow · 40 500 FCFA',
    description: 'Tableau de bord des ventes : 38 clients',
    alt: 'Tableau de bord Chariow : 40 500 F CFA, 38 clients',
    category: 'platforms',
  },
  {
    id: 'p_mk',
    img: '/images/p_mk.webp',
    width: 540,
    height: 700,
    title: 'Retrait MakeTou · 75 620 XOF',
    description: 'Transactions confirmées et demande de retrait',
    alt: 'Transactions MakeTou : ventes confirmées et demande de retrait de 75 620 XOF',
    category: 'platforms',
  },
  {
    id: 'r_client',
    img: '/images/r_client.webp',
    width: 540,
    height: 565,
    title: 'Paiement client Chariow',
    description: 'Paiement client confirmé sur la plateforme',
    alt: 'Paiement client confirmé sur Chariow',
    category: 'platforms',
  },
  {
    id: 'n_nA',
    img: '/images/n_nA.jpg',
    width: 540,
    height: 675,
    title: 'Notifications Chariow (1/3)',
    description: 'Ventes enregistrées en continu',
    alt: 'Notifications de ventes Chariow (1/3)',
    category: 'platforms',
  },
  {
    id: 'n_mk',
    img: '/images/n_mk.jpg',
    width: 540,
    height: 857,
    title: 'Nouvelle vente MakeTou',
    description: 'Notification de vente réussie',
    alt: 'Notification MakeTou : nouvelle vente réussie',
    category: 'platforms',
  },
  {
    id: 'n_nB',
    img: '/images/n_nB.jpg',
    width: 540,
    height: 478,
    title: 'Notifications Chariow (2/3)',
    description: 'Série de ventes confirmées',
    alt: 'Notifications de ventes Chariow (2/3)',
    category: 'platforms',
  },
  {
    id: 'n_nC',
    img: '/images/n_nC.jpg',
    width: 540,
    height: 569,
    title: 'Notifications Chariow (3/3)',
    description: 'Ventes et revenus cumulés',
    alt: 'Notifications de ventes et de revenus Chariow (3/3)',
    category: 'platforms',
  },
  {
    id: 'n_v3',
    img: '/images/n_v3.jpg',
    width: 540,
    height: 1208,
    title: 'Historique Chariow',
    description: 'Ventes enregistrées sur la plateforme',
    alt: 'Ventes enregistrées sur Chariow',
    category: 'platforms',
  },
  {
    id: 'm_momo10k',
    img: '/images/m_momo10k.webp',
    width: 540,
    height: 325,
    title: 'Mobile Money · 10 000 F',
    description: 'Transfert reçu le 11 octobre',
    alt: 'Transfert de 10 000 F reçu (11 oct.)',
    category: 'mobile_money',
  },
  {
    id: 'm_celtiis',
    img: '/images/m_celtiis.webp',
    width: 687,
    height: 265,
    title: 'Celtiis Cash · 5 100 F',
    description: 'Dépôt reçu le 27 novembre',
    alt: 'Dépôt de 5 100 F reçu (27 nov.)',
    category: 'mobile_money',
  },
  {
    id: 'm_depot28',
    img: '/images/m_depot28.webp',
    width: 540,
    height: 194,
    title: 'Mobile Money · 3 000 F',
    description: 'Dépôt reçu le 28 octobre',
    alt: 'Dépôt de 3 000 F reçu (28 oct.)',
    category: 'mobile_money',
  },
  {
    id: 'm_momo1',
    img: '/images/m_momo1.webp',
    width: 540,
    height: 199,
    title: 'Mobile Money · 3 000 F',
    description: 'Dépôt reçu le 1er octobre',
    alt: 'Dépôt de 3 000 F reçu (1er oct.)',
    category: 'mobile_money',
  },
  {
    id: 'm_t10250',
    img: '/images/m_t10250.jpg',
    width: 462,
    height: 102,
    title: 'Mobile Money · 10 250 F',
    description: 'Transfert reçu le 3 octobre',
    alt: 'Transfert de 10 250 F reçu (3 oct.)',
    category: 'mobile_money',
    span: 2,
  },
  {
    id: 'm_d3000b',
    img: '/images/m_d3000b.jpg',
    width: 462,
    height: 102,
    title: 'Mobile Money · 3 000 F',
    description: 'Dépôt reçu le 3 octobre',
    alt: 'Dépôt de 3 000 F reçu (3 oct.)',
    category: 'mobile_money',
    span: 2,
  },
  {
    id: 'm_d5000',
    img: '/images/m_d5000.jpg',
    width: 458,
    height: 60,
    title: 'Mobile Money · 5 000 F',
    description: 'Dépôt reçu le 2 octobre',
    alt: 'Dépôt de 5 000 F reçu (2 oct.)',
    category: 'mobile_money',
    span: 2,
  },
  {
    id: 'p_ghiso',
    img: '/images/p_ghiso.webp',
    width: 540,
    height: 980,
    title: 'Confirmation WhatsApp · 2 500 F',
    description: 'Paiement reçu par Mobile Money pour une formation',
    alt: 'Paiement de 2 500 F reçu par Mobile Money pour une formation, confirmé au client',
    category: 'mobile_money',
  },
];

export function ResultsSection() {
  return (
    <section
      id="resultats"
      className="relative overflow-hidden py-18 sm:py-22 bg-[radial-gradient(ellipse_54%_42%_at_16%_38%,rgba(129,181,255,0.16)_0%,rgba(238,243,252,0)_72%),linear-gradient(180deg,#f3f6fc_0%,#eef3fc_52%,#edf1fa_100%)]"
    >
      <div className="relative z-10 max-w-[1080px] mx-auto px-[18px] sm:px-6">
        {/* Editorial header */}
        <div className="mb-8 sm:mb-10">
          <div className="min-w-0">
            <h2 className="jc-heading-underline font-extrabold tracking-[-0.03em] leading-[1.08] text-[clamp(1.75rem,3.6vw,2.45rem)] text-[#0b111e] lg:whitespace-nowrap">
              Mes résultats personnels
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[16px] text-[#272727] leading-relaxed max-w-[500px]">
              Captures réelles issues de mes plateformes de vente et de mes
              paiements directs par Mobile Money.
            </p>
          </div>
        </div>

        {/* Interactive React Bits Masonry Gallery */}
        <div
          data-testid="results-masonry"
          data-count={PERSONAL_RESULTS_ITEMS.length}
          className="relative"
        >
          <Masonry
            items={PERSONAL_RESULTS_ITEMS}
            columns="auto"
            columnWidth={280}
            gap={16}
            radius={18}
            animateFrom="bottom"
            stagger={0.04}
            duration={0.58}
            bounce={0.14}
            blurToFocus
            revealOnScroll
            hoverEffect="lift"
            focusOnHover
            captions="hover"
            lightbox
            draggable
          />
        </div>

        {/* Restrained transparency note (hairline border, zero thick stripe cliché) */}
        <p className="mt-7 rounded-2xl bg-white/85 border border-[#d6e0f2] px-5 py-4 text-[14px] text-[#272727] leading-relaxed">
          Résultats obtenus en organique, sans publicité payée. Les paiements
          Mobile Money présentés ne sont que quelques extraits des personnes qui
          ont payé directement. Chacun peut viser ces chiffres en appliquant la
          méthode ; les résultats varient et ne sont pas garantis.
        </p>
      </div>
    </section>
  );
}
