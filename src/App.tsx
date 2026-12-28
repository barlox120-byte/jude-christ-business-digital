import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TestimonialWall } from './components/TestimonialWall';
import { Lightbox } from './components/Lightbox';
import { AssistantWidget } from './components/AssistantWidget';
import { StatsBento } from './components/StatsBento';
import { LearningRoadmap } from './components/LearningRoadmap';
import { ResultsSection } from './components/ResultsSection';
import { StudentResultsSection } from './components/StudentResultsSection';
import { AboutSection } from './components/AboutSection';
import { AudienceSection } from './components/AudienceSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaBanner } from './components/FinalCtaBanner';
import { Footer } from './components/Footer';
import {
  OFFER_BENEFITS,
  TESTIMONIALS_WALL,
  WHATSAPP_PAY_URL,
  type MediaItem,
} from './data/siteData';

export default function App() {
  const [lightboxState, setLightboxState] = useState<{
    items: MediaItem[];
    index: number;
  } | null>(null);

  const openLightbox = (items: MediaItem[], index: number) => {
    setLightboxState({ items, index });
  };

  return (
    <div className="min-h-screen bg-white text-[#151814]">
      <Header />

      <main>
        <Hero />

        {/* Chiffres & Ce que tu vas apprendre */}
        <section id="chiffres" className="bg-white">
          <StatsBento />

          <LearningRoadmap />
        </section>

        {/* Résultats personnels & Mobile Money */}
        <ResultsSection onZoom={openLightbox} />

        {/* Résultats élèves */}
        <StudentResultsSection onZoom={openLightbox} />

        {/* Témoignages (wall) */}
        <section
          id="impressions"
          className="pt-16 pb-18 sm:pt-18 sm:pb-22 bg-[linear-gradient(180deg,#f1f4fa_0%,#edf2fa_100%)]"
        >
          <div className="max-w-[1080px] mx-auto px-[18px]">
            <h2 className="jc-heading-underline font-extrabold tracking-[-0.025em] leading-[1.12] text-[clamp(1.7rem,4.5vw,2.5rem)] text-[#151814] mb-2">
              Ils témoignent. À toi de <em className="jc-em-shimmer">jouer</em>.
            </h2>
            <p className="text-[#272727] text-center text-[15.5px] mt-2">
              Les retours reçus, l&apos;un après l&apos;autre. Touche une capture pour
              l&apos;agrandir.
            </p>

            <TestimonialWall items={TESTIMONIALS_WALL} onZoom={openLightbox} />

            <div className="text-center mt-8">
              <a
                href={WHATSAPP_PAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="jc-glow-btn jc-glow-blue inline-flex items-center justify-center rounded-full jc-cobalt-bg hover:opacity-95 text-white font-extrabold text-[15px] px-7 py-3.5 shadow-[0_12px_28px_rgba(15,94,204,0.28)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
              >
                Rejoindre l&apos;accompagnement →
              </a>
            </div>
          </div>
        </section>

        {/* À propos / Mon histoire */}
        <AboutSection />

        {/* Pour qui c'est / Pour qui ce n'est pas */}
        <AudienceSection />

        {/* Offre / Accompagnement */}
        <section
          id="offres"
          className="pt-12 pb-16 sm:pt-14 sm:pb-20 bg-[linear-gradient(180deg,#eef2fa_0%,#f5f7fc_55%,#ffffff_100%)]"
        >
          <div className="max-w-[640px] mx-auto px-[18px]">
            <h2 className="jc-heading-underline jc-heading-underline-center text-center font-extrabold tracking-[-0.025em] leading-[1.12] text-[clamp(1.7rem,4.5vw,2.5rem)] text-[#151814] mb-7">
              Mon accompagnement
            </h2>

            <div className="bg-white border-[3px] border-[#0099ff] rounded-3xl p-6 sm:p-8 flex flex-col gap-4 shadow-[0_24px_56px_rgba(15,94,204,0.18)]">
              <h3 className="font-extrabold text-[1.45rem] leading-tight text-[#151814] tracking-tight">
                Accompagnement en produits digitaux
              </h3>

              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <del className="text-[#888888] text-[1.4rem] font-bold decoration-[#0099ff] decoration-[3px] tabular-nums">
                    30 000 FCFA
                  </del>
                  <span className="inline-block bg-[#f1ebdf] text-[#151814] border border-[#e0d6c2] text-[12px] font-extrabold rounded-full px-3 py-1 tracking-wide">
                    PROMO
                  </span>
                </div>
                <div className="text-[clamp(2.25rem,8vw,2.85rem)] font-extrabold text-[#0f5ecc] leading-tight tabular-nums mt-1 tracking-tight">
                  15 000 FCFA
                </div>
              </div>

              <p className="text-[#272727] text-[15.5px]">
                Je t&apos;accompagne pour créer ton produit digital et le vendre, au pays
                comme à l&apos;international.
              </p>

              <ul className="list-disc pl-5 grid gap-2 text-[15px] text-[#151814]">
                {OFFER_BENEFITS.map((benefit) => (
                  <li key={benefit.text}>
                    {benefit.bold ? <strong>{benefit.text}</strong> : benefit.text}
                  </li>
                ))}
              </ul>

              <a
                href={WHATSAPP_PAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="jc-glow-btn jc-glow-blue mt-3 w-full inline-flex items-center justify-center rounded-full jc-cobalt-bg hover:opacity-95 text-white font-extrabold text-[15.5px] px-6 py-4 shadow-[0_14px_30px_rgba(15,94,204,0.3)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 text-center"
              >
                Payer la formation · 15 000 FCFA
              </a>
            </div>
          </div>
        </section>

        {/* Questions fréquentes */}
        <FaqSection />

        {/* Final CTA */}
        <FinalCtaBanner />
      </main>

      <Footer />

      <AssistantWidget />

      {lightboxState && (
        <Lightbox
          items={lightboxState.items}
          activeIndex={lightboxState.index}
          onClose={() => setLightboxState(null)}
          onNavigate={(index) =>
            setLightboxState((prev) => (prev ? { ...prev, index } : null))
          }
        />
      )}
    </div>
  );
}
