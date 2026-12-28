import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WHATSAPP_INFO_URL, WHATSAPP_NUMBER } from '../data/siteData';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-zero',
    question: 'Je pars de zéro, est-ce faisable ?',
    answer:
      "Oui. Le plan d'action est adapté à ta situation, même si tu n'as encore jamais vendu en ligne. On commence par une idée simple autour d'un problème précis, puis tu avances étape par étape pour créer ton produit et trouver tes premiers clients.",
  },
  {
    id: 'faq-pc',
    question: 'Faut-il un ordinateur (PC) pour suivre la formation ?',
    answer:
      'Non, ce n’est pas obligatoire pour commencer. Beaucoup d’actions essentielles — créer du contenu, publier sur les réseaux, discuter et encaisser tes clients sur WhatsApp — se font directement depuis un téléphone. Un ordinateur reste un plus si tu en as déjà un.',
  },
  {
    id: 'faq-paiement',
    question: 'Comment payer (MTN MoMo, Moov Money, Celtiis Cash…) ?',
    answer:
      `Clique sur « Payer la formation · 15 000 FCFA » : WhatsApp s'ouvre avec un message déjà prêt. Jude te confirme directement le moyen de paiement adapté à ton pays — Mobile Money (MTN, Moov, Celtiis Cash) au Bénin ou une solution équivalente depuis l'étranger.`,
  },
  {
    id: 'faq-duree',
    question: "Combien de temps dure l'accompagnement ?",
    answer:
      "Tu avances avec un plan d'action clair et des échanges directs sur WhatsApp. La durée exacte du suivi et l'organisation sont précisées avec Jude au moment de ton inscription. Aucun délai de résultat n'est garanti : cela dépend de ton passage à l'action.",
  },
  {
    id: 'faq-budget-pub',
    question: 'Dois-je payer de la publicité dès le départ ?',
    answer:
      "Non. Tu peux démarrer en organique, sans publicité payée, en attirant tes clients grâce à WhatsApp, TikTok et Instagram. La publicité Facebook Ads est également abordée pour t'aider à amplifier ta visibilité lorsque tu es prêt.",
  },
  {
    id: 'faq-international',
    question: "Puis-je vendre mes produits digitaux à l'international ?",
    answer:
      "Oui, c'est inclus dans l'accompagnement. Tu apprends à positionner et vendre tes offres aussi bien sur le marché local qu'à l'international, en utilisant des plateformes adaptées comme MakeTou ou Chariow.",
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-white pt-10 pb-4 sm:pt-14 sm:pb-6"
    >
      <div className="max-w-[780px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-[620px] mx-auto mb-10 sm:mb-12">
          <h2
            id="faq-heading"
            className="jc-heading-underline jc-heading-underline-center font-extrabold tracking-[-0.025em] leading-[1.12] text-[clamp(1.7rem,4.4vw,2.5rem)] text-[#0b111e] text-balance"
          >
            Questions fréquentes
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[16px] text-[#272727]/85 leading-relaxed">
            Les réponses aux questions les plus posées avant de démarrer.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[#f6f9ff] border-[#81b5ff] shadow-[0_10px_28px_rgba(15,94,204,0.08)]'
                    : 'bg-white border-[#dce4f2] hover:border-[#b7cbed]'
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4.5 sm:px-6 sm:py-5 text-left cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-[-2px]"
                  >
                    <span className="font-bold text-[15.5px] sm:text-[16.5px] leading-snug text-[#0b111e]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#0f5ecc] text-white rotate-180'
                          : 'bg-[#eef3fc] text-[#0f5ecc]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 sm:pb-5.5 pt-0 text-[14.75px] sm:text-[15.25px] leading-[1.65] text-[#272727]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-[14.5px] text-[#272727]">
          Tu as une autre question&nbsp;?{' '}
          <a
            href={WHATSAPP_INFO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#0f5ecc] hover:text-[#0099ff] underline underline-offset-4 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-3 rounded-sm"
          >
            Écris à Jude sur WhatsApp ({WHATSAPP_NUMBER})
          </a>
        </p>
      </div>
    </section>
  );
}
