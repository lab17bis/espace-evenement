# espace-evenement

> **Espace Grist clé en main.** Un document Grist prêt à l'emploi pour **organiser un événement** (séminaire, journée d'étude, accueil d'une délégation) : le programme, les inscriptions avec places et liste d'attente, la répartition d'ateliers en rotation selon les vœux, l'émargement, les ressources, la satisfaction et le bilan, au Système de design de l'État (DSFR).

Un **espace** est un document Grist complet — tables, formules, pages, widgets et réglages — à importer en une fois. Il assemble des widgets de la famille `grist-…` autour d'une manière de travailler. Chaque widget reste utilisable seul.

Le document **est** l'événement : pour un nouvel événement, importez un nouveau fichier.

## À quoi ça sert

- **Construire le programme** : chaque séance (plénière, atelier, table ronde) a son horaire, son lieu, son intervention et un nombre de places.
- **Inscrire** avec un formulaire au DSFR : chaque personne choisit ses séances dans le programme. Au-delà des places d'une séance, elle est inscrite sur **liste d'attente**, dans l'ordre d'arrivée ; une annulation libère la place de la suivante.
- **Répartir des ateliers en rotation** : quand tout le monde suit un atelier par rotation (les mêmes ateliers à chaque rotation), chaque personne **classe les ateliers** du plus au moins souhaité, et Grist attribue à chacune un atelier par rotation, sans dépasser les places et sans deux fois le même. La page *Répartition des ateliers* sert à tout vérifier.
- **Émarger** : la page *Émargement* liste, séance par séance, les présents et les absents.
- **Partager les ressources** (supports, outils, comptes rendus) dans un catalogue publiable.
- **Recueillir la satisfaction** après l'événement : chaque avis est relié à l'inscription par l'adresse électronique.
- **Faire le bilan** : inscrits, liste d'attente, présence, satisfaction, remplissage des séances, inscrits par structure.

## Ce que contient l'espace

| Page | Outil | Contenu |
| --- | --- | --- |
| **Éditeur du programme** | [grist-reunion](https://github.com/lab17bis/grist-reunion) | Les séances : horaire, lieu, intervention, objectif. Page *Places et liste d'attente* pour régler les places et suivre le remplissage. Table `Reunions`. |
| **Inscriptions** | tables Grist, [grist-questionnaire](https://github.com/lab17bis/grist-questionnaire) | Liste et fiche des inscriptions, séances choisies, liste d'attente calculée. Page *Formulaire d'inscription* pour concevoir et publier le formulaire. Table `Inscriptions`. |
| **Ateliers en rotation** | tables Grist, [grist-questionnaire](https://github.com/lab17bis/grist-questionnaire) | Page *Répartition des ateliers* : rotations, ateliers et places, remplissage, et la répartition de chaque personne avec ce qui reste à vérifier. Tables `Rotations` et `Ateliers`, colonnes `Classement`, `Répartition` et `À vérifier` des inscriptions. |
| **Émargement** | tables Grist, [grist-reunion](https://github.com/lab17bis/grist-reunion) | Séances et présences de chaque séance. Le jour même, l'onglet *Émargement* d'une séance (page *Éditeur du programme*) liste les inscriptions confirmées : un clic par personne, Présent ou Absent. Table `Presences`. |
| **Ressources** | [grist-catalogue](https://github.com/lab17bis/grist-catalogue) | Supports, outils et comptes rendus. Pages *Éditeur des ressources* et *Fiches*. Table `Ressources`. |
| **Satisfaction** | tables Grist, [grist-questionnaire](https://github.com/lab17bis/grist-questionnaire) | Avis reçus et page *Questionnaire de satisfaction*. Table `Satisfaction`. |
| **Bilan** | [grist-graphique](https://github.com/lab17bis/grist-graphique) | Tableau de bord. Page *Éditeur du bilan* pour le modifier. |
| **Éditeur des intervenants et de l'organisation** | [grist-annuaire](https://github.com/lab17bis/grist-annuaire) | Équipe d'organisation et intervenants. Tables `Personnes` et `Structures`. |

## L'installer en 2 minutes

1. **Télécharger** le fichier de l'espace :
   - [`espace-evenement.grist`](https://github.com/lab17bis/espace-evenement/raw/main/espace-evenement.grist) : l'espace vide, prêt à l'usage ;
   - [`espace-evenement-exemple.grist`](https://github.com/lab17bis/espace-evenement/raw/main/espace-evenement-exemple.grist) : le même, rempli de données fictives, pour essayer.
2. **L'importer dans Grist** : depuis l'accueil de votre espace Grist, *Ajouter › Importer un document*, puis choisissez le fichier.
3. **L'ouvrir** : les pages et les widgets sont déjà en place. Si Grist le demande, confirmez l'accès complet des widgets au document.
4. **Inviter l'équipe** (*Partager*), en éditeur pour celles et ceux qui saisissent.

Vous êtes propriétaire du document importé. Rien n'est installé ailleurs : les widgets sont des pages web publiques, qui lisent et écrivent dans votre document avec les droits de la personne connectée.

Les widgets sont chargés depuis leur **adresse stable** (`…/v1/`) : une évolution d'un widget ne modifie pas votre espace sans que vous l'ayez décidé.

## Le régler

- **Programme** : saisissez les séances dans le widget, puis leur nombre de places dans la page *Places et liste d'attente* (0 = sans limite).
- **Formulaire d'inscription** : remplacez « Nom de l'événement » dans l'en-tête, puis onglet *Publication* pour obtenir le lien à diffuser. Les séances proposées sont celles du programme, sans les ressaisir.
- **Questionnaire de satisfaction** : à publier après l'événement, de la même façon.
- **Ressources** et **bilan** : pages *Éditeur des ressources* et *Éditeur du bilan*.

Le formulaire public ne lit pas les inscriptions déjà reçues : il ne peut pas fermer une séance complète. Les personnes inscrites au-delà des places sont placées en liste d'attente (colonne *En liste d'attente pour*) ; prévenez-les depuis la page *Inscriptions*.

## Répartir des ateliers en rotation

À utiliser quand les inscrits suivent **un atelier par rotation** (par exemple deux rotations l'après-midi, les mêmes ateliers à chaque fois) et que chaque atelier a une jauge. Il n'y a pas de jauge en direct : le formulaire public ne lit pas les inscriptions déjà reçues, donc il ne peut pas fermer un atelier plein. La répartition se calcule dans Grist.

- **Régler** : page *Répartition des ateliers*. Saisissez les rotations (nom, horaire, ordre) et les ateliers avec leurs **places par rotation** (0 = sans limite). Dans le formulaire d'inscription, l'étape *Vos ateliers* propose le classement ; supprimez-la si l'événement n'a pas de rotation. Pour que personne ne l'oublie, rendez la question obligatoire.
- **La règle** : les inscriptions confirmées sont parcourues dans l'ordre d'arrivée. Chaque personne reçoit ses ateliers les mieux classés qui ont encore de la place, un par rotation, jamais deux fois le même. Les ateliers qu'elle n'a pas classés servent de repli, dans l'ordre de la liste, pour que personne ne reste sans place tant qu'il en reste. Les inscriptions annulées ne comptent pas, et un même courriel inscrit deux fois n'est compté qu'une fois.
- **Tout se recalcule seul** à chaque inscription, annulation ou changement de places. L'ordre d'arrivée garde les attributions stables : une arrivée tardive ne change rien pour les autres.
- **Vérifier** : la page affiche, par rotation, les inscrits, ceux qui ont un atelier, ceux qui n'en ont pas et les places manquantes ; pour chaque atelier, le remplissage de chaque rotation et le nombre de personnes qui l'ont classé en premier. Les inscriptions à vérifier remontent en tête (colonne *À vérifier* : pas de classement, sans atelier à une rotation, doublon de courriel).
- **Communiquer** : la colonne *Répartition* donne, pour chaque personne, son atelier à chaque rotation. Après l'envoi, copiez-la dans *Répartition annoncée* : la case *Changée depuis l'annonce* repère alors toute personne dont l'attribution a bougé.

Limites : il faut prévoir **au moins deux places par inscrit** au total (une par rotation), avec une marge d'environ 10 %, car un atelier déjà suivi à une rotation ne peut pas être pris à l'autre : à plein, quelques personnes peuvent rester sans place et sont alors listées. Une annulation **avant** d'autres inscriptions peut libérer une place mieux classée pour une inscription suivante : l'attribution de cette personne change, et la colonne *Changée depuis l'annonce* le signale. L'émargement par atelier et rotation n'est pas géré. Les séances du programme et les ateliers en rotation sont deux mécanismes distincts : utilisez celui qui correspond à l'événement.

## Relié d'emblée

- Les séances choisies sont une **référence au programme** : renommer une séance la renomme partout.
- Chaque avis de satisfaction retrouve son **inscription** par l'adresse, et la séance préférée est une référence au programme.
- Une fiche de l'annuaire retrouve l'**inscription** de la personne par son adresse ; l'onglet *Importer* de l'annuaire propose d'ajouter les inscrits qui n'ont pas de fiche.
- Les noms saisis dans les séances (intervention, secrétariat, participants) sont reliés à leur fiche de l'annuaire (`…_fiche`, `…_fiches`). Le texte saisi est gardé.

## Statistiques de visite

Chaque widget a un onglet *Statistiques* : les visites des pages du document (formulaires publics, catalogue des ressources, bilan…) par jour, par heure et par page. Une mise en route d'un clic par document, puis un lien à coller ; rien qui identifie une personne. Le détail est dans le README de chaque widget.

## Données et droits d'accès

Les inscriptions contiennent des données personnelles (nom, adresse, structure, besoins particuliers) : n'invitez que l'équipe d'organisation, ne publiez jamais la table `Inscriptions`, et supprimez les inscriptions quand elles ne sont plus utiles (le formulaire d'exemple annonce trois mois). Le formulaire public n'écrit que dans la table choisie. Pour une page publique (programme, ressources), suivez l'onglet *Publication* de chaque widget : il indique ce qui est exposé.

Les tables `Personnes` et `Structures` suivent la règle commune des widgets : un widget de la famille ajouté plus tard les reprend et les complète, au lieu d'en créer d'autres.

Les fichiers de ce dépôt ne contiennent aucune donnée réelle. L'exemple est entièrement fictif.

## Le reconstruire

Le dossier [`outils/`](outils) contient de quoi reconstruire l'espace dans un document Grist neuf, par exemple pour l'adapter : `construire.js` (le constructeur commun) et `espace-evenement.js` (la description de l'espace : tables, formules, pages, widgets, réglages et données fictives). Les deux s'exécutent dans la console du navigateur, sur une page Grist où vous êtes connecté. `ajouter_liens.py` pose les colonnes de lien vers l'annuaire dans un fichier `.grist`. La plupart des personnes n'en ont pas besoin : importer le fichier `.grist` suffit.

## Widgets utilisés

- [grist-reunion](https://github.com/lab17bis/grist-reunion) : réunions au DSFR : ordre du jour participatif, séance, compte rendu et suivi des actions.
- [grist-questionnaire](https://github.com/lab17bis/grist-questionnaire) : questionnaires au DSFR avec logique conditionnelle, notes sur une échelle, classement, tableau de choix, médias et options de réponse.
- [grist-catalogue](https://github.com/lab17bis/grist-catalogue) : catalogue de fiches au DSFR, avec recherche et filtres.
- [grist-graphique](https://github.com/lab17bis/grist-graphique) : tableaux de bord et indicateurs à seuils au DSFR.
- [grist-annuaire](https://github.com/lab17bis/grist-annuaire) : annuaire des personnes et des structures d'un document : recherche, fiches, doublons, import, protection des données.

## Autres espaces

- [espace-pilotage](https://github.com/lab17bis/espace-pilotage) : regarder et décider : un écran d'équipe qui rassemble indicateurs, réunions, projets, priorités et parties prenantes.
- [espace-collaboratif](https://github.com/lab17bis/espace-collaboratif) : faire ensemble : réunions, projets partagés, décisions collectives et ressources communes d'une équipe.
- [espace-accompagnement](https://github.com/lab17bis/espace-accompagnement) : suivre les personnes qui sollicitent un service : offre de service, sollicitations, contacts et satisfaction.
- [espace-sondage](https://github.com/lab17bis/espace-sondage) : concevoir un questionnaire, savoir qui a répondu et lire les résultats en indicateurs.
- [espace-communaute](https://github.com/lab17bis/espace-communaute) : animer une communauté de pratique ou un réseau : membres, groupes, rencontres, présences, ressources partagées, retours, carte et liens entre acteurs.
- [espace-contributions](https://github.com/lab17bis/espace-contributions) : faire participer : boîte à idées, valorisation des réalisations des équipes, votes et suites données.
- [espace-evenement](https://github.com/lab17bis/espace-evenement) : organiser un événement : programme, inscriptions avec places et liste d'attente, émargement, ressources, satisfaction et bilan.
- [espace-referentiel](https://github.com/lab17bis/espace-referentiel) : recenser des démarches, applications ou textes de référence, leurs responsables et leurs dates de révision.

## Écosystème

- **[Grist](https://grist.numerique.gouv.fr)** : tableur-base de données libre ([gristlabs/grist-core](https://github.com/gristlabs/grist-core)), proposé aux agents publics par la [DINUM](https://www.numerique.gouv.fr/) dans [La Suite numérique](https://lasuite.numerique.gouv.fr/). L'espace s'importe dans toute instance de Grist.
- **[Système de design de l'État (DSFR)](https://www.systeme-de-design.gouv.fr/)** ([GouvernementFR/dsfr](https://github.com/GouvernementFR/dsfr)). Son usage est réservé aux sites des services de l'État.

## Mots-clés

Grist, espace Grist, modèle Grist, document clé en main, événement, séminaire, journée d'étude, inscription, formulaire d'inscription, liste d'attente, jauge, ateliers en rotation, répartition des ateliers, classement des vœux, émargement, feuille de présence, programme, ressources, satisfaction, bilan, DSFR, Système de design de l'État, La Suite numérique, service public, logiciel libre.

## Licence

Fichiers de l'espace et documentation sous licence Creative Commons [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) : réutilisation et adaptation autorisées, en citant la source et en partageant sous la même licence. Le code des widgets est sous licence MIT, dans leurs dépôts.

Conçu par le Lab 17 bis, laboratoire d'innovation publique de l'académie de Reims. Contact : <lab17bis@ac-reims.fr>
