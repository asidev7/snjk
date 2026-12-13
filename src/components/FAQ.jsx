import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { useContenu } from '../data/contenu';
import { isTodo } from '../utils/content';

const REPONSE_A_VENIR = 'Information communiquée très bientôt par le comité.';

export default function FAQ() {
  const QUESTIONS = useContenu().faq.filter((item) => item?.q);
  const [ouverte, setOuverte] = useState(0);
  const base = useId();

  return (
    <section id="faq" className="section bg-white">
      <div className="container-snjk">
        <SectionTitle eyebrow="Tu te poses des questions ?" avant="Questions" surligne="fréquentes" />

        <Reveal className="mx-auto mt-12 max-w-3xl space-y-3">
          {QUESTIONS.map((item, i) => {
            const estOuverte = ouverte === i;
            const idBouton = `${base}-q${i}`;
            const idPanneau = `${base}-r${i}`;
            return (
              <div
                key={i}
                className={`overflow-hidden rounded-2xl border-[3px] transition ${
                  estOuverte ? 'border-snjk-navy bg-white shadow-lg' : 'border-snjk-navy/10 bg-snjk-light'
                }`}
              >
                <h3>
                  <button
                    id={idBouton}
                    type="button"
                    aria-expanded={estOuverte}
                    aria-controls={idPanneau}
                    onClick={() => setOuverte(estOuverte ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-black sm:text-lg"
                  >
                    {item.q}
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                        estOuverte ? 'rotate-180 bg-snjk-yellow' : 'bg-white'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="h-5 w-5" />
                    </span>
                  </button>
                </h3>
                <div
                  id={idPanneau}
                  role="region"
                  aria-labelledby={idBouton}
                  aria-hidden={!estOuverte}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    estOuverte ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 leading-relaxed text-snjk-navy/85">
                      {isTodo(item.r) ? REPONSE_A_VENIR : item.r}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>

        <p className="mt-8 text-center font-medium">
          Une autre question ?{' '}
          <Link to="/#contact" className="font-black underline decoration-snjk-yellow decoration-4 underline-offset-4">
            Contacte le comité
          </Link>
        </p>
      </div>
    </section>
  );
}
