import type { MediaItem } from '../data/siteData';

interface TestimonialWallProps {
  items: MediaItem[];
  onZoom: (items: MediaItem[], index: number) => void;
}

export function TestimonialWall({ items, onZoom }: TestimonialWallProps) {
  const duplicated = [...items, ...items];

  return (
    <div className="jc-wall-container jc-wall-mask h-[600px] max-w-[420px] mx-auto mt-6 overflow-hidden">
      <div className="jc-wall-track">
        {duplicated.map((item, idx) => {
          const originalIndex = idx % items.length;
          return (
            <figure
              key={`${item.id}-${idx}`}
              className="bg-white border border-[#e4e6f1] rounded-[18px] p-3 mb-4 shadow-[0_10px_26px_rgba(15,94,204,0.08)] transition-shadow duration-300 hover:shadow-[0_16px_36px_rgba(15,94,204,0.18)]"
            >
              <button
                type="button"
                onClick={() => onZoom(items, originalIndex)}
                aria-label={`Agrandir : ${item.caption}`}
                className="block w-full text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-2 rounded-xl"
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-[300px] object-contain rounded-xl bg-[#f5f6f3]"
                />
                <figcaption className="pt-2.5 px-1 text-[14px] font-medium text-[#151814] leading-snug">
                  {item.caption}
                </figcaption>
              </button>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
