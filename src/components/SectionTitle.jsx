import Reveal from './Reveal';

/** Titre de section : sur-titre, titre en majuscules avec mot clé surligné, sous-titre. */
export default function SectionTitle({ eyebrow, avant, surligne, apres, sousTitre, centre = true, clair = false }) {
  return (
    <Reveal className={centre ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className={`eyebrow ${clair ? 'bg-white/10' : ''}`}>{eyebrow}</p>}
      <h2
        className={`mt-4 text-balance text-[1.7rem] font-black uppercase leading-tight sm:text-4xl lg:text-5xl ${
          clair ? 'text-white' : 'text-snjk-navy'
        }`}
      >
        {avant}
        {avant && surligne && ' '}
        {surligne && <span className="surligne">{surligne}</span>}
        {apres && ' '}
        {apres}
      </h2>
      {sousTitre && (
        <p className={`mt-4 text-base sm:text-lg ${clair ? 'text-white/80' : 'text-snjk-navy/75'}`}>{sousTitre}</p>
      )}
    </Reveal>
  );
}
