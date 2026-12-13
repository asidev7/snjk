import { Mail, Phone } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { FacebookIcon, WhatsAppIcon } from './BrandIcons';
import { useContenu } from '../data/contenu';
import { isTodo, telHref, whatsappHref } from '../utils/content';

const MESSAGE_WHATSAPP = 'Bonjour, je vous contacte au sujet du SNJK 2026.';

function Carte({ Icone, couleur, titre, children, delai }) {
  return (
    <Reveal as="li" delai={delai}>
      <div className="card flex h-full flex-col items-center p-6 text-center sm:p-8">
        <span className={`inline-flex h-16 w-16 items-center justify-center rounded-full text-white ${couleur}`}>
          <Icone className="h-8 w-8" />
        </span>
        <h3 className="mt-5 text-lg font-black uppercase">{titre}</h3>
        <div className="mt-4 flex w-full flex-1 flex-col justify-end gap-2">{children}</div>
      </div>
    </Reveal>
  );
}

const lienCarte =
  'block break-words rounded-full bg-snjk-light px-4 py-3 font-bold transition hover:bg-snjk-yellow';

export default function Contact() {
  const { contact, liens } = useContenu().event;
  return (
    <section id="contact" className="section">
      <div className="container-snjk">
        <SectionTitle
          eyebrow="Une question ? Une idée ?"
          avant="Contacte le"
          surligne="comité"
          sousTitre="Le comité d’organisation répond à tes questions sur l’inscription, le programme ou les partenariats."
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          <Carte Icone={Phone} couleur="bg-snjk-navy" titre="Téléphone">
            {contact.telephones.filter(Boolean).map((tel) => (
              <a key={tel} href={telHref(tel)} className={`${lienCarte} tabular-nums`}>
                {tel}
              </a>
            ))}
          </Carte>
          <Carte Icone={WhatsAppIcon} couleur="bg-snjk-green-dark" titre="WhatsApp" delai={100}>
            <a
              href={whatsappHref(contact.whatsapp, MESSAGE_WHATSAPP)}
              target="_blank"
              rel="noopener noreferrer"
              className={lienCarte}
            >
              Écrire sur WhatsApp
            </a>
            {!isTodo(liens.whatsappGroupe) && (
              <a href={liens.whatsappGroupe} target="_blank" rel="noopener noreferrer" className={lienCarte}>
                Rejoindre le groupe
              </a>
            )}
          </Carte>
          <Carte Icone={Mail} couleur="bg-snjk-red" titre="E-mail" delai={200}>
            <a href={`mailto:${contact.email}`} className={`${lienCarte} text-sm sm:text-base`}>
              {contact.email}
            </a>
          </Carte>
        </ul>

        {!isTodo(liens.facebook) && (
          <Reveal className="mt-8 flex justify-center">
            <a
              href={liens.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-[#1559c9] px-6 py-3.5 text-white hover:bg-[#0f4aab]"
            >
              <FacebookIcon /> Suivre {contact.facebookNom} sur Facebook
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
