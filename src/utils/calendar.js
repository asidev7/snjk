// L’objet `EVENT` est passé en paramètre (contenu modifiable depuis /admin).
import { isTodo, lieuCourt } from './content';

// '2026-12-25T08:00:00+01:00' → '20261225T070000Z'
const versDateICS = (iso) =>
  new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const echapper = (texte) =>
  String(texte).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

// RFC 5545 : lignes de 75 octets maximum, suite précédée d’une espace.
function plier(ligne) {
  const encodeur = new TextEncoder();
  const morceaux = [];
  let courant = '';
  let octets = 0;
  for (const car of ligne) {
    const taille = encodeur.encode(car).length;
    if (octets + taille > 75) {
      morceaux.push(courant);
      courant = ' ';
      octets = 1;
    }
    courant += car;
    octets += taille;
  }
  morceaux.push(courant);
  return morceaux.join('\r\n');
}

function infos(EVENT) {
  const lignes = [`Thème : ${EVENT.theme.accroche} ${EVENT.theme.suite}`];
  if (!isTodo(EVENT.liens.billet)) lignes.push(`Entrée gratuite (billet) : ${EVENT.liens.billet}`);
  if (!isTodo(EVENT.liens.jySerai)) lignes.push(`Inscription : ${EVENT.liens.jySerai}`);
  lignes.push(`Infos : ${EVENT.siteUrl}`);
  return {
    titre: `${EVENT.sigle} ${EVENT.annee} – ${EVENT.nom} (${EVENT.edition.replace(/ʳᵉ/g, 're').replace(/ᵉ/g, 'e')})`,
    debut: versDateICS(EVENT.dates.debut),
    fin: versDateICS(EVENT.dates.fin),
    lieu: lieuCourt(EVENT.lieu),
    description: lignes.join('\n'),
  };
}

export function construireICS(EVENT) {
  const { titre, debut, fin, lieu, description } = infos(EVENT);
  const hote = new URL(EVENT.siteUrl).host;
  const lignes = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SNJK//SNJK 2026//FR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:snjk-${EVENT.annee}@${hote}`,
    `DTSTAMP:${versDateICS(new Date().toISOString())}`,
    `DTSTART:${debut}`,
    `DTEND:${fin}`,
    `SUMMARY:${echapper(titre)}`,
    `LOCATION:${echapper(lieu)}`,
    `DESCRIPTION:${echapper(description)}`,
    `URL:${EVENT.siteUrl}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${echapper(`${EVENT.sigle} ${EVENT.annee} commence demain à Kétou !`)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return `${lignes.map(plier).join('\r\n')}\r\n`;
}

/** Télécharge snjk-2026.ics (Apple Calendrier, Outlook, Samsung…). */
export function telechargerICS(EVENT) {
  const blob = new Blob([construireICS(EVENT)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const lien = document.createElement('a');
  lien.href = url;
  lien.download = `snjk-${EVENT.annee}.ics`;
  document.body.appendChild(lien);
  lien.click();
  lien.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function lienGoogleAgenda(EVENT) {
  const { titre, debut, fin, lieu, description } = infos(EVENT);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: titre,
    dates: `${debut}/${fin}`,
    details: description,
    location: lieu,
    ctz: 'Africa/Porto-Novo',
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
