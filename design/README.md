# Refonte Progress Pulse : dossier de design

Maquette validée le 28 décembre 2026. Ce dossier sert de référence pour l'implémentation dans l'app React Native.

- `captures/` : les 54 écrans en image (390 px de large). **À regarder en premier.** Les carrés roses remplacent les photos d'exercices et illustrations : garde celles de l'app.
- `ecrans/` : le code HTML de chaque écran, pour les mesures, les textes exacts et la logique des gestes. Ces fichiers se lisent, ils ne s'ouvrent pas seuls dans un navigateur.
- `design-system/README.md` : les règles générales. `tokens.json` : couleurs, tailles, rayons. `composants/` : une fiche par composant, et `bundle.css` pour les valeurs exactes.
- `design-system/icones/` : les SVG.
- `CHANGEMENTS.md` : ce qui a changé depuis les versions précédentes de ce dossier.

En cas de désaccord : la capture et l'écran priment pour l'apparence, le README du design system pour les règles.

## Règles de travail

1. C'est une refonte visuelle. Ne change ni l'API, ni le format des données, ni le stockage, sans le demander.
2. Le HTML est une référence, pas du code à convertir. Réutilise les conventions du projet.
3. Aucune couleur, taille ou rayon en dur dans un écran : tout passe par le thème.
4. Un composant existe une seule fois. S'il manque, crée-le dans la bibliothèque, pas dans l'écran.
5. Ne pas ajouter de dépendance sans expliquer pourquoi.

## Points d'attention en React Native

- **Police** : Hanken Grotesk, en fichiers statiques 400, 500, 600 et 700. Une police variable est mal prise en charge.
- **Verre** : cartes et boutons sont de simples fonds blancs translucides. Seules les barres du bas ont un flou derrière elles, qui demande un module de flou. À défaut, fond translucide un peu plus dense.
- **Dégradés** : fond d'écran, et fondu bas de la photo d'exercice.
- **Barre du bas** : tenir compte des zones sûres (encoche, barre d'accueil), en plus des 26 px.
- **Popups** : montent du bas, se ferment en tirant vers le bas ou en touchant le voile, et passent au-dessus du clavier.
- **Chiffres** : `fontVariant: ['tabular-nums']` pour le chrono et les réglages.
- **Chrono** : calculer le temps restant depuis une heure de fin, pour rester juste quand l'app passe en arrière-plan.

## Comportements non évidents

- **Ligne d'exercice** : trois points tant qu'aucune série n'est faite ; « 1/3 » et contour vert dès la première série enregistrée ; coche verte à l'objectif atteint. Toucher la carte lance l'exercice.
- **− et +** : appui court = un pas ; appui long = défilement, sauf la charge au minuteur, où il ouvre la molette du pas.
- **Saisie au clavier** : la valeur entre − et + est un champ. Voir `composants/Stepper/README.md`.
- **Série suivante** : disponible avant et pendant le chrono. Enregistre la saisie affichée et ouvre la série suivante. À la dernière série, le bouton devient « Terminer l'exercice » (pas de capture).
- **Barre à trois actions** : Retour se détache dans un rond.

## Réponses à l'audit

- **Arrêter la séance** : bouton « Arrêter » en haut à droite (`SeanceEnCours`), avec confirmation (`SeanceArret`). L'en-tête reste fixe au défilement. « Terminer » reste l'action principale. Garde le comportement actuel de l'app ; si l'arrêt enregistre déjà quelque chose, adapte le texte de la popup.
- **Cardio** : durée et résistance remplacent séries, répétitions, charge et repos (`CardioAjout`, `CardioSaisie`). Garde les unités et les limites actuelles de l'app. Le chrono décompte la durée visée.
- **Renommer et Supprimer la séance** : en haut à droite avant de commencer (`Seance`), dans le même en-tête fixe.
- **Erreurs** : `MainErreur` (erreur générale, juste au-dessus du bouton) et `InscriptionErreur` (erreur sur un champ). Tokens `danger`, `danger-soft`, `danger-border`. Garde les messages existants s'ils sont clairs, au tutoiement.
- **Temps de repos libre** : déjà couvert. Le champ entre − et + se tape au clavier : « 130 » donne 1:30. Voir `composants/Stepper/README.md`.
- **Logos** : garde les 22, dans une grille de six colonnes (`RecapLogos`). Les cases en pointillé sont les 16 logos de l'app non dessinés ici.
- **10 dernières performances** : glisser ou toucher les deux flèches passe d'une séance à l'autre (`Exercice`), de la plus récente à la dixième.
- **Bulles des graphiques** : remplacées par la valeur du point choisi, en haut à droite du graphique (`StatsExercice`, `Poids`).
- **Confettis** : gardés à la fin de séance (`Fin`). Ils tombent une fois puis s'effacent. Pas d'animation si le téléphone demande de réduire les mouvements.

## Ordre conseillé

0. Audit, sans modifier de code
1. Thème : tokens, police, fond d'écran, icônes
2. Composants de base : Button, IconButton, TabBar, ActionBar, Sheet, Stepper, TextField, cartes et lignes
3. Séance en cours (le cœur de l'app)
4. Accueil, poids et réglages
5. Création d'une séance
6. Progression et historique
7. Connexion et préparation
8. Nettoyage : anciens styles et composants inutilisés

## Correspondance des écrans

Le nom du fichier est le même dans `ecrans/` et `captures/`.

### 1. Connexion et préparation

| Écran | Fichier |
|---|---|
| Connexion | `Main` |
| Inscription | `Inscription` |
| Mot de passe oublié · email | `MdpEmail` |
| Mot de passe oublié · code | `MdpCode` |
| Mot de passe oublié · nouveau | `MdpNouveau` |
| Mot de passe oublié · confirmé | `MdpOk` |
| Préparation des exercices | `Preparation` |
| Préparation · échec | `PreparationEchec` |

### 2. Accueil, poids et réglages

| Écran | Fichier |
|---|---|
| Accueil | `Accueil` |
| Accueil · sans séance | `AccueilVide` |
| Suivi de poids | `Poids` |
| Poids · ajouter une pesée | `PoidsAjout` |
| Poids · définir un objectif | `PoidsObjectif` |
| Réglages | `Reglages` |
| Réglages · email | `ReglagesEmail` |
| Réglages · mot de passe | `ReglagesMdp` |
| Réglages · nom | `ReglagesNom` |
| Son du minuteur | `Son` |

### 3. Création d'une séance

| Écran | Fichier |
|---|---|
| Type de séance | `TypeSeance` |
| Niveau de la séance | `Niveau` |
| Séances prédéfinies | `ChoixSeance` |
| Groupes musculaires | `Muscles` |
| Choix des exercices | `ChoixExercices` |
| Ajouter un exercice | `AjoutExercice` |
| Récapitulatif | `Recap` |
| Récapitulatif · modifier un exercice | `RecapModifier` |
| Récapitulatif · nommer la séance | `RecapNom` |
| Récapitulatif · vide | `RecapVide` |

### 4. Séance en cours

| Écran | Fichier |
|---|---|
| Séance · avant de commencer | `Seance` |
| Séance · renommer | `SeanceRenommer` |
| Séance · en cours | `SeanceEnCours` |
| Séance · menu d’un exercice | `SeanceMenu` |
| Exercice | `Exercice` |
| Exercice · instructions | `Instructions` |
| Minuteur · saisie | `Minuteur` |
| Minuteur · repos en cours | `MinuteurActif` |
| Minuteur · molette du pas | `Molette` |
| Exercice · série suivante | `ExerciceSuivant` |
| Remplacer un exercice | `Remplacer` |
| Remplacer · saisie | `RemplacerForm` |
| Fin de séance | `Fin` |

### 5. Progression et historique

| Écran | Fichier |
|---|---|
| Ma progression | `Progression` |
| Statistiques d’un exercice | `StatsExercice` |
| Statistiques par muscle | `ParMuscle` |
| Tous les exercices | `TousExercices` |
| Toutes les séances · filtre ouvert | `ToutesSeances` |
| Suivi de séance | `Historique` |
| Historique d’une séance | `HistoriqueSeance` |

### 6. États et cas particuliers

| Écran | Fichier |
|---|---|
| Séance · arrêter | `SeanceArret` |
| Cardio · objectif | `CardioAjout` |
| Cardio · saisie | `CardioSaisie` |
| Connexion · erreur | `MainErreur` |
| Inscription · erreurs | `InscriptionErreur` |
| Nommer la séance · 22 logos | `RecapLogos` |
