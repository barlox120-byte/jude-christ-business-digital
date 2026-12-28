import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FlexCarousel, type FlexCarouselHandle } from './FlexCarousel';
import type { MediaItem } from '../data/siteData';
import type { FlexCarouselItem } from '../utils/flexCarouselMath';

const STUDENT_CAROUSEL_ITEMS: FlexCarouselItem[] = [
  {
    id: 'e_michel',
    src: '/images/e_michel.webp',
    aspect: 540 / 850,
    title: 'Michel · 66 000 XOF',
    subtitle: '3 clients pour sa formation en montage vidéo',
    alt: 'Michel : 66 000 XOF avec 3 clients pour sa formation en montage vidéo',
  },
  {
    id: 'e_mathieu',
    src: '/images/e_mathieu.webp',
    aspect: 540 / 545,
    title: 'Mathieu · 34 425 FCFA',
    subtitle: 'Revenus enregistrés sur Chariow',
    alt: 'Mathieu : 34 425 FCFA de revenus sur Chariow',
  },
  {
    id: 'e_jeanot',
    src: '/images/e_jeanot.webp',
    aspect: 540 / 985,
    title: 'Jeanot Design',
    subtitle: 'Lance sa propre formation en ligne',
    alt: 'Jeanot Design lance sa propre formation',
  },
  {
    id: 's_jeanot',
    src: '/images/s_jeanot.jpg',
    aspect: 540 / 1208,
    title: 'Jeanot Design · Première vente',
    subtitle: 'Remercie pour la formation après sa première vente',
    alt: 'Jeanot Design remercie pour la formation après sa première vente',
  },
  {
    id: 's_milo',
    src: '/images/s_milo.jpg',
    aspect: 540 / 1208,
    title: 'Jeanot Design · Réalisations',
    subtitle: 'Premiers résultats partagés après la formation',
    alt: 'Jeanot Design partage ses premières réalisations après la formation',
  },
  {
    id: 's_merci',
    src: '/images/s_merci.jpg',
    aspect: 540 / 1208,
    title: 'Jeanot Design · Remerciements',
    subtitle: 'Message de gratitude à son coach',
    alt: 'Jeanot Design remercie son coach',
  },
  {
    id: 'p_dovi',
    src: '/images/p_dovi.webp',
    aspect: 540 / 1023,
    title: 'De 1 000 à 20 000 FCFA',
    subtitle: 'Publication Facebook après la formation',
    alt: 'Publication Facebook : de 1 000 FCFA à 20 000 FCFA après la formation, avec remerciements au coach Jude Christ',
  },
  {
    id: 'p_vente',
    src: '/images/p_vente.webp',
    aspect: 540 / 980,
    title: 'Jeanot Design · Nouvelle vente',
    subtitle: 'Encore une vente grâce à la formation',
    alt: 'Jeanot Design : encore une vente grâce à la formation',
  },
  {
    id: 'p_matin',
    src: '/images/p_matin.webp',
    aspect: 540 / 980,
    title: 'Jeanot Design · MakeTou',
    subtitle: 'Nouvelle vente reçue ce matin',
    alt: 'Jeanot Design : nouvelle vente reçue sur MakeTou ce matin',
  },
];

const STUDENT_PREVIEW_ITEMS: MediaItem[] = STUDENT_CAROUSEL_ITEMS.map((item) => ({
  id: item.id ?? item.src,
  src: item.src,
  caption: item.alt || item.title || '',
}));

interface StudentResultsSectionProps {
  onZoom: (items: MediaItem[], index: number) => void;
}

export function StudentResultsSection({ onZoom }: StudentResultsSectionProps) {
  const carouselRef = useRef<FlexCarouselHandle | null>(null);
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

  return (
    <section
      id="eleves"
      className="relative overflow-hidden pt-16 pb-16 sm:pt-22 sm:pb-20 bg-[radial-gradient(ellipse_66%_56%_at_50%_54%,rgba(15,94,204,0.12)_0%,rgba(129,181,255,0.16)_36%,rgba(236,242,252,0)_74%),linear-gradient(180deg,#edf1fa_0%,#e8effc_52%,#f4f7fc_100%)]"
    >
      <div className="max-w-[1080px] mx-auto px-[18px] sm:px-6 mb-1 sm:mb-2">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="min-w-0">
            <h2 className="jc-heading-underline font-extrabold tracking-[-0.03em] leading-[1.08] text-[clamp(1.85rem,4vw,2.7rem)] text-[#0b111e] lg:whitespace-nowrap">
              Les résultats de mes élèves
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[16.5px] text-[#272727] leading-relaxed max-w-[540px]">
              Des personnes accompagnées, avec leurs propres captures. Fais
              glisser la rangée ou clique sur une capture pour l&apos;agrandir.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0 pb-1">
            <button
              type="button"
              onClick={() => carouselRef.current?.prev()}
              aria-label="Capture précédente"
              className="flex-carousel__nav-btn"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => carouselRef.current?.next()}
              aria-label="Capture suivante"
              className="flex-carousel__nav-btn"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-width React Bits FlexCarousel — oversized 3D liquid glass showcase */}
      <div className="relative w-full h-[clamp(600px,78vh,740px)]">
        <FlexCarousel
          ref={carouselRef}
          items={STUDENT_CAROUSEL_ITEMS}
          preset="liquid"
          intro="rise"
          cardHeight={isMobile ? 0.56 : 0.62}
          gap={isMobile ? 16 : 22}
          radius={isMobile ? 18 : 22}
          bend={isMobile ? 0.28 : 0.44}
          reach={isMobile ? 0.42 : 0.34}
          tilt={isMobile ? 38 : 54}
          lensWidth={isMobile ? 0.88 : 0.72}
          lensHeight={isMobile ? 1.4 : 1.15}
          dispersion={isMobile ? 0.22 : 0.52}
          liquid={0.35}
          followCursor={!isMobile}
          squeeze={0.22}
          focusOnClick={false}
          onSelect={(index) => onZoom(STUDENT_PREVIEW_ITEMS, index)}
          captions
          dots
          captureWheel={false}
          ariaLabel="Galerie des résultats de mes élèves"
        />
      </div>

      <div className="mt-2 flex justify-center">
        <a
          href="#impressions"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#5c677d] hover:text-[#0f5ecc] transition-colors py-1.5 px-3 rounded-full focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-2"
        >
          <span>Passer aux témoignages</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
