import { useId, useRef, useState } from 'react';
import { AlertTriangle, ArrowDown, ArrowUp, ImagePlus, Loader2, Plus, Trash2 } from 'lucide-react';
import { isTodo } from '../../utils/content';

const classeChamp =
  'mt-1.5 w-full rounded-xl border-2 border-snjk-navy/15 bg-white px-3.5 py-2.5 text-base text-snjk-navy outline-none transition placeholder:text-snjk-navy/40 focus:border-snjk-navy';

/** Bloc titré regroupant des champs. */
export function Bloc({ titre, description, children }) {
  return (
    <section className="rounded-3xl border-2 border-snjk-navy/10 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-black uppercase">{titre}</h2>
      {description && <p className="mt-1 text-sm text-snjk-navy/70">{description}</p>}
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function Etiquette({ id, label, aide, aCompleter, children }) {
  return (
    <div>
      <label htmlFor={id} className="flex flex-wrap items-center gap-2 text-sm font-bold">
        {label}
        {aCompleter && (
          <span className="inline-flex items-center gap-1 rounded-full bg-snjk-yellow/40 px-2 py-0.5 text-xs font-bold">
            <AlertTriangle className="h-3 w-3" aria-hidden="true" /> À compléter
          </span>
        )}
      </label>
      {children}
      {aide && <p className="mt-1 text-xs text-snjk-navy/60">{aide}</p>}
    </div>
  );
}

/** Champ texte simple. `important` signale les valeurs encore « À COMPLÉTER ». */
export function Texte({ label, valeur, onChange, aide, important = false, type = 'text', ...rest }) {
  const id = useId();
  return (
    <Etiquette id={id} label={label} aide={aide} aCompleter={important && isTodo(valeur)}>
      <input
        id={id}
        type={type}
        value={valeur ?? ''}
        onChange={(e) => onChange(type === 'number' ? e.target.valueAsNumber || 0 : e.target.value)}
        className={classeChamp}
        {...rest}
      />
    </Etiquette>
  );
}

export function Zone({ label, valeur, onChange, aide, important = false, lignes = 4 }) {
  const id = useId();
  return (
    <Etiquette id={id} label={label} aide={aide} aCompleter={important && isTodo(valeur)}>
      <textarea
        id={id}
        rows={lignes}
        value={valeur ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className={`${classeChamp} resize-y leading-relaxed`}
      />
    </Etiquette>
  );
}

export function Choix({ label, valeur, onChange, options }) {
  const id = useId();
  return (
    <Etiquette id={id} label={label}>
      <select id={id} value={valeur ?? ''} onChange={(e) => onChange(e.target.value)} className={classeChamp}>
        {options.map((o) => (
          <option key={o.valeur} value={o.valeur}>
            {o.label}
          </option>
        ))}
      </select>
    </Etiquette>
  );
}

export function Case({ label, valeur, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm font-bold">
      <input
        type="checkbox"
        checked={Boolean(valeur)}
        onChange={(e) => onChange(e.target.checked)}
        className="h-5 w-5 accent-snjk-navy"
      />
      {label}
    </label>
  );
}

/** Liste d’éléments modifiable : ajout, suppression, réordonnancement. */
export function Liste({ elements = [], onChange, nouveau, titre, rendu, libelleAjout = 'Ajouter' }) {
  const deplacer = (i, sens) => {
    const copie = [...elements];
    [copie[i], copie[i + sens]] = [copie[i + sens], copie[i]];
    onChange(copie);
  };
  const modifier = (i, valeur) => onChange(elements.map((e, j) => (j === i ? valeur : e)));
  const supprimer = (i) => {
    if (window.confirm(`Supprimer « ${titre(elements[i], i)} » ?`)) onChange(elements.filter((_, j) => j !== i));
  };
  const bouton =
    'inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-snjk-navy/15 bg-white transition hover:border-snjk-navy disabled:opacity-30';

  return (
    <div className="space-y-3">
      {elements.map((el, i) => (
        <div key={i} className="rounded-2xl border-2 border-snjk-navy/10 bg-snjk-light/60 p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="min-w-0 truncate text-sm font-black uppercase">{titre(el, i)}</p>
            <div className="flex shrink-0 gap-1.5">
              <button type="button" className={bouton} onClick={() => deplacer(i, -1)} disabled={i === 0} aria-label="Monter">
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                className={bouton}
                onClick={() => deplacer(i, 1)}
                disabled={i === elements.length - 1}
                aria-label="Descendre"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                className={`${bouton} text-snjk-red hover:border-snjk-red`}
                onClick={() => supprimer(i)}
                aria-label="Supprimer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="space-y-3">{rendu(el, (valeur) => modifier(i, valeur), i)}</div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...elements, typeof nouveau === 'function' ? nouveau() : nouveau])}
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-snjk-navy/30 py-3 text-sm font-bold transition hover:border-snjk-navy hover:bg-white"
      >
        <Plus className="h-4 w-4" aria-hidden="true" /> {libelleAjout}
      </button>
    </div>
  );
}

// Redimensionne et compresse l’image dans le navigateur avant l’envoi (connexions lentes).
async function preparerImage(fichier, tailleMax, format) {
  const image = await createImageBitmap(fichier);
  const ratio = Math.min(1, tailleMax / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * ratio);
  canvas.height = Math.round(image.height * ratio);
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resoudre) => canvas.toBlob(resoudre, format, 0.85));
  if (!blob) throw new Error('Image illisible');
  return blob;
}

// Aperçu tolérant : une image introuvable (fichier pas encore déposé) affiche une icône.
function Apercu({ src }) {
  const [introuvable, setIntrouvable] = useState(false);
  if (!src || introuvable) {
    return (
      <span className="flex flex-col items-center gap-1 text-center text-[10px] font-bold text-snjk-navy/40">
        <ImagePlus className="h-6 w-6" aria-hidden="true" />
        {src && 'Introuvable'}
      </span>
    );
  }
  return <img src={src} alt="" className="h-full w-full object-contain" onError={() => setIntrouvable(true)} />;
}

/** Image : aperçu + envoi (compressé) + suppression. `format` : image/webp (logos) ou image/jpeg (photos, affiche). */
export function Image({ label, valeur, onChange, envoyer, aide, tailleMax = 800, format = 'image/webp', apercu = 'h-20 w-20' }) {
  const id = useId();
  const champ = useRef(null);
  const [etat, setEtat] = useState('');

  const choisir = async (e) => {
    const fichier = e.target.files?.[0];
    e.target.value = '';
    if (!fichier) return;
    setEtat('envoi');
    try {
      const blob = await preparerImage(fichier, tailleMax, format);
      onChange(await envoyer(blob, fichier.name));
      setEtat('');
    } catch (err) {
      setEtat(err.message || 'Envoi impossible');
    }
  };

  return (
    <Etiquette id={id} label={label} aide={aide}>
      <div className="mt-1.5 flex flex-wrap items-center gap-3">
        <div className={`${apercu} flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-snjk-navy/10 bg-white`}>
          <Apercu key={valeur || 'vide'} src={valeur} />
        </div>
        <div className="flex flex-wrap gap-2">
          <input id={id} ref={champ} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={choisir} />
          <button
            type="button"
            onClick={() => champ.current?.click()}
            disabled={etat === 'envoi'}
            className="inline-flex items-center gap-2 rounded-full bg-snjk-navy px-4 py-2 text-sm font-bold text-white transition hover:bg-snjk-navy/85 disabled:opacity-60"
          >
            {etat === 'envoi' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
            {etat === 'envoi' ? 'Envoi…' : valeur ? 'Remplacer' : 'Choisir une image'}
          </button>
          {valeur && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="rounded-full border-2 border-snjk-navy/15 px-4 py-2 text-sm font-bold transition hover:border-snjk-red hover:text-snjk-red"
            >
              Retirer
            </button>
          )}
        </div>
      </div>
      {etat && etat !== 'envoi' && <p className="mt-2 text-sm font-bold text-snjk-red">{etat}</p>}
    </Etiquette>
  );
}
