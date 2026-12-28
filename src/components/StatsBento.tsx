import { Globe, Sparkles, TrendingUp, Users } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

function WaveDecor({ variant = 'waves' }: { variant?: 'waves' | 'rays' | 'arcs' }) {
  if (variant === 'rays') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 320 220"
        fill="none"
        className="pointer-events-none absolute right-0 top-0 h-full w-3/4 opacity-20"
      >
        <path
          d="M210 -20L340 -20L340 240L150 240Z"
          fill="white"
          fillOpacity="0.16"
        />
        <path
          d="M120 -20L170 -20L240 240L175 240Z"
          fill="white"
          fillOpacity="0.12"
        />
        <path
          d="M250 -20L310 -20L280 240L215 240Z"
          fill="white"
          fillOpacity="0.1"
        />
      </svg>
    );
  }

  if (variant === 'arcs') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 320 220"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        <circle
          cx="285"
          cy="35"
          r="95"
          stroke="currentColor"
          strokeWidth="22"
          strokeOpacity="0.14"
        />
        <circle
          cx="285"
          cy="35"
          r="150"
          stroke="currentColor"
          strokeWidth="18"
          strokeOpacity="0.1"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 220"
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
    >
      <path
        d="M-20 155C60 110 140 190 230 140C310 95 360 155 445 110"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="round"
        strokeOpacity="0.15"
      />
      <path
        d="M-20 95C80 50 150 125 250 80C330 45 380 95 445 60"
        stroke="currentColor"
        strokeWidth="20"
        strokeLinecap="round"
        strokeOpacity="0.1"
      />
    </svg>
  );
}

export function StatsBento() {
  return (
    <div className="relative overflow-hidden bg-[radial-gradient(ellipse_52%_42%_at_20%_46%,rgba(129,181,255,0.22)_0%,rgba(239,244,252,0)_72%),radial-gradient(ellipse_48%_38%_at_82%_56%,rgba(0,153,255,0.12)_0%,rgba(246,248,252,0)_74%),linear-gradient(180deg,#ffffff_0%,#eff4fc_48%,#f6f8fc_100%)] text-[#151814] pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="relative z-10 max-w-[1040px] mx-auto px-5 sm:px-8">
        {/* Bold display heading inspired by the reference bento graphic */}
        <div className="mb-6 sm:mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[clamp(1.9rem,4.8vw,3.35rem)] text-[#0b111e]">
            Des résultats,
            <span className="block text-[#0f5ecc]">pas des promesses.</span>
          </h2>
          <a
            href="#impressions"
            className="inline-flex items-center self-start sm:self-end rounded-full bg-white hover:bg-[#0f5ecc] border border-[#cfd8ec] hover:border-[#0f5ecc] px-5 py-2.5 text-[13.5px] font-semibold text-[#0b111e] hover:text-white shadow-[0_6px_18px_rgba(15,94,204,0.08)] transition-colors whitespace-nowrap"
          >
            Voir les témoignages →
          </a>
        </div>

        {/* Row 1 & Row 2: 2x2 large bento cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {/* Card 1: +50 élèves (Deep Cobalt) */}
          <article className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0f5ecc] to-[#0a4399] p-5 sm:p-6 min-h-[172px] flex flex-col justify-between text-white shadow-[0_14px_32px_rgba(15,94,204,0.18)] transition-transform duration-300 hover:-translate-y-1">
            <WaveDecor variant="waves" />
            <div className="relative z-10">
              <div className="font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.7rem,5.2vw,3.85rem)]">
                <AnimatedCounter target={50} />
              </div>
              <span className="inline-block -mt-1.5 -rotate-2 rounded-full bg-[#070b14] px-4 py-1 text-[13.5px] sm:text-[14.5px] font-bold text-white shadow-md">
                élèves accompagnés
              </span>
            </div>
            <div className="relative z-10 flex items-end justify-between gap-4 mt-4">
              <p className="text-[13.5px] sm:text-[14px] leading-snug text-white/90 max-w-[260px]">
                qui créent et vendent leurs propres produits digitaux en ligne.
              </p>
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-[13px] bg-white/18 backdrop-blur-sm border border-white/25 flex items-center justify-center shrink-0"
              >
                <Users className="w-5 h-5 text-white" />
              </span>
            </div>
          </article>

          {/* Card 2: Centaines de milliers de FCFA (Electric Azure) */}
          <article className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0099ff] to-[#006fd6] p-5 sm:p-6 min-h-[172px] flex flex-col justify-between text-white shadow-[0_14px_32px_rgba(0,153,255,0.2)] transition-transform duration-300 hover:-translate-y-1">
            <WaveDecor variant="rays" />
            <div className="relative z-10">
              <div className="font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.4rem,4.6vw,3.3rem)]">
                Centaines
              </div>
              <span className="inline-block -mt-1 -rotate-2 rounded-full bg-[#070b14] px-4 py-1 text-[13.5px] sm:text-[14.5px] font-bold text-white shadow-md">
                de milliers de FCFA
              </span>
            </div>
            <div className="relative z-10 flex items-end justify-between gap-4 mt-4">
              <p className="text-[13.5px] sm:text-[14px] leading-snug text-white/92 max-w-[265px]">
                générés avec le business digital, captures à l&apos;appui.
              </p>
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-[13px] bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center shrink-0"
              >
                <TrendingUp className="w-5 h-5 text-white" />
              </span>
            </div>
          </article>

          {/* Card 3: 100% organique (Luminous Sky Pop) */}
          <article className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#81b5ff] to-[#b5d6ff] p-5 sm:p-6 min-h-[172px] flex flex-col justify-between text-[#070b14] ring-1 ring-[#0f5ecc]/12 shadow-[0_14px_30px_rgba(15,94,204,0.12)] transition-transform duration-300 hover:-translate-y-1">
            <WaveDecor variant="waves" />
            <div className="relative z-10">
              <div className="font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.6rem,5vw,3.7rem)]">
                100<span className="text-[0.65em] font-bold ml-0.5">%</span>
              </div>
              <span className="inline-block -mt-1.5 -rotate-2 rounded-full bg-white px-4 py-1 text-[13.5px] sm:text-[14.5px] font-bold text-[#070b14] shadow-md">
                résultats organiques
              </span>
            </div>
            <div className="relative z-10 flex items-end justify-between gap-4 mt-4">
              <p className="text-[13.5px] sm:text-[14px] leading-snug text-[#0b111e]/85 max-w-[270px] font-medium">
                obtenus sans publicité payée grâce à une méthode claire et duplicable.
              </p>
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-[13px] bg-[#070b14]/10 border border-[#070b14]/15 flex items-center justify-center shrink-0"
              >
                <Sparkles className="w-5 h-5 text-[#070b14]" />
              </span>
            </div>
          </article>

          {/* Card 4: International (Warm Sand #f1ebdf token) */}
          <article className="relative overflow-hidden rounded-[24px] bg-[#f1ebdf] p-5 sm:p-6 min-h-[172px] flex flex-col justify-between text-[#070b14] ring-1 ring-[#151814]/10 shadow-[0_14px_30px_rgba(11,17,30,0.08)] transition-transform duration-300 hover:-translate-y-1">
            <WaveDecor variant="arcs" />
            <div className="relative z-10">
              <div className="font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.35rem,4.6vw,3.3rem)]">
                International
              </div>
              <span className="inline-block -mt-1 -rotate-2 rounded-full bg-white px-4 py-1 text-[13.5px] sm:text-[14.5px] font-bold text-[#070b14] shadow-md">
                audiences mondiales
              </span>
            </div>
            <div className="relative z-10 flex items-end justify-between gap-4 mt-4">
              <p className="text-[13.5px] sm:text-[14px] leading-snug text-[#151814]/85 max-w-[290px] font-medium">
                des audiences en Europe, en Amérique et dans les pays anglophones.
              </p>
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-[13px] bg-[#070b14]/10 border border-[#070b14]/12 flex items-center justify-center shrink-0"
              >
                <Globe className="w-5 h-5 text-[#070b14]" />
              </span>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
