import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MediaItem } from '../data/siteData';

interface LightboxProps {
  items: MediaItem[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
  const current = items[activeIndex];
  const hasMultiple = items.length > 1;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (hasMultiple && e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      } else if (hasMultiple && e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, hasMultiple, items.length, onClose, onNavigate]);

  if (!current) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0b111e]/94 backdrop-blur-sm flex flex-col items-center justify-center p-4 gap-3 cursor-zoom-out"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Fermer l'aperçu"
        className="fixed top-4 right-4 z-50 w-11 h-11 rounded-full bg-white text-[#151814] inline-flex items-center justify-center hover:bg-[#0099ff] hover:text-white transition-colors cursor-pointer shadow-lg"
      >
        <X className="w-5 h-5" />
      </button>

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex - 1 + items.length) % items.length);
            }}
            aria-label="Capture précédente"
            className="fixed left-3 md:left-6 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-white/95 text-[#151814] inline-flex items-center justify-center hover:bg-[#0099ff] hover:text-white transition-colors cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex + 1) % items.length);
            }}
            aria-label="Capture suivante"
            className="fixed right-3 md:right-6 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-white/95 text-[#151814] inline-flex items-center justify-center hover:bg-[#0099ff] hover:text-white transition-colors cursor-pointer shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <img
        src={current.src}
        alt={current.caption}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[82vh] max-w-[92vw] w-auto h-auto rounded-2xl cursor-default shadow-2xl border border-white/15"
      />

      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-[600px] text-center bg-white border border-[#e4e6f1] rounded-full px-5 py-2 text-[14px] font-medium text-[#151814] cursor-default shadow-lg"
      >
        <span>{current.caption}</span>
        {hasMultiple && (
          <span className="ml-2 text-[#0f5ecc] font-bold tabular-nums">
            ({activeIndex + 1} / {items.length})
          </span>
        )}
      </div>
    </div>
  );
}
