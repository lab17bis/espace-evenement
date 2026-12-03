window.SPEC_EVENEMENT = (function () {
  // Espace « événement » : un séminaire, une journée d'étude, l'accueil d'une délégation.
  // Le document EST l'événement : programme (séances = réunions), inscriptions avec places et liste d'attente,
  // émargement, ressources, satisfaction et indicateurs. Chaque table n'est saisie qu'une fois :
  // les inscriptions choisissent leurs séances dans le programme (référence), la satisfaction retrouve l'inscription
  // par l'adresse, l'annuaire (intervenants, organisation) se relie aux inscrits par l'adresse.
  var W = 'https://lab17bis.github.io/';
  var graine = 23; function hasard() { graine = (graine * 16807) % 2147483647; return graine / 2147483647; }
  function pioche(t) { return t[Math.floor(hasard() * t.length)]; }
  var J = 86400, auj = Math.floor(Date.now() / 86400000) * J;
  var DF = { dateFormat: 'DD/MM/YYYY' }, DTF = { dateFormat: 'DD/MM/YYYY', timeFormat: 'HH:mm' };
  var JOUR = auj - 3 * J;   // l'événement d'exemple vient d'avoir lieu
  var TYPES_SEANCE = ['Plénière', 'Atelier', 'Table ronde', 'Pause et échanges'];
  var STATUTS_REUNION = ['En préparation', 'Ordre du jour arrêté', 'Tenue', 'Compte rendu diffusé'];
  var TYPES_STRUCTURE = ['Établissement', 'Service', 'Direction', 'Partenaire', 'Autre'];

  // Organisation et intervenants (annuaire)
  var structures = [{ Nom: 'Service organisateur', Sigle: 'SO', Type: 'Service' }, { Nom: 'Direction des ressources humaines', Sigle: 'DRH', Type: 'Direction' },
    { Nom: 'Établissement A', Sigle: '', Type: 'Établissement' }, { Nom: 'Association partenaire', Sigle: '', Type: 'Partenaire' }];
  var equipe = [['Camille Exemple', 'Cheffe de projet', 1], ['Dominique Exemple', 'Chargé de communication', 1], ['Alex Intervenant', 'Directeur', 3], ['Sacha Intervenante', 'Chargée de mission', 2], ['Lou Partenaire', 'Coordinatrice', 4]];
  var personnes = equipe.map(function (p) { return { Nom: p[0], Fonction: p[1], Structure: p[2], Email: p[0].toLowerCase().replace(/\s+/g, '.') + '@exemple.fr' }; });

  // Programme : les séances sont des réunions (grist-reunion), avec un nombre de places.
  var seances = [
    { Titre: 'Ouverture et conférence', Instance: 'Plénière', Heure: '09:00', Duree_prevue: 60, Lieu: 'Amphithéâtre', Animation: 'Camille Exemple', Objectif: 'Présenter les enjeux de la journée.', Places: 120 },
    { Titre: 'Atelier : simplifier un formulaire', Instance: 'Atelier', Heure: '10:30', Duree_prevue: 90, Lieu: 'Salle 1', Animation: 'Alex Intervenant', Objectif: 'Réécrire un formulaire avec les personnes qui le remplissent.', Places: 30 },
    { Titre: 'Atelier : animer une réunion autrement', Instance: 'Atelier', Heure: '10:30', Duree_prevue: 90, Lieu: 'Salle 2', Animation: 'Sacha Intervenante', Objectif: 'Tester trois formats d\'animation.', Places: 12 },
    { Titre: 'Table ronde : innover avec les usagers', Instance: 'Table ronde', Heure: '14:00', Duree_prevue: 75, Lieu: 'Amphithéâtre', Animation: 'Lou Partenaire', Objectif: 'Croiser les retours d\'expérience.', Places: 120 },
    { Titre: 'Clôture et suites', Instance: 'Plénière', Heure: '16:00', Duree_prevue: 30, Lieu: 'Amphithéâtre', Animation: 'Camille Exemple', Objectif: 'Recueillir les engagements de chacun.', Places: 0 }
  ];
  seances.forEach(function (s) { s.Date = JOUR; s.Statut = 'Tenue'; s.Participants = ''; s.Secretariat = 'Dominique Exemple'; });
  seances[4].Statut = 'Compte rendu diffusé';
  // Journée de suivi, un mois plus tard : inscriptions ouvertes, l'atelier est déjà presque complet.
  var SUIVI = auj + 27 * J;
  seances.push({ Titre: 'Journée de suivi : retours d\'expérience', Instance: 'Plénière', Heure: '09:30', Duree_prevue: 90, Lieu: 'Amphithéâtre', Animation: 'Camille Exemple',
    Objectif: 'Partager ce qui a changé depuis la journée.', Places: 80, Date: SUIVI, Statut: 'Ordre du jour arrêté', Participants: '', Secretariat: 'Dominique Exemple' });
  seances.push({ Titre: 'Atelier de suivi : mesurer les effets', Instance: 'Atelier', Heure: '14:00', Duree_prevue: 90, Lieu: 'Salle 1', Animation: 'Alex Intervenant',
    Objectif: 'Choisir trois indicateurs simples.', Places: 10, Date: SUIVI, Statut: 'En préparation', Participants: '', Secretariat: 'Dominique Exemple' });

  // Inscriptions (formulaire public grist-questionnaire)
  var PRENOMS = ['Alix', 'Bastien', 'Chloé', 'Dylan', 'Elsa', 'Farid', 'Gaëlle', 'Hugo', 'Inès', 'Jules', 'Katia', 'Léo', 'Maëlle', 'Nathan', 'Océane', 'Paul', 'Rose', 'Samir', 'Tess', 'Yann'];
  var NOMS = ['Arnaud', 'Blanc', 'Caron', 'Dumas', 'Faure', 'Gauthier', 'Henry', 'Joly', 'Lambert', 'Marchand'];
  var ORIGINES = ['Établissement A', 'Direction des ressources humaines', 'Service des examens', 'Circonscription B', 'Association partenaire', 'Pôle numérique'];
  var FONCTIONS = ['Chargée de mission', 'Chef de service', 'Gestionnaire', 'Directeur d\'établissement', 'Conseillère', 'Enseignant'];
  var inscriptions = [], seen = {};
  for (var i = 0; i < 46; i++) {
    var p = PRENOMS[i % PRENOMS.length], n = NOMS[(i * 7) % NOMS.length];
    var nom = p + ' ' + n; if (seen[nom]) { nom = p + ' ' + NOMS[(i * 3 + 1) % NOMS.length]; } seen[nom] = 1;
    var atelier = hasard() < 0.62 ? 2 : 3;   // l'atelier « animer une réunion autrement » est demandé au-delà de ses 12 places
    var choix = [1, atelier, 4, 5].filter(function (x) { return x !== 4 || hasard() < 0.8; });
    inscriptions.push({ Nom: nom, Courriel: (p + '.' + n).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '') + '@exemple.fr',
      Structure: pioche(ORIGINES), Fonction: pioche(FONCTIONS), Seances: ['L'].concat(choix), Besoins: hasard() < 0.1 ? 'Accès de plain-pied' : '',
      Accord: true, Statut: hasard() < 0.08 ? 'Annulée' : 'Confirmée', Inscrite_le: JOUR - (30 - i * 0.6) * J });
  }
  // Inscriptions à la journée de suivi (après l'événement) : séances 6 et 7.
  for (var k2 = 0; k2 < 12; k2++) {
    var p2 = PRENOMS[(k2 * 3 + 1) % PRENOMS.length], n2 = NOMS[(k2 * 5 + 2) % NOMS.length];
    inscriptions.push({ Nom: p2 + ' ' + n2 + (seen[p2 + ' ' + n2] ? ' (suivi)' : ''), Courriel: (p2 + '.' + n2 + '.suivi').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '') + '@exemple.fr',
      Structure: pioche(ORIGINES), Fonction: pioche(FONCTIONS), Seances: k2 < 11 ? ['L', 6, 7] : ['L', 6], Besoins: '', Accord: true, Statut: 'Confirmée', Inscrite_le: auj - (6 - k2 * 0.4) * J });
  }
  // Une intervenante s'inscrit aussi : l'annuaire la reconnaît par son adresse.
  inscriptions.push({ Nom: 'Sacha Intervenante', Courriel: 'sacha.intervenante@exemple.fr', Structure: 'Direction des ressources humaines', Fonction: 'Chargée de mission',
    Seances: ['L', 1, 3, 4, 5], Besoins: '', Accord: true, Statut: 'Confirmée', Inscrite_le: JOUR - 20 * J });

  // Émargement : présence par séance des inscrits confirmés qui ont eu une place (pas ceux restés en liste d'attente)
  var presences = [], pris = {};
  inscriptions.forEach(function (x, k) {
    if (x.Statut === 'Annulée') { return; }
    x.Seances.slice(1).forEach(function (s) {
      pris[s] = (pris[s] || 0) + 1;
      var places = seances[s - 1].Places;
      if (seances[s - 1].Date > auj) { return; }   // séance à venir : pas encore d'émargement
      if (places && pris[s] > places) { return; }
      presences.push({ Seance: s, Inscription: k + 1, Presence: hasard() < 0.88 ? 'Présent' : 'Absent' });
    });
  });

  // Ordre du jour, décisions et actions (grist-reunion) : la clôture et la journée de suivi.
  var points = [
    { Reunion: 5, Titre: 'Ce que retiennent les ateliers', Type: 'Information', Duree: 10, Porteur: 'Alex Intervenant', Statut: 'Retenu', Ordre: 1, Traite: true, Notes: 'Les deux ateliers ont produit une grille de relecture et trois formats d\'animation.' },
    { Reunion: 5, Titre: 'Engagements des participants', Type: 'Échange', Duree: 15, Porteur: 'Camille Exemple', Statut: 'Retenu', Ordre: 2, Traite: true, Notes: 'Chaque structure choisit un formulaire à simplifier d\'ici un mois.' },
    { Reunion: 5, Titre: 'Date de la journée de suivi', Type: 'Décision', Duree: 5, Porteur: 'Camille Exemple', Statut: 'Retenu', Ordre: 3, Traite: true, Notes: '' },
    { Reunion: 6, Titre: 'Tour des formulaires simplifiés', Type: 'Échange', Duree: 45, Porteur: 'Camille Exemple', Statut: 'Retenu', Ordre: 1, Traite: false, Notes: '' },
    { Reunion: 6, Titre: 'Prochaines étapes du réseau', Type: 'Décision', Duree: 30, Porteur: 'Lou Partenaire', Statut: 'Retenu', Ordre: 2, Traite: false, Notes: '' },
    { Reunion: 6, Titre: 'Proposer une visite de terrain', Type: 'Information', Duree: 15, Porteur: 'Sacha Intervenante', Statut: 'Proposé', Ordre: 3, Traite: false, Notes: '' }
  ];
  var decisions = [
    { Reunion: 5, Point: 2, Texte: 'Chaque structure présente simplifie un formulaire avant la journée de suivi.' },
    { Reunion: 5, Point: 3, Texte: 'La journée de suivi a lieu dans un mois, au même endroit.' }
  ];
  var actionsR = [
    { Reunion: 5, Point: 1, Intitule: 'Publier la grille de relecture et les fiches d\'animation', Responsable: 'Dominique Exemple', Echeance: auj + 2 * J, Etat: 'En cours' },
    { Reunion: 5, Point: 2, Intitule: 'Recueillir les formulaires choisis par les structures', Responsable: 'Camille Exemple', Echeance: auj + 14 * J, Etat: 'À faire' },
    { Reunion: 5, Point: 3, Intitule: 'Ouvrir les inscriptions à la journée de suivi', Responsable: 'Dominique Exemple', Echeance: auj - J, Etat: 'Fait' }
  ];

  // Satisfaction (questionnaire envoyé après l'événement)
  var satis = [];
  inscriptions.forEach(function (x, k) {
    if (x.Statut === 'Annulée' || x.Seances.indexOf(1) < 0 || hasard() < 0.45) { return; }
    var note = Math.min(5, Math.max(2, Math.round(3.4 + hasard() * 1.8)));
    satis.push({ Courriel: x.Courriel, Note: note, Utilite: Math.min(5, note + (hasard() < 0.3 ? -1 : 0)), Seance_preferee: pioche([2, 3, 4, 1]),
      Commentaire: pioche(['Des ateliers très concrets.', 'Un peu court.', '', 'Bravo pour l\'organisation.', '', 'J\'aurais aimé plus de temps d\'échange.']), Recu_le: JOUR + (1 + Math.floor(hasard() * 3)) * J });
  });

  // Ressources de l'événement (grist-catalogue)
  var ressources = [
    { titre: 'Support de la conférence d\'ouverture', type: 'Support', resume: 'Les diapositives de la conférence.', description: 'Le support présenté en ouverture, avec les références citées.', lien: 'https://www.exemple.fr/support-ouverture.pdf', date: JOUR, publie: true },
    { titre: 'Grille de relecture d\'un formulaire', type: 'Outil', resume: 'La grille utilisée dans l\'atelier.', description: 'Dix questions pour relire un formulaire avec les personnes qui le remplissent.', lien: 'https://www.exemple.fr/grille.pdf', date: JOUR, publie: true },
    { titre: 'Trois formats d\'animation', type: 'Outil', resume: 'Les fiches de l\'atelier.', description: 'Tour de table inversé, pause active, décision par consentement.', lien: 'https://www.exemple.fr/formats.pdf', date: JOUR, publie: true },
    { titre: 'Synthèse de la table ronde', type: 'Compte rendu', resume: 'Ce qu\'il faut retenir des échanges.', description: 'Les idées fortes et les engagements pris.', lien: 'https://www.exemple.fr/synthese.pdf', date: JOUR + 2 * J, publie: true },
    { titre: 'Photos de la journée', type: 'Compte rendu', resume: 'Album à usage interne.', description: 'Album réservé aux participants.', lien: 'https://www.exemple.fr/photos', date: JOUR + J, publie: false }
  ];

  var q = function (id, col, type, libelle, aff, o) { return Object.assign({ id: id, genre: 'question', colonne: col, type: type, libelle: libelle, aide: '', obligatoire: false, affichage: aff }, o || {}); };
  var PAGE = { marque: 'République\nfrançaise', titre: 'Nom de l\'événement', sousTitre: '', boutons: [], pied: { accessibilite: 'non conforme' } };
  var inscription = { version: 1, titre: 'Inscription', introduction: 'Inscrivez-vous et choisissez les séances auxquelles vous participerez. Les ateliers ont un nombre de places limité : au-delà, vous êtes inscrit sur liste d\'attente.',
    page: PAGE, envoi: { bouton: 'M\'inscrire', titreConfirmation: 'Inscription enregistrée', messageConfirmation: 'Merci ! Vous recevrez une confirmation avant l\'événement.', autreReponse: true },
    mentionObligatoire: 'asterisque', mentionsDonnees: 'Vos données servent uniquement à l\'organisation de l\'événement et sont supprimées trois mois après.',
    etapes: [{ id: 'e1', titre: 'Vous', description: '', condition: null, elements: [
      q('q1', 'Nom', 'Text', 'Nom et prénom', 'court', { obligatoire: true }),
      q('q2', 'Courriel', 'Text', 'Adresse électronique', 'courriel', { obligatoire: true }),
      q('q3', 'Structure', 'Text', 'Structure ou service', 'court'),
      q('q4', 'Fonction', 'Text', 'Fonction', 'court')] },
    { id: 'e2', titre: 'Votre programme', description: '', condition: null, elements: [
      q('q5', 'Seances', 'RefList:Reunions', 'Séances auxquelles vous participerez', 'cases', { obligatoire: true }),
      q('q6', 'Besoins', 'Text', 'Un besoin particulier (accessibilité, régime alimentaire…) ?', 'long'),
      q('q7', 'Accord', 'Bool', 'J\'accepte que mon nom figure sur la feuille d\'émargement.', 'case', { obligatoire: true })] }] };
  var satisfaction = { version: 1, titre: 'Votre avis sur l\'événement', introduction: 'Deux minutes pour nous aider à préparer la prochaine édition.',
    page: PAGE, envoi: { bouton: 'Envoyer', titreConfirmation: 'Merci pour votre retour', messageConfirmation: 'Votre avis a bien été enregistré.', autreReponse: false },
    mentionObligatoire: 'asterisque', mentionsDonnees: 'Vos réponses servent uniquement à améliorer nos prochains événements.',
    etapes: [{ id: 'e1', titre: 'Votre avis', description: '', condition: null, elements: [
      q('q1', 'Note', 'Int', 'Êtes-vous satisfait de la journée ?', 'echelle', { obligatoire: true, min: 1, max: 5, libelleMin: 'Pas du tout', libelleMax: 'Tout à fait' }),
      q('q2', 'Utilite', 'Int', 'Ce que vous avez appris vous sera-t-il utile ?', 'echelle', { min: 1, max: 5, libelleMin: 'Pas du tout', libelleMax: 'Tout à fait' }),
      q('q3', 'Seance_preferee', 'Ref:Reunions', 'La séance que vous avez préférée', 'liste'),
      q('q4', 'Commentaire', 'Text', 'Un commentaire, une suggestion ?', 'long'),
      q('q5', 'Courriel', 'Text', 'Votre adresse électronique', 'courriel', { aide: 'Facultatif. Elle relie votre avis à votre inscription.' })] }] };
  var catalogue = { version: 1, page: { marque: 'République\nfrançaise', titre: 'Nom de l\'événement', sousTitre: 'Ressources', boutons: [], pied: { accessibilite: 'non conforme' } },
    titre: 'Ressources de l\'événement', introduction: 'Supports, outils et comptes rendus de la journée.',
    elements: { singulier: 'ressource', pluriel: 'ressources', feminin: true },
    colonnes: { titre: 'titre', resume: 'resume', description: 'description', date: 'date', lien: 'lien', publie: 'publie' },
    sections: { colonne: 'type', ordre: ['Support', 'Outil', 'Compte rendu'], libelleTout: 'Tout' },
    tris: [{ mode: 'alpha', libelle: 'Ordre alphabétique' }],
    etiquettes: [{ colonne: 'type', fond: '#000091', texte: '#FFFFFF' }] };
  var graphique = { version: 1, page: { marque: 'République\nfrançaise', titre: 'Bilan de l\'événement', sousTitre: '', boutons: [], pied: { accessibilite: 'non conforme' } },
    tableaux: [{ id: 'bilan', titre: 'Inscriptions, présence et satisfaction', introduction: 'Vue d\'ensemble de l\'événement.', moisDebut: 1, filtres: [],
      blocs: [
        { type: 'indicateur', titre: 'Inscrits', table: 'Inscriptions', largeur: 3, mesures: [{ fonction: 'nombre' }], filtres: [{ colonne: 'Statut', operateur: 'parmi', valeur: ['Confirmée'] }], libelleValeur: 'inscriptions confirmées' },
        { type: 'indicateur', titre: 'Liste d\'attente', table: 'Inscriptions', largeur: 3, mesures: [{ fonction: 'nombre' }], filtres: [{ colonne: 'En_attente', operateur: 'vrai' }], libelleValeur: 'inscrits en attente d\'une place' },
        { type: 'indicateur', titre: 'Présence', table: 'Presences', largeur: 3, mesures: [{ fonction: 'nombre' }], filtres: [{ colonne: 'Presence', operateur: 'parmi', valeur: ['Présent'] }], libelleValeur: 'présences émargées' },
        { type: 'indicateur', titre: 'Satisfaction', table: 'Satisfaction', largeur: 3, mesures: [{ fonction: 'moyenne', colonne: 'Note' }], format: { unite: 'sur 5', decimales: 1 }, libelleValeur: 'note moyenne', seuils: { sens: 'hausse', alerte: 3.5, critique: 3 } },
        { type: 'graphique', forme: 'barres-h', titre: 'Remplissage des séances', table: 'Reunions', largeur: 8, axe: { colonne: 'Titre' }, mesures: [{ fonction: 'somme', colonne: 'Inscrits', libelle: 'Inscrits' }, { fonction: 'somme', colonne: 'Places', libelle: 'Places' }] },
        { type: 'graphique', forme: 'anneau', titre: 'Inscrits par structure', table: 'Inscriptions', largeur: 4, axe: { colonne: 'Structure' }, mesures: [{ fonction: 'nombre' }], filtres: [{ colonne: 'Statut', operateur: 'parmi', valeur: ['Confirmée'] }] },
        { type: 'graphique', forme: 'barres', titre: 'Inscriptions dans le temps', table: 'Inscriptions', largeur: 6, axe: { colonne: 'Inscrite_le', pas: 'semaine' }, mesures: [{ fonction: 'nombre' }] },
        { type: 'graphique', forme: 'barres', titre: 'Séance préférée', table: 'Satisfaction', largeur: 6, axe: { colonne: 'Seance_preferee_titre' }, mesures: [{ fonction: 'nombre' }] }
      ] }] };
  var reunion = { page: { marque: 'République\nfrançaise', titre: 'Programme', sousTitre: 'Nom de l\'événement', pied: { accessibilite: 'non conforme' } }, listes: { instances: TYPES_SEANCE, statutsReunion: STATUTS_REUNION } };

  // Rang d'une inscription confirmée dans une séance (ordre d'arrivée des inscriptions) : au-delà des places, liste d'attente.
  var F_ATTENTE = 'if $Statut == "Annulée":\n  return ""\n' +
    'attente = []\n' +
    'for s in $Seances:\n' +
    '  if not s.Places:\n    continue\n' +
    '  avant = [i for i in Inscriptions.lookupRecords(Statut="Confirmée") if s in i.Seances and i.id < $id]\n' +
    '  if len(avant) >= s.Places:\n    attente.append(s.Titre)\n' +
    'return ", ".join(attente)';
  return { nom: 'espace-evenement – démonstration (données fictives)', tables: {
      Structures: { colonnes: [{ id: 'Nom' }, { id: 'Sigle' }, { id: 'Type', type: 'Choice', choices: TYPES_STRUCTURE }, { id: 'Parent', type: 'Ref:Structures', label: 'Rattachée à', affiche: 'Nom' }], lignes: structures },
      Personnes: { colonnes: [{ id: 'Nom', label: 'Nom et prénom' }, { id: 'Email', label: 'Adresse électronique' }, { id: 'Structure', type: 'Ref:Structures', label: 'Structure de rattachement', affiche: 'Nom' }, { id: 'Fonction' },
        { id: 'Inscription', type: 'Ref:Inscriptions', label: 'Inscription (si inscrite)', formula: 'e = ($Email or "").strip().lower()\nreturn Inscriptions.lookupOne(Cle=e) if e else None', affiche: 'Nom' },
        { id: 'Config_annuaire' }], lignes: personnes },
      Reunions: { colonnes: [{ id: 'Titre', label: 'Séance' }, { id: 'Instance', type: 'Choice', label: 'Type de séance', choices: TYPES_SEANCE }, { id: 'Date', type: 'Date', options: DF }, { id: 'Heure' },
        { id: 'Duree_prevue', type: 'Int', label: 'Durée prévue (minutes)' }, { id: 'Lieu' }, { id: 'Animation', label: 'Intervention ou animation' }, { id: 'Secretariat', label: 'Secrétariat' }, { id: 'Participants' }, { id: 'Excuses', label: 'Excusés' }, { id: 'Objectif' },
        { id: 'Statut', type: 'Choice', choices: STATUTS_REUNION }, { id: 'Config_reunion' },
        { id: 'Places', type: 'Int', label: 'Places (0 = sans limite)' },
        { id: 'Inscrits', type: 'Int', formula: 'len([i for i in Inscriptions.lookupRecords(Statut="Confirmée") if rec in i.Seances])' },
        { id: 'Places_restantes', type: 'Int', label: 'Places restantes', formula: 'return None if not $Places else max(0, $Places - $Inscrits)' },
        { id: 'Complet', type: 'Bool', formula: 'bool($Places) and $Inscrits >= $Places' },
        { id: 'Presents', type: 'Int', label: 'Présents', formula: 'len(Presences.lookupRecords(Seance=$id, Presence="Présent"))' }], lignes: seances },
      Points: { colonnes: [{ id: 'Reunion', type: 'Ref:Reunions', affiche: 'Titre' }, { id: 'Titre' }, { id: 'Description' }, { id: 'Type', type: 'Choice', choices: ['Information', 'Échange', 'Décision'] },
        { id: 'Duree', type: 'Int' }, { id: 'Porteur' }, { id: 'Statut', type: 'Choice', choices: ['Proposé', 'Retenu', 'Reporté', 'Écarté'] }, { id: 'Ordre', type: 'Numeric' }, { id: 'Notes' }, { id: 'Traite', type: 'Bool' },
        { id: 'Propose_par', formula: 'user.Name', trigger: true }, { id: 'Propose_le', type: 'DateTime:Europe/Paris', formula: 'NOW()', trigger: true }], lignes: points },
      Decisions: { colonnes: [{ id: 'Reunion', type: 'Ref:Reunions', affiche: 'Titre' }, { id: 'Point', type: 'Ref:Points', affiche: 'Titre' }, { id: 'Texte' }], lignes: decisions },
      Actions_reunion: { colonnes: [{ id: 'Reunion', type: 'Ref:Reunions', affiche: 'Titre' }, { id: 'Point', type: 'Ref:Points', affiche: 'Titre' }, { id: 'Intitule', label: 'Action' }, { id: 'Responsable' },
        { id: 'Echeance', type: 'Date', label: 'Échéance', options: DF }, { id: 'Etat', type: 'Choice', label: 'État', choices: ['À faire', 'En cours', 'Fait', 'Abandonné'] }], lignes: actionsR },
      Inscriptions: { colonnes: [{ id: 'Nom', label: 'Nom et prénom' }, { id: 'Courriel', label: 'Adresse électronique' }, { id: 'Structure', label: 'Structure ou service' }, { id: 'Fonction' },
        { id: 'Seances', type: 'RefList:Reunions', label: 'Séances', affiche: 'Titre' }, { id: 'Besoins', label: 'Besoins particuliers' }, { id: 'Accord', type: 'Bool', label: 'Accord émargement' },
        { id: 'Statut', type: 'Choice', choices: ['Confirmée', 'Annulée'], formula: '"Confirmée"', trigger: true },
        { id: 'Inscrite_le', type: 'DateTime:Europe/Paris', label: 'Inscrite le', formula: 'NOW()', trigger: true, options: DTF },
        { id: 'Cle', label: 'Clé (calculée)', formula: '($Courriel or "").strip().lower()' },
        { id: 'Liste_attente', label: 'En liste d\'attente pour', formula: F_ATTENTE },
        { id: 'En_attente', type: 'Bool', label: 'En liste d\'attente', formula: 'bool($Liste_attente)' },
        { id: 'Config_questionnaire' }, { id: 'Config_graphique' }], lignes: inscriptions },
      Presences: { colonnes: [{ id: 'Seance', type: 'Ref:Reunions', label: 'Séance', affiche: 'Titre' }, { id: 'Inscription', type: 'Ref:Inscriptions', label: 'Inscrit', affiche: 'Nom' },
        { id: 'Presence', type: 'Choice', label: 'Présence', choices: ['Présent', 'Absent'], formula: '"Présent"', trigger: true },
        { id: 'Structure', label: 'Structure', formula: '$Inscription.Structure' }], lignes: presences },
      Ressources: { colonnes: [{ id: 'titre', label: 'Titre' }, { id: 'type', type: 'Choice', label: 'Type', choices: ['Support', 'Outil', 'Compte rendu'] }, { id: 'resume', label: 'En bref' }, { id: 'description', label: 'Présentation' },
        { id: 'lien', label: 'Lien' }, { id: 'date', type: 'Date', label: 'Date', options: DF }, { id: 'publie', type: 'Bool', label: 'Publiée' }, { id: 'Config_catalogue' }], lignes: ressources },
      Satisfaction: { colonnes: [{ id: 'Note', type: 'Int' }, { id: 'Utilite', type: 'Int', label: 'Utilité' }, { id: 'Seance_preferee', type: 'Ref:Reunions', label: 'Séance préférée', affiche: 'Titre' }, { id: 'Commentaire' },
        { id: 'Courriel', label: 'Adresse électronique' },
        { id: 'Recu_le', type: 'DateTime:Europe/Paris', label: 'Reçu le', formula: 'NOW()', trigger: true, options: DTF },
        { id: 'Cle', label: 'Clé (calculée)', formula: '($Courriel or "").strip().lower()' },
        { id: 'Inscription', type: 'Ref:Inscriptions', label: 'Inscription', formula: 'Inscriptions.lookupOne(Cle=$Cle) if $Cle else None', affiche: 'Nom' },
        { id: 'Seance_preferee_titre', label: 'Séance préférée (titre)', formula: '$Seance_preferee.Titre' },
        { id: 'Config_questionnaire' }], lignes: satis }
    },
    reglages: [{ table: 'Reunions', colonne: 'Config_reunion', valeur: reunion }, { table: 'Inscriptions', colonne: 'Config_questionnaire', valeur: inscription },
      { table: 'Satisfaction', colonne: 'Config_questionnaire', valeur: satisfaction }, { table: 'Ressources', colonne: 'Config_catalogue', valeur: catalogue },
      { table: 'Inscriptions', colonne: 'Config_graphique', valeur: graphique }],
    pages: [
      { nom: 'Programme', sections: [{ table: 'Reunions', type: 'custom', titre: 'Programme', url: W + 'grist-reunion/v1/' }] },
      { nom: 'Places et liste d\'attente', indent: 1, table: 'Reunions' },
      { nom: 'Inscriptions', table: 'Inscriptions', sections: [{ table: 'Inscriptions', type: 'single', titre: 'Fiche de l\'inscription', lien: { depuis: 'principale' } }] },
      { nom: 'Formulaire d\'inscription', indent: 1, sections: [{ table: 'Inscriptions', type: 'custom', titre: 'Éditeur du widget', url: W + 'grist-questionnaire/v1/editeur.html' }] },
      { nom: 'Émargement', sections: [{ cle: 's', table: 'Reunions', type: 'record', titre: 'Séances' }, { table: 'Presences', type: 'record', titre: 'Présences', lien: { depuis: 's', colonne: 'Seance' } }] },
      { nom: 'Ressources', sections: [{ table: 'Ressources', type: 'custom', titre: 'Ressources de l\'événement', url: W + 'grist-catalogue/v1/index.html' }] },
      { nom: 'Éditeur des ressources', indent: 1, sections: [{ table: 'Ressources', type: 'custom', titre: 'Éditeur du widget', url: W + 'grist-catalogue/v1/editeur.html' }] },
      { nom: 'Fiches', indent: 1, table: 'Ressources' },
      { nom: 'Satisfaction', table: 'Satisfaction' },
      { nom: 'Questionnaire de satisfaction', indent: 1, sections: [{ table: 'Satisfaction', type: 'custom', titre: 'Éditeur du widget', url: W + 'grist-questionnaire/v1/editeur.html' }] },
      { nom: 'Bilan', sections: [{ table: 'Inscriptions', type: 'custom', titre: 'Bilan', url: W + 'grist-graphique/v1/index.html' }] },
      { nom: 'Éditeur du bilan', indent: 1, sections: [{ table: 'Inscriptions', type: 'custom', titre: 'Éditeur du widget', url: W + 'grist-graphique/v1/editeur.html' }] },
      { nom: 'Intervenants et organisation', sections: [{ table: 'Personnes', type: 'custom', titre: 'Annuaire', url: W + 'grist-annuaire/v1/' }] },
      { nom: 'Structures', indent: 1, table: 'Structures' }
    ] };
})();
'ok';
