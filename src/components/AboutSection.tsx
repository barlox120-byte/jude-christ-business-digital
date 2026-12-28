import { Check, ShoppingCart } from 'lucide-react';
import { ABOUT_ITEMS, WHATSAPP_PAY_URL } from '../data/siteData';
import { SectionWave } from './SectionWave';

const STORY_HIGHLIGHTS = [
  {
    quote: '«\u00a0Je pars de zéro dans le business digital\u00a0»',
    answer:
      "On pose des bases simples et concrètes, avec un plan d'action adapté à ta situation.",
  },
  {
    quote: '«\u00a0Comment trouver des clients\u00a0?\u00a0»',
    answer:
      "Tu apprends à attirer et fidéliser tes acheteurs sur WhatsApp, TikTok et Instagram, au pays comme à l'international.",
  },
  {
    quote: '«\u00a0Et si je bloque en route\u00a0?\u00a0»',
    answer:
      'Échanges directs sur WhatsApp, retours sur ce que tu mets en place et conseils Facebook Ads et automatisation.',
  },
];

export function AboutSection() {
  return (
    <section
      id="apropos"
      aria-labelledby="apropos-heading"
      className="jc-about-bg relative overflow-hidden pt-24 pb-24 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32 text-white scroll-mt-18"
    >
      <SectionWave position="top" fill="#edf2fa" variant="gentle" />
      <SectionWave position="bottom" fill="#eef2fa" variant="gentle" />
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Main asymmetric 2-column layout matching reference composition */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] items-center gap-12 lg:gap-16">
          {/* Left column: story headline, real info, 3 check assurances & CTA */}
          <div className="order-2 lg:order-1 flex flex-col items-start text-left">
            <h2
              id="apropos-heading"
              className="font-extrabold tracking-[-0.03em] leading-[1.02] text-[clamp(2.35rem,4.8vw,3.85rem)] text-white"
            >
              <span className="block">Moi, c&apos;est</span>
              <span className="block">Jude Christ.</span>
            </h2>

            <p className="mt-4 font-semibold tracking-[-0.015em] leading-[1.22] text-[clamp(1.22rem,2.3vw,1.72rem)] text-[#cfe5ff]">
              Entrepreneur digital &amp; formateur,
              <br className="hidden sm:block" /> des résultats concrets en organique.
            </p>

            <p className="mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-white/88 max-w-[540px]">
              Je crée des produits digitaux et je les vends en ligne,{' '}
              <strong className="font-bold text-white">100 % en organique</strong>,
              sur <strong className="font-bold text-white">MakeTou</strong>,{' '}
              <strong className="font-bold text-white">Chariow</strong> et par{' '}
              <strong className="font-bold text-white">Mobile Money</strong>.
              Aujourd&apos;hui, j&apos;accompagne{' '}
              <strong className="font-bold text-white">+50 élèves</strong> — dont{' '}
              <strong className="font-bold text-white">Michel</strong>,{' '}
              <strong className="font-bold text-white">Mathieu</strong> et{' '}
              <strong className="font-bold text-white">Jeanot Design</strong> —
              avec une méthode simple et applicable tout de suite.
            </p>

            <ul className="mt-8 flex flex-col gap-5 w-full max-w-[540px]">
              {STORY_HIGHLIGHTS.map((item) => (
                <li key={item.quote} className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 w-6 h-6 rounded-full bg-[#0099ff]/30 border border-[#81b5ff]/75 flex items-center justify-center shrink-0 text-white"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <div>
                    <h3 className="font-bold text-[15.5px] sm:text-[16px] leading-snug text-white">
                      {item.quote}
                    </h3>
                    <p className="mt-0.5 text-[14px] sm:text-[14.5px] leading-relaxed text-[#dcebff]/88">
                      {item.answer}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <a
                href={WHATSAPP_PAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-white hover:bg-[#f2f7ff] text-[#0f5ecc] font-extrabold text-[15px] px-7 py-3.5 border border-[#cce4ff] shadow-[0_0_28px_rgba(0,153,255,0.52),0_14px_30px_rgba(4,16,44,0.28)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3"
              >
                <span>Commencer la formation</span>
                <ShoppingCart
                  aria-hidden="true"
                  className="w-[18px] h-[18px] stroke-[2.3] transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>

          {/* Right column: B&W studio portrait with offset double-frame accent */}
          <div className="order-1 lg:order-2 relative mx-auto w-full max-w-[430px] lg:max-w-[465px] lg:justify-self-end pl-4 pb-4 sm:pl-5 sm:pb-5">
            {/* Subtle offset back frame mimicking reference composition */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-5 sm:top-6 right-5 sm:right-6 bottom-0 rounded-[28px] border border-[#81b5ff]/32 bg-white/[0.04] pointer-events-none"
            />
            <div className="relative rounded-[28px] overflow-hidden border border-white/18 bg-[#12161f] shadow-[0_28px_64px_rgba(4,16,44,0.44)]">
              <img
                src="/images/jude_story_portrait.webp"
                alt="Portrait en noir et blanc de Jude Christ en costume faisant deux pouces levés"
                width={526}
                height={790}
                loading="lazy"
                className="block w-full aspect-[4/5] object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Clean compact strip preserving all 6 authentic topics taught */}
        <div className="mt-14 lg:mt-16 pt-9 border-t border-white/16">
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#b9dcff] mb-5">
            Ce que je transmets
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {ABOUT_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-[14.5px] sm:text-[15px] font-medium text-white/92"
              >
                <span
                  aria-hidden="true"
                  className="w-5 h-5 rounded-full bg-white/15 border border-[#81b5ff]/55 flex items-center justify-center shrink-0 text-[#b9dcff]"
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
