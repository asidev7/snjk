// Formatage des dates de l’événement, toujours à l’heure du Bénin.
const FUSEAU = 'Africa/Porto-Novo';

const format = (options) => new Intl.DateTimeFormat('fr-FR', { timeZone: FUSEAU, ...options });
const majuscule = (texte) => texte.charAt(0).toUpperCase() + texte.slice(1);

/** { annee, mois, jour } d’une date ISO, à l’heure du Bénin. */
function composantes(iso) {
  const parties = Object.fromEntries(
    format({ year: 'numeric', month: 'numeric', day: 'numeric' })
      .formatToParts(new Date(iso))
      .map((p) => [p.type, Number(p.value)]),
  );
  return { annee: parties.year, mois: parties.month, jour: parties.day };
}

/** Liste des jours de l’événement : [{ jour: 25, date: Date }, …] */
export function joursEvenement(debut, fin) {
  const a = composantes(debut);
  const b = composantes(fin);
  const jours = [];
  let t = Date.UTC(a.annee, a.mois - 1, a.jour, 12);
  const tFin = Date.UTC(b.annee, b.mois - 1, b.jour, 12);
  while (t <= tFin && jours.length < 31) {
    const d = new Date(t);
    jours.push({ jour: d.getUTCDate(), date: d });
    t += 864e5;
  }
  return jours;
}

/** « 25-26-27 » */
export const numerosJours = (debut, fin) =>
  joursEvenement(debut, fin)
    .map((j) => j.jour)
    .join('-');

/** « Déc. » */
export const moisCourt = (iso) => majuscule(format({ month: 'short' }).format(new Date(iso)));

/** « 2026 » */
export const annee = (iso) => composantes(iso).annee;

/** « 25 au 27 décembre 2026 » (ou « 30 décembre 2026 au 2 janvier 2027 ») */
export function periode(debut, fin) {
  const a = composantes(debut);
  const b = composantes(fin);
  const long = format({ day: 'numeric', month: 'long', year: 'numeric' });
  if (a.annee === b.annee && a.mois === b.mois) {
    return a.jour === b.jour ? long.format(new Date(debut)) : `${a.jour} au ${long.format(new Date(fin))}`;
  }
  return `${long.format(new Date(debut))} au ${long.format(new Date(fin))}`;
}

/** « 25-26-27 déc. 2026 » */
export const datesCourtes = (debut, fin) =>
  `${numerosJours(debut, fin)} ${format({ month: 'short' }).format(new Date(debut))} ${annee(debut)}`;

/** « 08h00 » */
export const heure = (iso) => format({ hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(iso)).replace(':', 'h');

/** « Vendredi 25 décembre 2026 » → « Ven. 25 déc. » (programme) */
export function dateCourte(texte) {
  const [jour, num, mois] = String(texte).split(' ');
  if (!mois) return texte;
  return `${jour.slice(0, 3)}. ${num} ${mois.slice(0, 3)}.`;
}

// ─ Conversion pour les champs <input type="datetime-local"> de l’admin (heure du Bénin, UTC+1) ─
export const versChampDate = (iso) => (iso ? String(iso).slice(0, 16) : '');
export const depuisChampDate = (valeur) => (valeur ? `${valeur}:00+01:00` : '');
