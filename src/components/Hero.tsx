import { ArrowRight } from 'lucide-react';
import { AVATAR_JUDE, WHATSAPP_PAY_URL } from '../data/siteData';

function LaurelIcon({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="24"
      height="26"
      viewBox="0 0 26 28"
      fill="none"
      aria-hidden="true"
      className={
        flip
          ? 'scale-x-[-1] text-[#3083ec] shrink-0'
          : 'text-[#3083ec] shrink-0'
      }
    >
      <path
        d="M17.5 25.5C9.8 22.8 5.6 16 6.2 7.8C6.6 4.6 8.2 2.4 10.2 1.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M13 23.2C11.4 20.4 11.7 17.5 14 16C15.5 18.2 15.1 21.1 13 23.2Z"
        fill="currentColor"
      />
      <path
        d="M8.6 19.2C5.7 18.2 4.1 16 4.7 13.6C7 14.3 8.7 16.5 8.6 19.2Z"
        fill="currentColor"
      />
      <path
        d="M6.7 13.6C4.2 12.1 3.1 9.6 4 7.4C6.2 8.2 7.5 10.5 6.7 13.6Z"
        fill="currentColor"
      />
      <path
        d="M7.6 8.2C5.8 6.2 5.9 3.8 7.4 2.4C9 3.8 9.2 6 7.6 8.2Z"
        fill="currentColor"
      />
      <path
        d="M10.4 15.8C8.8 13.7 8.9 11 10.8 9.5C12.2 11.4 12.1 14 10.4 15.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="accueil"
      className="jc-hero-bg isolate relative pt-22 lg:pt-23 pb-0 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col">
        {/* Top recognition kicker with subtle laurels */}
        <div className="flex items-center justify-center gap-2.5 text-[12.5px] sm:text-[13px] font-medium text-[#272727] mb-2 lg:mb-3 relative z-10">
          <LaurelIcon />
          <span className="tracking-[0.01em] whitespace-nowrap">
            Entrepreneur digital · Formateur
          </span>
          <LaurelIcon flip />
        </div>

        {/* Oversized dual-font stacked headline placed behind portrait cutout */}
        <div className="text-center relative z-0 pointer-events-none select-none">
          <h1 className="leading-[0.94] tracking-[-0.03em] text-[#151814]">
            <span className="block font-medium text-[clamp(2.15rem,5vw,4.25rem)]">
              Salut, je suis Jude
            </span>
            <span className="jc-serif italic font-normal inline-flex items-baseline justify-center gap-x-[0.26em] sm:gap-x-[0.36em] lg:gap-x-[0.52em] text-[clamp(2.9rem,8.1vw,6.6rem)] leading-[0.88] tracking-[-0.02em] text-[#151814] mt-0.5">
              <span>Business</span>
              <span>Digital</span>
            </span>
          </h1>
        </div>

        {/* 3-column composition: portrait rises in front of the headline */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-end gap-3 lg:gap-4 -mt-4 sm:-mt-8 lg:-mt-14">
          {/* Left column: editorial statement + social proof avatars */}
          <div className="hidden lg:flex flex-col justify-end gap-5 self-stretch pb-12 pt-28">
            <p className="text-[14.5px] font-medium leading-relaxed text-[#0b111e] max-w-[295px]">
              Je t&apos;accompagne pour créer ton produit digital et le vendre en
              ligne, au pays comme à l&apos;international.
            </p>
            <div className="flex items-center gap-3.5">
              <div className="flex items-center -space-x-2.5 shrink-0">
                <img
                  src={AVATAR_JUDE}
                  alt=""
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-[#0f5ecc] text-white text-[12px] font-bold flex items-center justify-center border-2 border-white shadow-sm"
                >
                  M
                </span>
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-[#151814] text-white text-[12px] font-bold flex items-center justify-center border-2 border-white shadow-sm"
                >
                  J
                </span>
              </div>
              <p className="text-[12.5px] leading-snug text-[#272727] max-w-[205px]">
                Rejoint par <strong className="text-[#151814]">+50 élèves</strong>{' '}
                qui créent et vendent leurs produits digitaux.
              </p>
            </div>
          </div>

          {/* Center frameless transparent cutout portrait in front of headline */}
          <div className="relative z-20 mx-auto w-[min(285px,82vw)] sm:w-[440px] lg:w-[560px] xl:w-[610px] flex items-end justify-center pointer-events-none select-none overflow-hidden">
            <img
              src="/assets/aistudio/ced27cfd-dc47-4247-b083-1943b2aa8354_77ae3a3d.png"
              alt="Portrait de Jude Christ en chemise blanche, cravate noire et gilet sans manche beige"
              width={980}
              height={1080}
              loading="eager"
              className="block w-full h-auto -translate-x-[3.4%] object-contain object-bottom jc-portrait-mask lg:[mask-image:none] lg:[-webkit-mask-image:none]"
            />
            {/* Seamless white floor fade on desktop */}
            <div
              aria-hidden="true"
              className="jc-portrait-bottom-fade hidden lg:block absolute inset-x-0 bottom-0 h-[26%] pointer-events-none"
            />
          </div>

          {/* Right column: sleek dark pill CTA */}
          <div className="hidden lg:flex flex-col justify-end items-end self-stretch pb-12 pt-28 text-left">
            <div className="flex flex-col items-end gap-2">
              <a
                href={WHATSAPP_PAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#151814] hover:bg-[#0f5ecc] text-white font-semibold text-[14.5px] px-7 py-3.5 shadow-[0_12px_28px_rgba(21,24,20,0.22)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
              >
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Rejoindre l&apos;accompagnement</span>
              </a>
              <a
                href="#chiffres"
                className="text-[13px] font-medium text-[#272727] hover:text-[#0f5ecc] transition-colors pr-2"
              >
                En savoir plus ↓
              </a>
            </div>
          </div>

          {/* Mobile compact info stack directly below portrait */}
          <div className="lg:hidden relative z-30 flex flex-col items-center text-center gap-2.5 mt-1.5 sm:mt-3 pb-7">
            <div className="inline-flex items-center gap-2 bg-white border border-[#e4e6f1] rounded-full px-3.5 py-1.5 shadow-[0_6px_18px_rgba(15,94,204,0.12)]">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#0099ff] shrink-0"
              />
              <span className="text-[12px] font-semibold text-[#151814]">
                Promo ouverte · 15 000 FCFA
              </span>
            </div>

            <p className="text-[14px] leading-relaxed text-[#272727] max-w-[315px]">
              Je t&apos;accompagne pour créer ton produit digital et le vendre en
              ligne, au pays comme à l&apos;international.
            </p>

            <a
              href={WHATSAPP_PAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#151814] hover:bg-[#0f5ecc] text-white font-semibold text-[14px] px-6 py-3 shadow-[0_12px_26px_rgba(21,24,20,0.2)] transition-colors whitespace-nowrap"
            >
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Rejoindre l&apos;accompagnement</span>
            </a>

            <div className="flex items-center gap-2.5 pt-0.5">
              <div className="flex items-center -space-x-2 shrink-0">
                <img
                  src={AVATAR_JUDE}
                  alt=""
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full bg-[#0f5ecc] text-white text-[10.5px] font-bold flex items-center justify-center border-2 border-white shadow-sm"
                >
                  M
                </span>
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full bg-[#151814] text-white text-[10.5px] font-bold flex items-center justify-center border-2 border-white shadow-sm"
                >
                  J
                </span>
              </div>
              <p className="text-[12px] text-[#272727] text-left">
                <strong className="text-[#151814]">+50 élèves accompagnés</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
