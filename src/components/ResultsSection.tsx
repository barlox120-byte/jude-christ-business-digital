import { useEffect, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { DepthCarousel, type DepthCarouselItem } from './DepthCarousel';
import type { MediaItem } from '../data/siteData';

interface PersonalResultItem extends DepthCarouselItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'platforms' | 'mobile_money';
}

const PERSONAL_RESULTS_ITEMS: PersonalResultItem[] = [
  {
    id: 'r_maketou',
    image: '/images/r_maketou.webp',
    title: 'MakeTou · 92 004 XOF',
    subtitle: 'Tableau de bord des ventes : 25 clients en organique',
    alt: 'Tableau de bord MakeTou : 92 004 XOF, 25 clients',
    category: 'platforms',
  },
  {
    id: 'r_chariow',
    image: '/images/r_chariow.webp',
    title: 'Chariow · 40 500 FCFA',
    subtitle: 'Tableau de bord des ventes : 38 clients',
    alt: 'Tableau de bord Chariow : 40 500 F CFA, 38 clients',
    category: 'platforms',
  },
  {
    id: 'p_mk',
    image: '/images/p_mk.webp',
    title: 'Retrait MakeTou · 75 620 XOF',
    subtitle: 'Transactions confirmées et demande de retrait',
    alt: 'Transactions MakeTou : ventes confirmées et demande de retrait de 75 620 XOF',
    category: 'platforms',
  },
  {
    id: 'r_client',
    image: '/images/r_client.webp',
    title: 'Paiement client Chariow',
    subtitle: 'Paiement client confirmé sur la plateforme',
    alt: 'Paiement client confirmé sur Chariow',
    category: 'platforms',
  },
  {
    id: 'n_nA',
    image: '/images/n_nA.jpg',
    title: 'Notifications Chariow (1/3)',
    subtitle: 'Ventes enregistrées en continu',
    alt: 'Notifications de ventes Chariow (1/3)',
    category: 'platforms',
  },
  {
    id: 'n_mk',
    image: '/images/n_mk.jpg',
    title: 'Nouvelle vente MakeTou',
    subtitle: 'Notification de vente réussie',
    alt: 'Notification MakeTou : nouvelle vente réussie',
    category: 'platforms',
  },
  {
    id: 'n_nB',
    image: '/images/n_nB.jpg',
    title: 'Notifications Chariow (2/3)',
    subtitle: 'Série de ventes confirmées',
    alt: 'Notifications de ventes Chariow (2/3)',
    category: 'platforms',
  },
  {
    id: 'n_nC',
    image: '/images/n_nC.jpg',
    title: 'Notifications Chariow (3/3)',
    subtitle: 'Ventes et revenus cumulés',
    alt: 'Notifications de ventes et de revenus Chariow (3/3)',
    category: 'platforms',
  },
  {
    id: 'n_v3',
    image: '/images/n_v3.jpg',
    title: 'Historique Chariow',
    subtitle: 'Ventes enregistrées sur la plateforme',
    alt: 'Ventes enregistrées sur Chariow',
    category: 'platforms',
  },
  {
    id: 'm_momo10k',
    image: '/images/m_momo10k.webp',
    title: 'Mobile Money · 10 000 F',
    subtitle: 'Transfert reçu le 11 octobre',
    alt: 'Transfert de 10 000 F reçu (11 oct.)',
    category: 'mobile_money',
  },
  {
    id: 'm_celtiis',
    image: '/images/m_celtiis.webp',
    title: 'Celtiis Cash · 5 100 F',
    subtitle: 'Dépôt reçu le 27 novembre',
    alt: 'Dépôt de 5 100 F reçu (27 nov.)',
    category: 'mobile_money',
  },
  {
    id: 'm_depot28',
    image: '/images/m_depot28.webp',
    title: 'Mobile Money · 3 000 F',
    subtitle: 'Dépôt reçu le 28 octobre',
    alt: 'Dépôt de 3 000 F reçu (28 oct.)',
    category: 'mobile_money',
  },
  {
    id: 'm_momo1',
    image: '/images/m_momo1.webp',
    title: 'Mobile Money · 3 000 F',
    subtitle: 'Dépôt reçu le 1er octobre',
    alt: 'Dépôt de 3 000 F reçu (1er oct.)',
    category: 'mobile_money',
  },
  {
    id: 'm_t10250',
    image: '/images/m_t10250.jpg',
    title: 'Mobile Money · 10 250 F',
    subtitle: 'Transfert reçu le 3 octobre',
    alt: 'Transfert de 10 250 F reçu (3 oct.)',
    category: 'mobile_money',
  },
  {
    id: 'm_d3000b',
    image: '/images/m_d3000b.jpg',
    title: 'Mobile Money · 3 000 F',
    subtitle: 'Dépôt reçu le 3 octobre',
    alt: 'Dépôt de 3 000 F reçu (3 oct.)',
    category: 'mobile_money',
  },
  {
    id: 'm_d5000',
    image: '/images/m_d5000.jpg',
    title: 'Mobile Money · 5 000 F',
    subtitle: 'Dépôt reçu le 2 octobre',
    alt: 'Dépôt de 5 000 F reçu (2 oct.)',
    category: 'mobile_money',
  },
  {
    id: 'p_ghiso',
    image: '/images/p_ghiso.webp',
    title: 'Confirmation WhatsApp · 2 500 F',
    subtitle: 'Paiement reçu par Mobile Money pour une formation',
    alt: 'Paiement de 2 500 F reçu par Mobile Money pour une formation, confirmé au client',
    category: 'mobile_money',
  },
];

const PREVIEW_ITEMS: MediaItem[] = PERSONAL_RESULTS_ITEMS.map((item) => ({
  id: item.id,
  src: item.image,
  caption: item.alt || item.title,
}));

interface ResultsSectionProps {
  onZoom?: (items: MediaItem[], index: number) => void;
}

export function ResultsSection({ onZoom }: ResultsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 640px)').matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const current = PERSONAL_RESULTS_ITEMS[activeIndex] || PERSONAL_RESULTS_ITEMS[0];

  return (
    <section
      id="resultats"
      className="relative overflow-hidden py-18 sm:py-22 bg-[radial-gradient(ellipse_56%_44%_at_18%_42%,rgba(129,181,255,0.18)_0%,rgba(238,243,252,0)_72%),linear-gradient(180deg,#f3f6fc_0%,#eef3fc_52%,#edf1fa_100%)]"
    >
      <div className="relative z-10 max-w-[1080px] mx-auto px-[18px] sm:px-6">
        {/* Editorial header */}
        <div className="mb-6 sm:mb-8">
          <div className="min-w-0">
            <h2 className="jc-heading-underline font-extrabold tracking-[-0.03em] leading-[1.08] text-[clamp(1.75rem,3.6vw,2.45rem)] text-[#0b111e] lg:whitespace-nowrap">
              Mes résultats personnels
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[16px] text-[#272727] leading-relaxed max-w-[520px]">
              Captures réelles issues de mes plateformes de vente et de mes
              paiements directs par Mobile Money. Fais glisser ou clique sur la
              capture au premier plan pour l&apos;agrandir.
            </p>
          </div>
        </div>

        {/* Interactive 3D React Bits DepthCarousel */}
        <div
          data-testid="results-depth-carousel"
          data-count={PERSONAL_RESULTS_ITEMS.length}
          className="relative h-[430px] sm:h-[520px]"
        >
          <DepthCarousel
            items={PERSONAL_RESULTS_ITEMS}
            cardWidth={isMobile ? 270 : 340}
            cardHeight={isMobile ? 350 : 440}
            radius={22}
            tint="#1a3466"
            depth={isMobile ? 165 : 220}
            spread={isMobile ? 60 : 95}
            tilt={isMobile ? 18 : 22}
            tiltDirection="right"
            perspective={1400}
            visibleCards={isMobile ? 3 : 4}
            falloff={0.14}
            blur={4}
            imageFit="contain"
            captureWheel={false}
            autoplay
            autoplayDelay={4200}
            loop
            showControls
            showIndicators={false}
            onChange={(idx) => setActiveIndex(idx)}
            onSelect={(idx) => onZoom?.(PREVIEW_ITEMS, idx)}
          />
        </div>

        {/* Active slide caption, counter & fullscreen trigger */}
        <div className="mt-2 flex flex-col items-center text-center gap-1.5">
          <p className="text-[16px] font-bold tracking-[-0.015em] text-[#0b111e]">
            {current.title}
          </p>
          <p className="text-[13.5px] text-[#4f5b72] max-w-[440px]">
            {current.subtitle}
          </p>
          <div className="mt-1.5 inline-flex items-center gap-3">
            <span className="text-[12px] font-bold tabular-nums text-[#0f5ecc] bg-white border border-[#d6e0f2] rounded-full px-3 py-1">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(PERSONAL_RESULTS_ITEMS.length).padStart(2, '0')}
            </span>
            {onZoom && (
              <button
                type="button"
                onClick={() => onZoom(PREVIEW_ITEMS, activeIndex)}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0b111e] hover:text-[#0f5ecc] bg-white hover:bg-[#f0f5ff] border border-[#d6e0f2] rounded-full px-3 py-1 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Agrandir</span>
              </button>
            )}
          </div>
        </div>

        {/* Restrained transparency note (hairline border) */}
        <p className="mt-8 rounded-2xl bg-white/85 border border-[#d6e0f2] px-5 py-4 text-[14px] text-[#272727] leading-relaxed">
          Résultats obtenus en organique, sans publicité payée. Les paiements
          Mobile Money présentés ne sont que quelques extraits des personnes qui
          ont payé directement. Chacun peut viser ces chiffres en appliquant la
          méthode ; les résultats varient et ne sont pas garantis.
        </p>
      </div>
    </section>
  );
}
