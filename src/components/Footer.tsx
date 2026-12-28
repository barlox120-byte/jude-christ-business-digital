import { MessageCircle, Phone, Users } from 'lucide-react';
import {
  NAV_LINKS,
  WHATSAPP_GROUP_URL,
  WHATSAPP_INFO_URL,
  WHATSAPP_NUMBER,
} from '../data/siteData';

const TEL_HREF = `tel:${WHATSAPP_NUMBER.replace(/\s+/g, '')}`;

export function Footer() {
  return (
    <footer className="relative bg-white pt-1 pb-4 sm:pb-6 overflow-x-clip">
      <div className="max-w-[1280px] mx-auto px-3 sm:px-5">
        {/* Iconic rounded cobalt-royal blue card flowing seamlessly under the CTA card */}
        <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[linear-gradient(158deg,#1f6df2_0%,#145fe0_48%,#0f5ecc_100%)] text-[#f5f3ee] shadow-[0_24px_56px_-18px_rgba(15,94,204,0.34)]">
          {/* Top 3-column structured content matching reference composition */}
          <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.05fr_1.05fr_1fr] gap-10 lg:gap-8 px-6 sm:px-10 lg:px-14 pt-11 sm:pt-14 lg:pt-16 pb-6 sm:pb-10">
            {/* Column 1: Navigation */}
            <div>
              <span className="inline-block rounded-full bg-[#f5f3ee] text-[#0b111e] text-[12px] sm:text-[12.5px] font-bold px-3.5 py-1 tracking-[-0.01em] mb-4">
                navigation
              </span>
              <ul className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-block text-[19px] sm:text-[21px] font-bold leading-[1.32] tracking-[-0.02em] text-white hover:text-[#cce5ff] transition-colors focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3 rounded-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Accompagnement / Localisation */}
            <div>
              <span className="inline-block rounded-full bg-[#f5f3ee] text-[#0b111e] text-[12px] sm:text-[12.5px] font-bold px-3.5 py-1 tracking-[-0.01em] mb-4">
                formation
              </span>
              <div className="text-[19px] sm:text-[21px] font-bold leading-[1.3] tracking-[-0.02em] text-white">
                <p>Produits digitaux</p>
                <p className="tabular-nums">15 000 FCFA · En ligne</p>
              </div>
              <p className="mt-2 text-[13.5px] text-white/82">
                Bénin &amp; clients à l&apos;international
              </p>
              <a
                href="#offres"
                className="group relative inline-block mt-4 text-[14.5px] font-semibold text-white hover:text-[#cce5ff] transition-colors focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 rounded-sm"
              >
                <span>Voir l&apos;offre</span>
                <svg
                  viewBox="0 0 110 12"
                  fill="none"
                  aria-hidden="true"
                  className="block w-full h-2.5 -mt-0.5 text-white/85 group-hover:text-[#cce5ff]"
                >
                  <path
                    d="M2 7.5C28 2.5 76 1.5 108 6.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8 10.5C34 7 68 6.5 96 9.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeOpacity="0.65"
                  />
                </svg>
              </a>
            </div>

            {/* Column 3: Contact */}
            <div className="sm:col-span-2 lg:col-span-1">
              <span className="inline-block rounded-full bg-[#f5f3ee] text-[#0b111e] text-[12px] sm:text-[12.5px] font-bold px-3.5 py-1 tracking-[-0.01em] mb-4">
                contact
              </span>
              <div className="flex flex-col items-start gap-1 text-[19px] sm:text-[21px] font-bold leading-[1.3] tracking-[-0.02em] text-white">
                <a
                  href={WHATSAPP_INFO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#cce5ff] transition-colors focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3 rounded-sm"
                >
                  Écris sur WhatsApp*
                </a>
                <a
                  href={TEL_HREF}
                  className="hover:text-[#cce5ff] transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3 rounded-sm"
                >
                  {WHATSAPP_NUMBER}
                </a>
                <a
                  href={WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 text-[14px] sm:text-[15px] font-semibold text-[#e6f1ff] underline underline-offset-4 decoration-white/60 hover:text-white hover:decoration-white transition-colors focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3 rounded-sm"
                >
                  Rejoindre le groupe WhatsApp
                </a>
              </div>
              <p className="mt-2.5 text-[12.5px] sm:text-[13px] text-white/80 leading-snug">
                *Réponse rapide directement sur WhatsApp.
              </p>

              {/* Clean rounded square/circle real contact icon buttons matching reference */}
              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={WHATSAPP_INFO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Écrire à Jude Christ sur WhatsApp"
                  title="WhatsApp"
                  className="w-9 h-9 rounded-[9px] bg-[#f5f3ee] hover:bg-white text-[#0f5ecc] flex items-center justify-center shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
                >
                  <MessageCircle className="w-[18px] h-[18px] stroke-[2.3]" />
                </a>
                <a
                  href={WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rejoindre le groupe WhatsApp"
                  title="Groupe WhatsApp"
                  className="w-9 h-9 rounded-[9px] border-2 border-[#f5f3ee]/85 hover:bg-[#f5f3ee] text-white hover:text-[#0f5ecc] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
                >
                  <Users className="w-[17px] h-[17px] stroke-[2.2]" />
                </a>
                <a
                  href={TEL_HREF}
                  aria-label={`Appeler le ${WHATSAPP_NUMBER}`}
                  title={WHATSAPP_NUMBER}
                  className="w-9 h-9 rounded-full bg-[#f5f3ee] hover:bg-white text-[#0f5ecc] flex items-center justify-center shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
                >
                  <Phone className="w-[17px] h-[17px] stroke-[2.3]" />
                </a>
              </div>
            </div>
          </div>

          {/* Monumental cropped cursive-editorial bottom wordmark + playful die-cut stickers */}
          <div className="relative pt-10 sm:pt-14 lg:pt-16 overflow-hidden select-none">
            {/* Playful die-cut sticker 1: Left orange burst ("GO!") */}
            <div
              aria-hidden="true"
              className="absolute left-[1.5%] sm:left-[2.2%] bottom-[16%] sm:bottom-[20%] w-[56px] sm:w-[86px] lg:w-[98px] -rotate-[12deg] z-20 transition-transform duration-300 hover:scale-110 hover:rotate-0"
            >
              <svg viewBox="0 0 110 92" fill="none" className="w-full h-auto drop-shadow-[0_6px_14px_rgba(8,22,56,0.28)]">
                <path
                  d="M55 4L66 24L90 12L82 36L106 44L82 54L94 78L68 68L58 88L46 66L20 80L30 56L4 46L28 36L16 14L42 26L55 4Z"
                  fill="#f26b3a"
                  stroke="#f5f3ee"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <text
                  x="55"
                  y="54"
                  textAnchor="middle"
                  fill="#f5f3ee"
                  fontSize="24"
                  fontWeight="900"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  letterSpacing="-0.03em"
                >
                  GO!
                </text>
              </svg>
            </div>

            {/* Playful die-cut sticker 2: Soft sky-blue smiley circle */}
            <div
              aria-hidden="true"
              className="absolute left-[22%] sm:left-[24%] top-[6%] sm:top-[2%] w-[46px] sm:w-[74px] lg:w-[86px] rotate-[10deg] z-20 transition-transform duration-300 hover:scale-110 hover:rotate-0"
            >
              <svg viewBox="0 0 88 88" fill="none" className="w-full h-auto drop-shadow-[0_8px_16px_rgba(8,22,56,0.25)]">
                <circle cx="44" cy="44" r="39" fill="#81b5ff" stroke="#f5f3ee" strokeWidth="4" />
                <circle cx="44" cy="44" r="32" fill="none" stroke="#f5f3ee" strokeWidth="1.8" strokeOpacity="0.85" />
                <path d="M32 30V41" stroke="#f5f3ee" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M56 30V41" stroke="#f5f3ee" strokeWidth="4.5" strokeLinecap="round" />
                <path
                  d="M25 51C30 62 58 62 63 51"
                  stroke="#f5f3ee"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Playful die-cut sticker 3: Deep berry sparkle heart */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[43%] top-[34%] w-[68px] lg:w-[82px] -rotate-[8deg] z-20 transition-transform duration-300 hover:scale-110 hover:rotate-0"
            >
              <svg viewBox="0 0 92 84" fill="none" className="w-full h-auto drop-shadow-[0_8px_16px_rgba(8,22,56,0.28)]">
                <path
                  d="M46 74C46 74 12 52 12 28C12 16 21 8 32 8C39 8 44 12 46 18C48 12 53 8 60 8C71 8 80 16 80 28C80 52 46 74 46 74Z"
                  fill="#a62b4d"
                  stroke="#f5f3ee"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path d="M22 14L24.5 20L30.5 22.5L24.5 25L22 31L19.5 25L13.5 22.5L19.5 20L22 14Z" fill="#f5f3ee" />
                <path d="M72 44L73.8 48.5L78.3 50.3L73.8 52.1L72 56.6L70.2 52.1L65.7 50.3L70.2 48.5L72 44Z" fill="#f5f3ee" />
              </svg>
            </div>

            {/* Playful die-cut sticker 4: "100" underlined badge (100% organique) */}
            <div
              aria-hidden="true"
              className="absolute right-[24%] sm:right-[30%] top-[4%] sm:top-[0%] w-[58px] sm:w-[82px] lg:w-[96px] -rotate-[12deg] z-20 transition-transform duration-300 hover:scale-110 hover:rotate-0"
            >
              <svg viewBox="0 0 112 84" fill="none" className="w-full h-auto drop-shadow-[0_8px_16px_rgba(8,22,56,0.26)]">
                <rect
                  x="6"
                  y="6"
                  width="100"
                  height="72"
                  rx="24"
                  fill="#e4a8f0"
                  stroke="#f5f3ee"
                  strokeWidth="4"
                />
                <text
                  x="56"
                  y="49"
                  textAnchor="middle"
                  fill="#7b1c48"
                  fontSize="36"
                  fontWeight="900"
                  fontStyle="italic"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  letterSpacing="-0.06em"
                >
                  100
                </text>
                <path
                  d="M24 58C42 54 70 53 88 57"
                  stroke="#7b1c48"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M29 66C45 63 67 62 82 65"
                  stroke="#7b1c48"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Playful die-cut sticker 5: Emerald growth badge */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[52%] bottom-[8%] w-[64px] lg:w-[76px] rotate-[6deg] z-20 transition-transform duration-300 hover:scale-110 hover:rotate-0"
            >
              <svg viewBox="0 0 88 68" fill="none" className="w-full h-auto drop-shadow-[0_6px_14px_rgba(8,22,56,0.28)]">
                <rect
                  x="5"
                  y="5"
                  width="78"
                  height="58"
                  rx="26"
                  fill="#1f6f50"
                  stroke="#f5f3ee"
                  strokeWidth="4.5"
                />
                <path
                  d="M24 44L38 30L49 40L64 24"
                  stroke="#f5f3ee"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M52 24H64V36"
                  stroke="#f5f3ee"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Playful die-cut sticker 6: Dark ink growth/zap emblem */}
            <div
              aria-hidden="true"
              className="absolute right-[8%] sm:right-[13%] top-[24%] sm:top-[22%] w-[46px] sm:w-[70px] lg:w-[82px] rotate-[11deg] z-20 transition-transform duration-300 hover:scale-110 hover:rotate-0"
            >
              <svg viewBox="0 0 88 88" fill="none" className="w-full h-auto drop-shadow-[0_8px_16px_rgba(8,22,56,0.3)]">
                <rect
                  x="8"
                  y="8"
                  width="72"
                  height="72"
                  rx="20"
                  fill="#0b111e"
                  stroke="#f5f3ee"
                  strokeWidth="4.5"
                />
                <path
                  d="M49 20L28 48H43L39 68L60 40H45L49 20Z"
                  fill="#0099ff"
                  stroke="#f5f3ee"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Massive cropped cream-white italic editorial script wordmark */}
            <div className="relative z-10 text-center -mb-[0.14em] sm:-mb-[0.16em] px-2">
              <div className="jc-serif italic font-semibold text-[clamp(4.1rem,17.5vw,15rem)] leading-[0.78] tracking-[-0.03em] text-[#f5f3ee] whitespace-nowrap">
                Jude Christ
              </div>
            </div>

            {/* Compact dark corner pills matching reference "credits" badge */}
            <div className="absolute left-3 right-3 sm:left-4 sm:right-4 bottom-2.5 sm:bottom-3 z-30 flex flex-wrap items-center justify-between gap-2">
              <a
                href="https://cyprienmevi.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-[#0b111e] hover:bg-[#1a2438] text-[#f5f3ee] text-[10.5px] sm:text-[11.5px] font-bold px-3 py-1 tracking-[-0.01em] shadow-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              >
                Site créé par MEVI Cyprien
              </a>
              <span className="inline-block rounded-full bg-[#0b111e] text-[#f5f3ee] text-[10.5px] sm:text-[11.5px] font-bold px-3 py-1 tracking-[-0.01em] shadow-sm whitespace-nowrap">
                © 2026 Jude Christ
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
