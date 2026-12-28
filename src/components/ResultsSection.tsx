import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { MediaItem } from '../data/siteData';

const PLATFORM_ITEMS: MediaItem[] = [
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
    src: '/images/n_v3.jpg',
    caption: 'Ventes enregistrées sur Chariow',
  },
  {
    id: 'n_mk',
    src: '/images/n_mk.jpg',
    caption: 'Notification MakeTou : nouvelle vente réussie',
  },
  {
    id: 'n_nA',
    src: '/images/n_nA.jpg',
    caption: 'Notifications de ventes Chariow (1/3)',
  },
  {
    id: 'n_nB',
    src: '/images/n_nB.jpg',
    caption: 'Notifications de ventes Chariow (2/3)',
  },
  {
    id: 'n_nC',
    src: '/images/n_nC.jpg',
    caption: 'Notifications de ventes et de revenus Chariow (3/3)',
  },
  {
    id: 'p_mk',
    src: '/images/p_mk.webp',
    caption: 'Transactions MakeTou : ventes confirmées et demande de retrait de 75 620 XOF',
  },
];

const MOBILE_MONEY_ITEMS: MediaItem[] = [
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
    src: '/images/m_d5000.jpg',
    caption: 'Dépôt de 5 000 F reçu (2 oct.)',
  },
  {
    id: 'm_d3000b',
    src: '/images/m_d3000b.jpg',
    caption: 'Dépôt de 3 000 F reçu (3 oct.)',
  },
  {
    id: 'm_t10250',
    src: '/images/m_t10250.jpg',
    caption: 'Transfert de 10 250 F reçu (3 oct.)',
  },
  {
    id: 'p_ghiso',
    src: '/images/p_ghiso.webp',
    caption: 'Paiement de 2 500 F reçu par Mobile Money pour une formation, confirmé au client',
  },
];

interface CaptureDeckProps {
  items: MediaItem[];
  onZoom?: (items: MediaItem[], index: number) => void;
  testId: string;
}

function CaptureDeck({ items, onZoom, testId }: CaptureDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const [stackHeight, setStackHeight] = useState<number>(380);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const exitTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const fitHeight = useCallback(() => {
    const activeCard = cardRefs.current[activeIndex];
    if (activeCard && activeCard.offsetHeight > 0) {
      setStackHeight(activeCard.offsetHeight);
    }
  }, [activeIndex]);

  useLayoutEffect(() => {
    fitHeight();
  }, [fitHeight]);

  useEffect(() => {
    const onResize = () => fitHeight();
    window.addEventListener('resize', onResize);
    const t = window.setTimeout(fitHeight, 350);
    return () => {
      window.removeEventListener('resize', onResize);
      window.clearTimeout(t);
    };
  }, [fitHeight]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  const goNext = useCallback(() => {
    const prev = activeIndex;
    setExitingIndex(prev);
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
    }
    exitTimerRef.current = window.setTimeout(() => {
      setExitingIndex((curr) => (curr === prev ? null : curr));
    }, 550);
    setActiveIndex((prev + 1) % items.length);
  }, [activeIndex, items.length]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    if (Math.abs(endX - touchStartXRef.current) > 42) {
      goNext();
    }
    touchStartXRef.current = null;
  };

  return (
    <div
      data-testid={testId}
      data-count={items.length}
      className="flex flex-col items-center gap-3.5 mt-7"
    >
      {/* Fanned stacked card deck matching reference site interaction */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Voir la capture suivante"
        onClick={goNext}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{ height: `${stackHeight}px` }}
        className="relative isolate w-[min(360px,84vw)] mr-[20px] mt-[16px] mb-[10px] min-h-[220px] cursor-pointer select-none transition-[height] duration-400 ease-out focus-visible:outline-2 focus-visible:outline-[#0f5ecc] focus-visible:outline-offset-4 rounded-[18px]"
      >
        {/* Back fanned card #2 */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 rounded-[16px] bg-white border border-[#cddaf0] shadow-[0_14px_30px_rgba(15,44,96,0.08)] opacity-70 pointer-events-none translate-x-[20px] -translate-y-[16px] rotate-[4.6deg]"
        />
        {/* Back fanned card #1 */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] rounded-[16px] bg-white border border-[#cddaf0] shadow-[0_16px_34px_rgba(15,44,96,0.1)] pointer-events-none translate-x-[10px] -translate-y-[8px] rotate-[2.4deg]"
        />

        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isExiting = idx === exitingIndex && !isActive;

          return (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`absolute left-0 top-0 w-full rounded-[16px] overflow-hidden bg-white border border-[#d6e0f2] shadow-[0_22px_48px_rgba(11,17,30,0.14)] transition-[opacity,transform] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? 'opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0 pointer-events-auto z-30'
                  : isExiting
                    ? 'opacity-0 -translate-x-[70%] -rotate-12 pointer-events-none z-40'
                    : 'opacity-0 translate-y-3.5 scale-[0.96] pointer-events-none z-10'
              }`}
            >
              <div className="bg-[#f8faff]">
                <img
                  src={item.src}
                  alt={item.caption}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  onLoad={isActive ? fitHeight : undefined}
                  className="block w-auto h-auto max-w-full max-h-[66vh] mx-auto"
                />
              </div>
              <p className="px-4 py-3 text-[13.5px] leading-snug font-medium text-[#1b2435] bg-white border-t border-[#e5ecf7]">
                {item.caption}
              </p>
            </div>
          );
        })}
      </div>

      {/* Hint + live index counter */}
      <p className="text-[14px] text-[#272727] text-center">
        <strong className="font-bold text-[#0f5ecc]">
          Clique sur la capture pour voir la suivante
        </strong>{' '}
        <span className="tabular-nums font-semibold text-[#4f5b72]">
          ({activeIndex + 1} / {items.length})
        </span>
      </p>

      {/* Enlarge button */}
      {onZoom && (
        <button
          type="button"
          onClick={() => onZoom(items, activeIndex)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0f5ecc] hover:bg-[#0b111e] text-white font-semibold text-[14px] px-5 py-2.5 shadow-[0_10px_24px_rgba(15,94,204,0.25)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0f5ecc] focus-visible:outline-offset-2"
        >
          <Maximize2 className="w-4 h-4" aria-hidden="true" />
          <span>Agrandir la capture</span>
        </button>
      )}
    </div>
  );
}

const ALL_RESULTS_ITEMS: MediaItem[] = [...PLATFORM_ITEMS, ...MOBILE_MONEY_ITEMS];

interface ResultsSectionProps {
  onZoom?: (items: MediaItem[], index: number) => void;
}

export function ResultsSection({ onZoom }: ResultsSectionProps) {
  return (
    <section
      id="resultats"
      className="relative overflow-hidden py-18 sm:py-22 bg-[radial-gradient(ellipse_56%_44%_at_18%_42%,rgba(129,181,255,0.18)_0%,rgba(238,243,252,0)_72%),linear-gradient(180deg,#f3f6fc_0%,#eef3fc_52%,#edf1fa_100%)]"
    >
      <div className="relative z-10 max-w-[920px] mx-auto px-[18px] sm:px-6">
        <div className="flex flex-col items-center text-center">
          <h2 className="jc-heading-underline jc-heading-underline-center font-extrabold tracking-[-0.03em] leading-[1.08] text-[clamp(1.75rem,3.6vw,2.45rem)] text-[#0b111e]">
            Mes résultats personnels
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[16px] text-[#272727] leading-relaxed max-w-[540px]">
            Captures réelles issues de mes plateformes de vente et de mes
            paiements directs par Mobile Money.
          </p>
        </div>

        <CaptureDeck
          items={ALL_RESULTS_ITEMS}
          onZoom={onZoom}
          testId="results-combined-deck"
        />

        <p className="mt-8 max-w-[640px] mx-auto rounded-2xl bg-white/40 backdrop-blur-sm border border-[#d6e0f2]/75 px-5 py-3.5 text-[12.5px] sm:text-[13px] text-[#4f5b72] leading-[1.6] text-center">
          Résultats obtenus en organique, sans publicité payée. Les paiements
          Mobile Money présentés ne sont que quelques extraits des personnes qui
          ont payé directement. Chacun peut viser ces chiffres en appliquant la
          méthode ; les résultats varient et ne sont pas garantis.
        </p>
      </div>
    </section>
  );
}
