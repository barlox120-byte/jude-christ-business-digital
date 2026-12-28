import { useId } from 'react';
import { ArrowUpRight, Users } from 'lucide-react';
import { WHATSAPP_GROUP_URL, WHATSAPP_PAY_URL } from '../data/siteData';

function EnvelopeGraphic() {
  const uid = useId().replace(/:/g, '');
  const filterId = `jc-env-flap-shadow-${uid}`;
  const bodyGradId = `jc-env-body-${uid}`;
  const flapGradId = `jc-env-flap-${uid}`;
  const leftFoldGradId = `jc-env-fold-l-${uid}`;
  const rightFoldGradId = `jc-env-fold-r-${uid}`;
  const bottomFoldGradId = `jc-env-fold-b-${uid}`;
  const clipId = `jc-env-clip-${uid}`;

  return (
    <svg
      viewBox="0 0 420 300"
      fill="none"
      className="w-full h-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        {/* Soft realistic drop shadow cast by the top closing flap */}
        <filter id={filterId} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="10"
            floodColor="#8d82a8"
            floodOpacity="0.24"
          />
        </filter>

        {/* Soft matte white paper gradients with subtle lilac/porcelain shading matching reference */}
        <linearGradient id={bodyGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f5eff9" />
        </linearGradient>

        <linearGradient id={leftFoldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#faf7fc" />
          <stop offset="72%" stopColor="#f0e8f4" />
          <stop offset="100%" stopColor="#e5dce9" />
        </linearGradient>

        <linearGradient id={rightFoldGradId} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="68%" stopColor="#f2ebf6" />
          <stop offset="100%" stopColor="#e7deec" />
        </linearGradient>

        <linearGradient id={bottomFoldGradId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f4edf7" />
        </linearGradient>

        <linearGradient id={flapGradId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="75%" stopColor="#fcf9fe" />
          <stop offset="100%" stopColor="#f2ebf7" />
        </linearGradient>

        <clipPath id={clipId}>
          <rect x="6" y="6" width="408" height="288" rx="22" />
        </clipPath>
      </defs>

      {/* Main rounded envelope body */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="6" y="6" width="408" height="288" rx="22" fill={`url(#${bodyGradId})`} />

        {/* Left inner diagonal wing */}
        <polygon points="6,18 210,164 6,294" fill={`url(#${leftFoldGradId})`} />

        {/* Right inner diagonal wing */}
        <polygon points="414,18 210,164 414,294" fill={`url(#${rightFoldGradId})`} />

        {/* Subtle crease lines along lower triangle */}
        <path
          d="M6 294 L210 158 L414 294"
          stroke="#dcd1e3"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />

        {/* Bottom overlapping center fold */}
        <path
          d="M6 294 L192 162 Q210 149 228 162 L414 294 Z"
          fill={`url(#${bottomFoldGradId})`}
        />
        <path
          d="M6 294 L192 162 Q210 149 228 162 L414 294"
          stroke="#e2d9e8"
          strokeWidth="1.2"
          strokeOpacity="0.7"
          fill="none"
        />

        {/* Top closing triangular flap with soft realistic paper shadow */}
        <g filter={`url(#${filterId})`}>
          <path
            d="M4 18 Q6 6 24 6 H396 Q414 6 416 18 L234 188 Q210 210 186 188 Z"
            fill={`url(#${flapGradId})`}
          />
        </g>

        {/* Crisp luminous specular edge highlight along top lip */}
        <path
          d="M22 7.5 H398"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeOpacity="0.95"
          strokeLinecap="round"
        />
      </g>

      {/* Ultra-subtle outer rim highlight */}
      <rect
        x="6"
        y="6"
        width="408"
        height="288"
        rx="22"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeOpacity="0.9"
      />
    </svg>
  );
}

export function FinalCtaBanner() {
  return (
    <section
      aria-labelledby="cta-final-heading"
      className="relative bg-white pt-14 sm:pt-20 lg:pt-24 pb-5 sm:pb-7 lg:pb-8 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-3 sm:px-5 relative z-10">
        {/* Card matching exact luminous violet-indigo wash & soft diffused elevation */}
        <div className="jc-cta-newsletter-bg relative rounded-[24px] sm:rounded-[32px] overflow-hidden border border-white/85 min-h-[360px] sm:min-h-[390px] lg:min-h-[420px] px-5 pt-14 pb-24 sm:px-12 sm:py-20 flex flex-col items-center justify-center text-center shadow-[0_28px_68px_-14px_rgba(48,26,255,0.24),0_10px_28px_rgba(28,18,120,0.06)]">
          {/* Left tilted 3D white envelope (single responsive instance to avoid duplicate SVG IDs) */}
          <div
            aria-hidden="true"
            className="absolute -left-[24px] sm:-left-[58px] lg:-left-[56px] -bottom-[26px] sm:-bottom-[60px] lg:-bottom-[62px] w-[150px] sm:w-[285px] md:w-[340px] lg:w-[400px] aspect-[420/300] rotate-[10.5deg] origin-bottom-left pointer-events-none select-none z-0"
          >
            <EnvelopeGraphic />
          </div>

          {/* Right tilted 3D white envelope */}
          <div
            aria-hidden="true"
            className="absolute -right-[24px] sm:-right-[58px] lg:-right-[56px] -bottom-[26px] sm:-bottom-[60px] lg:-bottom-[62px] w-[150px] sm:w-[285px] md:w-[340px] lg:w-[400px] aspect-[420/300] -rotate-[10.5deg] origin-bottom-right pointer-events-none select-none z-0"
          >
            <EnvelopeGraphic />
          </div>

          {/* Centered typographic lockup matching exact reference hierarchy */}
          <div className="relative z-10 w-full max-w-[660px] mx-auto flex flex-col items-center text-center pb-2 sm:pb-5">
            <h2
              id="cta-final-heading"
              className="font-bold text-[clamp(2rem,5.2vw,3.95rem)] leading-[1.03] tracking-[-0.035em] text-white text-balance"
            >
              <span className="block">Lance ton produit</span>
              <span className="block">
                et{' '}
                <em className="jc-serif italic font-normal text-[1.12em] tracking-[-0.01em] px-0.5 text-[#f4f1ff]">
                  vends
                </em>{' '}
                en ligne
              </span>
            </h2>

            <p className="mt-4 sm:mt-5 text-[14px] sm:text-[15.5px] leading-[1.48] text-white/90 max-w-[380px] sm:max-w-[430px] text-balance">
              Reçois ta feuille de route, attire tes clients et encaisse tes
              premières ventes sur WhatsApp.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={WHATSAPP_PAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#000000] hover:bg-[#171717] text-white font-semibold text-[13.5px] sm:text-[14.5px] px-5 sm:px-6 py-2.5 sm:py-3 shadow-[0_12px_26px_rgba(0,0,0,0.34)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3"
              >
                <span>Rejoindre la formation</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#25D366] hover:bg-[#1fb959] text-[#052611] font-bold text-[13.5px] sm:text-[14.5px] px-5 sm:px-6 py-2.5 sm:py-3 shadow-[0_12px_26px_rgba(37,211,102,0.34)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3"
              >
                <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Rejoindre le groupe WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
