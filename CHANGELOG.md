# Journal des modifications

Les fichiers de l'espace évoluent sans casser ce qui existe : un document déjà importé garde son fonctionnement.

## 2026-12-15 (pages éditeur)
- Fichiers `.grist` : les pages qui ouvrent un widget en mode éditeur s'appellent désormais « Éditeur … » (par exemple *Éditeur de l'annuaire*), comme les pages *Éditeur des indicateurs* ou *Éditeur des ressources*. Les pages de lecture (catalogue, tableau de bord) gardent leur nom. Seul le nom des pages change : un document déjà installé n'est pas touché.

## 2026-12-11 (ateliers en rotation)
- Répartition automatique des ateliers en rotation : chaque personne classe les ateliers, Grist attribue un atelier par rotation (jamais deux fois le même) sans dépasser les places, dans l'ordre d'arrivée. Tables `Rotations` et `Ateliers`, colonnes `Classement`, `Répartition`, `À vérifier`, `Répartition annoncée` et `Changée depuis l'annonce` dans `Inscriptions`.
- Page *Répartition des ateliers* : contrôle par rotation (sans atelier, places manquantes), remplissage par atelier, et inscriptions à vérifier en tête ; seules les colonnes utiles au contrôle sont affichées.
- Formulaire d'inscription : étape *Vos ateliers* (classement), à supprimer si l'événement n'a pas de rotation. Un document déjà importé n'est pas modifié ; pour utiliser la répartition, importez le nouveau fichier de l'espace (les ajouts sont de nouvelles tables, colonnes et pages).
- Exemple : la journée de suivi propose quatre ateliers en deux rotations (l'atelier de suivi unique est remplacé) ; adresses électroniques des inscrits fictifs rendues uniques.

## 2026-12-03 (journée de suivi, clôture complète)
- Exemple : une journée de suivi dans un mois (deux séances, inscriptions ouvertes, l'atelier presque complet et sa liste d'attente), à côté de l'événement passé ; la séance de clôture a son ordre du jour, ses décisions et ses actions ; l'ordre du jour de la journée de suivi est en préparation. Le programme montre ainsi une séance à venir et un compte rendu.
- Émargement depuis la séance (onglet *Émargement* de grist-reunion) : inscriptions confirmées de la séance, un clic par personne.
- Statistiques de visite (onglet *Statistiques* de chaque widget).

## 2026-12-03 (première version)
- Première version : programme (grist-reunion) avec places par séance, inscriptions par formulaire au DSFR (grist-questionnaire) avec liste d'attente calculée, émargement, ressources (grist-catalogue), satisfaction reliée à l'inscription, bilan (grist-graphique), intervenants et organisation (grist-annuaire). Fichiers `.grist` vide et exemple, reliés d'emblée à l'annuaire.
