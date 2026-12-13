// Programme jour par jour — contenu À COMPLÉTER par le comité.
// Types disponibles : accueil, ceremonie, conference, panel, atelier, solidarite, culture
export const PROGRAMME = [
  {
    jour: 'Jour 1',
    date: 'Vendredi 25 décembre 2026',
    titre: 'Ouverture officielle',
    activites: [
      { heure: '08h00', titre: 'Accueil et enregistrement des participants', type: 'accueil' },
      { heure: '09h30', titre: 'Cérémonie d’ouverture officielle', type: 'ceremonie' },
      { heure: '11h00', titre: 'Conférence inaugurale sur le thème', type: 'conference' },
      { heure: '15h00', titre: 'Panel : solidarité et engagement des jeunes', type: 'panel' },
    ],
  },
  {
    jour: 'Jour 2',
    date: 'Samedi 26 décembre 2026',
    titre: 'Ateliers et échanges',
    activites: [
      { heure: '09h00', titre: 'Ateliers pratiques (entrepreneuriat, numérique, agriculture…)', type: 'atelier' },
      { heure: '14h00', titre: 'Action solidaire / activité communautaire', type: 'solidarite' },
      { heure: '17h00', titre: 'Soirée culturelle', type: 'culture' },
    ],
  },
  {
    jour: 'Jour 3',
    date: 'Dimanche 27 décembre 2026',
    titre: 'Restitution et clôture',
    activites: [
      { heure: '09h00', titre: 'Restitution des travaux et recommandations', type: 'conference' },
      { heure: '11h00', titre: 'Remise des distinctions', type: 'ceremonie' },
      { heure: '12h30', titre: 'Cérémonie de clôture', type: 'ceremonie' },
    ],
  },
];
