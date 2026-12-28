import { Check, X } from 'lucide-react';

const FOR_YOU_ITEMS = [
  'Tu veux créer ton premier produit digital (ebook, guide, formation ou modèle) et le vendre en ligne.',
  'Tu pars de zéro ou tu bloques encore pour trouver tes premiers clients réguliers.',
  'Tu es prêt à appliquer des actions concrètes sur WhatsApp, TikTok ou Instagram.',
  "Tu veux toucher des acheteurs au pays comme à l'international.",
  'Tu cherches un accompagnement direct, humain et accessible à 15 000 FCFA.',
];

const NOT_FOR_YOU_ITEMS = [
  "Tu cherches de l'argent rapide ou des revenus garantis sans effort.",
  'Tu ne veux ni publier de contenu, ni tester une offre, ni échanger avec des clients.',
  'Tu préfères accumuler des conseils sans jamais passer à l’action.',
  'Tu attends un diplôme ou une attestation officielle.',
  "Tu n'es pas prêt à consacrer du temps chaque semaine à ton projet.",
];

export function AudienceSection() {
  return (
    <section
      id="pour-qui"
      aria-labelledby="pour-qui-heading"
      className="relative bg-[#eef2fa] pt-16 pb-6 sm:pt-20 sm:pb-10"
    >
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-[660px] mx-auto mb-10 sm:mb-12">
          <h2
            id="pour-qui-heading"
            className="jc-heading-underline jc-heading-underline-center font-extrabold tracking-[-0.025em] leading-[1.12] text-[clamp(1.7rem,4.4vw,2.5rem)] text-[#0b111e] text-balance"
          >
            Est-ce fait pour <em className="jc-em-shimmer">toi</em>&nbsp;?
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[16px] text-[#272727]/85 leading-relaxed">
            Vérifie en 10 secondes si cet accompagnement correspond vraiment à ta
            situation actuelle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          {/* Card 1: C'est pour toi */}
          <article className="bg-white rounded-[24px] border border-[#b8d7ff] p-6 sm:p-8 flex flex-col shadow-[0_14px_34px_rgba(15,94,204,0.08)]">
            <div className="flex items-center gap-3 pb-5 border-b border-[#e4ecf8]">
              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-xl jc-cobalt-bg text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(15,94,204,0.22)]"
              >
                <Check className="w-5 h-5 stroke-[2.6]" />
              </span>
              <h3 className="font-extrabold text-[1.2rem] sm:text-[1.3rem] tracking-[-0.02em] text-[#0b111e]">
                C&apos;est pour toi si…
              </h3>
            </div>

            <ul className="mt-6 flex flex-col gap-4 flex-1">
              {FOR_YOU_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] leading-[1.55] text-[#151814]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 w-5 h-5 rounded-full bg-[#e8f2ff] text-[#0f5ecc] flex items-center justify-center shrink-0"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Card 2: Ce n'est pas pour toi */}
          <article className="bg-[#f6f8fc] rounded-[24px] border border-[#d6deee] p-6 sm:p-8 flex flex-col">
            <div className="flex items-center gap-3 pb-5 border-b border-[#dfe5f2]">
              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-xl bg-[#e6eaf3] text-[#3a4256] flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5 stroke-[2.6]" />
              </span>
              <h3 className="font-extrabold text-[1.2rem] sm:text-[1.3rem] tracking-[-0.02em] text-[#0b111e]">
                Ce n&apos;est pas pour toi si…
              </h3>
            </div>

            <ul className="mt-6 flex flex-col gap-4 flex-1">
              {NOT_FOR_YOU_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] leading-[1.55] text-[#272727]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 w-5 h-5 rounded-full bg-[#e4e8f2] text-[#4c556a] flex items-center justify-center shrink-0"
                  >
                    <X className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
