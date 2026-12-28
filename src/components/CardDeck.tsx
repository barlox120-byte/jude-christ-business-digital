import { useEffect, useRef, useState } from 'react';
import type { MediaItem } from '../data/siteData';

interface CardDeckProps {
  items: MediaItem[];
  onZoom: (items: MediaItem[], index: number) => void;
}

export function CardDeck({ items, onZoom }: CardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const [stackHeight, setStackHeight] = useState<number>(360);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const timeoutRef = useRef<number | null>(null);

  const measureActiveCard = (index: number) => {
    const el = cardRefs.current[index];
    if (el && el.offsetHeight > 0) {
      setStackHeight(el.offsetHeight);
    }
  };

  useEffect(() => {
    measureActiveCard(currentIndex);
    const activeEl = cardRefs.current[currentIndex];
    if (!activeEl || typeof ResizeObserver === 'undefined') {
      return;
    }
    const observer = new ResizeObserver(() => measureActiveCard(currentIndex));
    observer.observe(activeEl);
    return () => observer.disconnect();
  }, [currentIndex]);

  useEffect(() => {
    const onResize = () => measureActiveCard(currentIndex);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, [currentIndex]);

  const advance = () => {
    const prev = currentIndex;
    setExitingIndex(prev);
    const next = (prev + 1) % items.length;
    setCurrentIndex(next);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setExitingIndex(null);
    }, 550);
  };

  return (
    <div className="flex flex-col items-center gap-3 mt-7">
      <div
        role="button"
        tabIndex={0}
        onClick={advance}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            advance();
          }
        }}
        aria-label="Voir la capture suivante"
        style={{ height: `${stackHeight}px` }}
        className="jc-card-stack relative isolate w-[min(360px,84vw)] mr-[22px] mt-2 mb-4 min-h-[200px] cursor-pointer transition-[height] duration-400 focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-4 rounded-2xl"
      >
        {items.map((item, idx) => {
          const isActive = idx === currentIndex;
          const isExiting = idx === exitingIndex;

          return (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              aria-hidden={!isActive}
              className={`absolute left-0 top-0 w-full bg-white border border-[#e4e6f1] rounded-2xl overflow-hidden transition-all duration-[450ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                isActive
                  ? 'opacity-100 translate-y-0 scale-100 z-[3] pointer-events-auto shadow-[0_18px_40px_rgba(15,94,204,0.14)]'
                  : isExiting
                    ? 'opacity-0 -translate-x-[70%] -rotate-12 z-[4] pointer-events-none'
                    : 'opacity-0 translate-y-3.5 scale-[0.96] z-[1] pointer-events-none'
              }`}
            >
              <img
                src={item.src}
                alt={item.caption}
                decoding="async"
                onLoad={() => {
                  if (idx === currentIndex) {
                    measureActiveCard(idx);
                  }
                }}
                className="block w-auto h-auto max-w-full max-h-[72vh] mx-auto"
              />
              <p className="px-4 py-3 text-[13.5px] font-medium text-[#151814] bg-[#f5f6f3] border-t border-[#e4e6f1] leading-snug">
                {item.caption}
              </p>
            </div>
          );
        })}
      </div>

      <p className="text-[14.5px] text-[#272727] text-center">
        <strong className="text-[#0f5ecc] font-bold">
          Clique sur la capture pour voir la suivante
        </strong>{' '}
        <span className="tabular-nums text-[#888888] font-medium">
          ({currentIndex + 1} / {items.length})
        </span>
      </p>

      <button
        type="button"
        onClick={() => onZoom(items, currentIndex)}
        className="inline-flex items-center justify-center rounded-full jc-cobalt-bg hover:opacity-95 text-white font-bold text-[14.5px] px-7 py-3 shadow-[0_10px_24px_rgba(15,94,204,0.25)] cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#151814] focus-visible:outline-offset-2"
      >
        Agrandir la capture
      </button>
    </div>
  );
}
