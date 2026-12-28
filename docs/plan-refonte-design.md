# Plan : refonte du design

Décidé avec Thomas le 28/12/2026. Mettre à jour les cases et le journal au fur et à mesure.

## Objectif

Remplacer tout l'ancien design par la maquette du dossier `design/`. À la fin, il ne reste aucun ancien style. L'API et le format des données envoyées ne changent pas.

## À lire avant chaque phase

1. Ce plan, surtout « Décisions » et la phase concernée.
2. `design/README.md` et `design/design-system/README.md`.
3. Les captures de la phase (`design/captures/`), puis leur HTML (`design/ecrans/`) pour les mesures et les textes.
4. La fiche de chaque composant utilisé (`design/design-system/composants/`).

En cas de désaccord : les décisions ci-dessous, puis la capture, puis les règles du design system.

## Décisions

| Sujet | Choix |
|---|---|
| Publication | Chaque phase est testée seule, mais rien n'est publié aux utilisateurs avant la fin de la phase 9 |
| Ancien design | Aucun écran ne garde les deux looks. En cas d'écart visuel, la maquette gagne |
| « Valider la saisie » | Enregistre la série tout de suite, verrouille les champs et lance le repos. À 0 : son, puis série suivante |
| « Série suivante » | Disponible avant et pendant le repos. Enregistre la saisie affichée si elle ne l'est pas déjà. À la dernière série : « Terminer l'exercice » |
| Arrêter la séance | Bouton « Arrêter » en haut à droite, avec confirmation (`SeanceArret`). Comme aujourd'hui, les données saisies sont perdues |
| Renommer, Supprimer la séance | En haut à droite avant de commencer. La suppression garde sa confirmation, au format Sheet |
| Onglets | 5, dont « Quitter », qui demande confirmation. « Se déconnecter » dans Réglages demande la même |
| Cardio | Durée et résistance (`CardioAjout`, `CardioSaisie`) |
| Logos | Les 22 logos actuels, avec leurs noms actuels dans `workout.image`. Grille de six colonnes (`RecapLogos`) |
| Erreurs | Tokens `danger`, `danger-soft`, `danger-border` (`MainErreur`, `InscriptionErreur`) |
| Exercice commencé | Ne peut plus être remplacé : « 1/3 » à la place des trois points |
| Bouton lecture | En séance, sur chaque exercice à faire : rond vert plein à côté de « 1/3 » pour un exercice commencé, atténué pour les suivants. Aucun sur un exercice terminé. Remplace « Pas d'icône play » de la fiche `ExerciseRow` |
| Exercice déjà ajouté | Au choix des exercices, toucher la carte ouvre sa modification. Crayon et corbeille à droite, coche sous le nom. Même crayon au récapitulatif et sur la séance avant de commencer |
| Ajouter à une séance existante | Même écran que « Remplacer » : recherche, filtre par muscle, liste. Remplace les tuiles de la maquette, gardées pour la création d'une séance |
| Séance vide | « Commencer » masqué, « Ajouter » reste disponible |
| Exercice terminé | Reste verrouillé, comme aujourd'hui, même si `design/README.md` dit que toucher la carte lance l'exercice |
| Réglage du repos au minuteur | −15 et +15 seulement, plus de sélecteur. Le repos se tape au clavier dans les popups |
| Pas de charge par défaut | Celui de l'exercice, sinon 2,5 kg. Au minuteur, un pas choisi sur la molette vaut pour cet exercice, jusqu'à la fin de la séance |
| Confettis | Gardés à la fin de séance. Aucun si le téléphone réduit les animations |
| Dernières performances | Les 10 dernières, en glissant ou avec deux flèches (`Exercice`) |
| Graphiques | Valeur du point touché en haut à droite, plus de bulle |

### Confirmé par Thomas pour la phase 4

- [x] **Pause du minuteur.** L'état du minuteur est déjà gardé sur le téléphone. On y ajoute l'heure de fin, le temps restant en pause et la durée totale. Rien ne change côté serveur ni pour les séances enregistrées.
- [x] **Fin du chrono cardio.** Le chrono mesure l'effort, pas un repos, donc « enregistrer puis lancer le repos » ne s'applique pas. À 0, son seulement. « Valider la saisie » enregistre la durée et la résistance affichées, puis revient à la séance.
- [x] **Unités cardio.** L'app accepte des décimales (0,5 par défaut) car le champ sert aussi à l'inclinaison et à la vitesse. La maquette montre un « niveau » entier. On garde les décimales et le pas actuel, comme le demande `design/README.md`.

## Dépendances

React Native 0.88.2 et Expo 58.1.5.

- Déjà installés et compatibles : `expo-blur`, `expo-linear-gradient`, `expo-font`, `react-native-svg`.
- À ajouter en phase 1 : `@expo-google-fonts/hanken-grotesk`. Fichiers de police, sans code natif.
- Flou Android : désactivé par défaut dans `expo-blur`. Utiliser `blurMethod="dimezisBlurViewSdk31Plus"` avec un `BlurTargetView`. Avant Android 12, fond translucide plus dense.
- Gestes : `PanResponder` et `Animated`, fournis par React Native. Pas de `react-native-gesture-handler` ni de `react-native-reanimated`.
- Toute autre dépendance se décide avec Thomas.

## Règles

- Aucune couleur, taille, police ni rayon en dur dans un écran : tout vient de `constants/theme.ts`.
- Un composant existe une seule fois, dans `components/`. Suivre l'organisation existante : `Nom/Nom.tsx`, `Nom.styles.ts`, `index.ts`.
- Garder les hooks, services et appels API existants. Changer la vue, pas la logique, sauf si la phase le demande.
- Garder les libellés d'accessibilité, et en mettre un sur chaque bouton sans texte.
- Zones sûres via `react-native-safe-area-context`, plus de marges fixes pour l'encoche.
- Les carrés roses des captures sont des images de l'app : garder les images actuelles.
- Un bug sans rapport avec la phase se note dans le journal, il ne se corrige pas au passage.

## Vérifier une phase

```bash
npx tsc --noEmit
npx expo export --platform android --output-dir /tmp/export
```

Les deux passent au départ de la refonte. ESLint ne démarre pas (`eslint.config.js` est à l'ancien format), et le projet n'a pas de tests.

Ensuite, comparer chaque écran à sa capture en 390 px de large, puis suivre les tests de la phase. Ce qui dépend du téléphone (flou, clavier, notifications, son, gestes) se teste sur iOS et Android : si ce n'est pas possible dans la session, l'écrire dans le journal au lieu de cocher.

## Branches et ordre

Branche d'intégration : `claude/determined-keller-g4ep5j`. Chaque phase part de sa dernière version et y revient une fois validée. `main` ne reçoit la refonte qu'après la phase 9.

```text
1 → 2 → ┬ 3 → 4 ┐
        ├ 5     │
        ├ 6     ├→ 9
        ├ 7     │
        └ 8     ┘
```

Les phases 1 et 2 se font seules, l'une après l'autre. Ensuite, 3, 5, 6, 7 et 8 peuvent avancer en parallèle.

Pour éviter les conflits pendant les phases parallèles :

- Chaque phase ne touche que les dossiers listés dans « Fichiers ».
- `App.tsx`, `constants/theme.ts`, `package.json` et `components/` sont figés après la phase 2. Si un composant manque ou doit changer, faire d'abord ce changement seul sur la branche d'intégration, puis mettre à jour les autres branches.
- Les anciens composants encore utilisés ailleurs ne sont pas supprimés : c'est la phase 9.
- Chaque phase coche ses cases et écrit sa ligne de journal dans ce fichier. En cas de conflit ici, garder les deux côtés.

## Phases

### Phase 1 : thème

Fichiers : `constants/theme.ts`, `App.tsx`, `package.json`, `app.json`, `components/Icon/`.

- [x] Couleurs, textes, espacements, rayons et tailles de `design/design-system/tokens.json`
- [x] Anciennes clés de `COLORS` gardées pour les écrans pas encore refaits
- [ ] Hanken Grotesk 400, 500, 600 et 700, chargée avant la fin de l'écran de démarrage. Une famille par graisse, sans `fontWeight` à côté
- [x] Nouveau dégradé de fond, avec le milieu à 55 %
- [x] Composant `Icon` : les 34 SVG de `design/design-system/icones/`, plus les 16 logos non dessinés, gardés depuis FontAwesome6

Tests : l'app s'ouvre en ligne et hors ligne, et tous les anciens écrans restent utilisables.

### Phase 2 : composants

Fichiers : `components/`, `App.tsx` (barre d'onglets et zones sûres).

Base :

- [x] Button (toutes les variantes, dont `danger`), IconButton, Checkbox
- [ ] TabBar, ActionBar et en-tête de séance fixe, avec le flou
- [ ] Sheet : monte du bas, se ferme en tirant ou en touchant le voile, passe au-dessus du clavier, ferme avec le bouton retour d'Android
- [x] Popup de confirmation sur Sheet, sur le modèle de `SeanceArret`
- [x] TextField avec erreur sur le champ, et alerte générale
- [ ] Stepper, petit et grand : appui long, saisie au clavier, limites, lecture du repos (« 130 », « 1:30 », « 90 », « 2 »)

Affichage :

- [x] Rows, OptionList, FilterChips, ChoiceCard, EmptyState, Metrics, ProgressBar, StepList, SetGrid
- [x] ExerciseRow : remplacera `ExerciseCard`, `ExerciseBtn` et `ReplacementRow`
- [ ] ExercisePhoto, à partir de `ExerciseImage`
- [x] MuscleTile, SessionCard, CurrentSessionCard
- [x] LineChart avec point choisi, MonthBars, RankList, Rating, LogoPicker

Partagés entre plusieurs phases :

- [ ] Popup d'objectif d'un exercice, musculation et cardio : remplacera `ExerciseFormModal`, `ModalCustomSets` et `CustomSetsModal`. Garder `useExerciseForm`
- [ ] Popup « nom et logo de la séance » : remplacera `ModalTitle` et `TitleModal`
- [x] Popup de choix de la période

Tests : navigation entre les onglets, « Quitter » avec confirmation, chaque popup avec le clavier ouvert, petit et grand écran. La barre d'onglets ne cache aucun contenu des anciens écrans.

### Phase 3 : séance

Écrans : `Seance`, `SeanceRenommer`, `SeanceEnCours`, `SeanceMenu`, `SeanceArret`, `Exercice`, `ExerciceSuivant`, `Instructions`, `Remplacer`, `RemplacerForm`, `Fin`.

Fichiers : `pages/workoutExecution/` sauf `TimerScreen/`.

- [ ] Séance avant et pendant, avec l'en-tête et la barre du bas fixes
- [x] « 1/3 » et contour vert sur un exercice commencé, coche sur un exercice terminé
- [x] Exercice, avec les 10 dernières performances et les flèches
- [x] Remplacer un exercice, pour cette fois ou définitivement
- [x] Fin de séance avec confettis

Tests : une séance complète avec musculation et cardio, ajout et remplacement d'un exercice, arrêt, app fermée puis rouverte au milieu, séance retrouvée dans l'historique.

### Phase 4 : minuteur

Après la phase 3. Voir les trois points confirmés ci-dessus.

Écrans : `Minuteur`, `MinuteurActif`, `Molette`, `CardioSaisie`.

Fichiers : `pages/workoutExecution/TimerScreen/`, `reducers/timer/`, `utils/notifications.ts`, et `useReplacedTimer.ts` si besoin.

- [x] Temps restant calculé depuis une heure de fin
- [ ] Pause et reprise, notification annulée puis reprogrammée
- [ ] ±15 s pendant le décompte : anneau et notification à jour
- [x] Enregistrement de la série dès « Valider la saisie »
- [x] « Série suivante » et « Terminer l'exercice »
- [ ] Molette (`StepDial`) : ouverture par appui long ou en touchant « par 2,5 kg », glisser à droite augmente
- [x] Cardio, avec ±60 s

Points de vigilance :

- Le numéro de série vient du nombre de séries enregistrées. Comme la série est enregistrée avant le repos, l'écran doit rester sur « Série 2 / 3 enregistrée » et ne pas passer à 3.
- Une série ne doit jamais être enregistrée deux fois : validation puis « Série suivante », retour arrière puis réouverture, ouverture par la notification, app fermée pendant le repos.
- Le repos enregistré avec la série reste la durée réglée, pas le temps restant.
- Un minuteur sauvegardé par l'ancienne version, sans les nouveaux champs, doit se charger sans erreur.

Tests : pause, reprise et ±15 s, app en arrière-plan et fermée, notification touchée, dernière série, chaque cas de double enregistrement ci-dessus.

### Phase 5 : accueil, poids et réglages

Écrans : `Accueil`, `AccueilVide`, `Poids`, `PoidsAjout`, `PoidsObjectif`, `Reglages`, `ReglagesEmail`, `ReglagesMdp`, `ReglagesNom`, `Son`.

Fichiers : `pages/tabs/`, `pages/settings/`.

- [x] Accueil avec la carte « Séance en cours »
- [ ] Suivi de poids, courbe et popups
- [ ] Réglages et popups
- [ ] Son du minuteur : aujourd'hui, il n'est enregistré que par le bouton retour de l'écran. Il doit l'être aussi avec le geste retour

Tests : compte sans séance, reprise d'une séance, poids sans objectif, objectif de prise de poids, erreurs de mot de passe, déconnexion.

### Phase 6 : création de séance

Écrans : `TypeSeance`, `Niveau`, `ChoixSeance`, `Muscles`, `ChoixExercices`, `AjoutExercice`, `CardioAjout`, `Recap`, `RecapModifier`, `RecapNom`, `RecapLogos`, `RecapVide`.

Fichiers : `pages/workoutCreation/`.

- [x] Type, niveau et séances prédéfinies
- [x] Muscles et choix des exercices
- [x] Récapitulatif, modification, nom et logo

Tests : séance personnalisée, séance prédéfinie, cardio, ajout à une séance existante et pendant une séance, nom déjà pris, échec réseau sans perte de la saisie.

### Phase 7 : progression et historique

Écrans : `Progression`, `StatsExercice`, `ParMuscle`, `TousExercices`, `ToutesSeances`, `Historique`, `HistoriqueSeance`.

Fichiers : `pages/stats/`.

- [x] Ma progression, avec le lien « Suivi de séance ». L'écran `history` existe, mais aucun bouton n'y mène aujourd'hui
- [x] Statistiques d'un exercice
- [x] Par muscle, tous les exercices, toutes les séances
- [x] Historique et détail d'une séance

Tests : chaque période, compte vide, une seule séance, exercice cardio (sans volume), exercice supprimé de la base.

### Phase 8 : connexion et préparation

Écrans : `Main`, `MainErreur`, `Inscription`, `InscriptionErreur`, `MdpEmail`, `MdpCode`, `MdpNouveau`, `MdpOk`, `Preparation`, `PreparationEchec`.

Fichiers : `pages/auth/`, `pages/setup/`.

- [ ] Connexion et inscription, avec erreurs
- [ ] Mot de passe oublié, 4 états
- [ ] Préparation des exercices. Garder « Continuer quand même » quand le téléchargement est long

Tests : identifiants faux, champs vides, sans réseau, code invalide, première ouverture de l'app.

### Phase 9 : nettoyage et publication

- [ ] Supprimer `Underline`, les anciennes modales, les anciens composants et les anciennes clés de `COLORS`
- [ ] Supprimer les images et dépendances devenues inutiles. Déjà repérées, importées nulle part : `react-native-wheel-time-picker` et `react-native-dotenv`
- [ ] Vérifier avant de retirer : `react-native-linear-gradient` (dépendance optionnelle de `react-native-gifted-charts`)
- [ ] Remplacer les imports `react-native-vector-icons`, qui ne figure pas dans `package.json`
- [ ] Chercher les couleurs et tailles en dur restantes
- [ ] Parcours complet sur iOS et Android
- [ ] Décider avec Thomas : nouvelle version de l'app ou mise à jour à distance. Une version installée sans le module de flou ou de SVG ne peut pas recevoir la refonte à distance

La fusion dans `main` et la publication se font seulement à la demande de Thomas.

## Journal

| Date | Phase | Fait, limites et problèmes trouvés |
|---|---|---|
| 28/12/2026 | 0 | Audit, maquette version 3 et plan |
| 28/12/2026 | 1 | Thème, police, dégradé et `Icon` faits. `tsc` et export Android passent. 24 écrans comparés avant et après dans un navigateur, serveur injoignable : seul le dégradé change. Connexion ouverte aussi, avec et sans la police. **À tester sur iOS et Android avant de cocher la police** : passage de l'écran de démarrage à l'app, ouverture en ligne et hors ligne |
| 28/12/2026 | 1 | Le token `accent-border` s'appelle `COLORS.accentBorderActive` : l'ancien `accentBorder` (12 %) sert encore dans les anciens écrans. À renommer en phase 9 |
| 28/12/2026 | 1 | `Icon` : `size` suit l'échelle de FontAwesome. Pour une icône de 534 de haut, `size={17}` donne les 17,7 px de la maquette. Le logo d'une séance se lit avec `getWorkoutLogoIcon(workout.image)` |
| 28/12/2026 | 1 | `app.json` inchangé : la police est chargée au lancement, sans code natif. `ExerciseSetupScreen` a son propre dégradé, encore avec le milieu à 50 % : ajouter `BACKGROUND_GRADIENT_LOCATIONS` en phase 8 |
| 28/12/2026 | 2 | Tous les composants sont faits. `tsc` et export Android passent. Composants comparés aux captures de la maquette dans un navigateur, à 390 px, et popup « nom et logo » aussi à 320 px. Essayés dans le navigateur : changement d'onglet, « Quitter », popups (voile, tirer, Échap, animations réduites), stepper (appui long, saisie, limites, lecture du repos), point choisi, période |
| 28/12/2026 | 2 | Cases non cochées : codé, mais **à tester sur iOS et Android** : flou des barres (et fond opaque avant Android 12), popups au-dessus du clavier, tirer pour fermer, bouton retour d'Android, appui long et clavier du stepper, vraies photos d'exercice dans `ExercisePhoto` |
| 28/12/2026 | 2 | Sur le web, les onglets visités se superposent : `react-native-screens` y est désactivé et les fonds sont transparents, comme avant la refonte. Le téléphone détache les écrans inactifs. À confirmer d'un coup d'œil |
| 28/12/2026 | 2 | L'ancien `Button` s'appelle `LegacyButton`, car `Button.tsx` masquait le nouveau dossier `Button/`. Seul l'import change dans 10 anciens écrans. À supprimer en phase 9 |
| 28/12/2026 | 2 | Anciens écrans Poids et Statistiques : la marge du bas suit la nouvelle barre avec `useBottomBarSpace()`. À utiliser dans chaque écran qui défile sous une barre |
| 28/12/2026 | 2 | `LogoutSheet` est à reprendre dans Réglages en phase 5. La déconnexion, avant comme après la refonte, ne vide pas `currentWorkout` : une séance commencée reste en mémoire. Non corrigé, à décider en phase 5 |
| 28/12/2026 | 2 | Ouvrir `ExerciseGoalSheet` avec `getDefaultGoalValues` ou `getValuesFromGoal`. La résistance du cardio y avance de 0,5 et accepte les décimales : proposition à valider avec les confirmations de la phase 4 |
| 28/12/2026 | 2 | `Stepper` a une prop `renderButton`, prévue pour la molette de la phase 4. `PERIOD_OPTIONS` reprend les clés de `PERIODS` du service des statistiques : à réunir en phase 7 |
| 28/12/2026 | 2 | Tokens ajoutés : `barFallback` et `bgPhotoClear`. Un écran avec `ExercisePhoto` doit commencer à `bgPhoto`, sinon la jointure se voit |
| 28/12/2026 | 3 | Les 11 écrans sont faits. Séance complète, ajout, remplacement, arrêt, app rechargée au milieu et échecs réseau essayés dans un navigateur. **À tester sur iOS et Android** : flou, zones sûres, barre d'état sur la photo, clavier, vibration, notifications |
| 28/12/2026 | 3 | Un échec réseau affiche un message. Avant, le chargement restait bloqué, et une fin de séance refusée par le serveur vidait la séance |
| 28/12/2026 | 3 | `ActionBar`, `SessionHeader` et `Metrics` s'adaptent sous 360 px de large |
| 28/12/2026 | 3 | Non corrigé, à voir en phase 4 : arrêter ou terminer une séance pendant un repos n'arrête ni le minuteur ni sa notification |
| 28/12/2026 | 5 | Accueil, poids, réglages et son faits. **À tester sur iOS et Android** : geste et bouton retour sur l'écran du son, son audible, sélecteur de date, clavier dans les popups |
| 28/12/2026 | 5 | `Stepper` : `hint` en grande taille et `isLabelHidden`. `SessionCard` : même hauteur côte à côte |
| 28/12/2026 | 5 | Objectif de poids : le départ proposé est le poids actuel et non l'ancien départ, car le serveur l'enregistre comme pesée du jour. À confirmer avec Thomas |
| 28/12/2026 | 5 | Déconnexion : `currentWorkout` toujours gardé. Même compte : la séance revient. Autre compte : pas de carte, mais une question en commençant une séance. À décider |
| 28/12/2026 | 5 | Bug noté : `validateEmail` (Réglages) bloque plusieurs secondes sur un long texte sans « @ » et refuse des adresses valides (« + », domaines de plus de 3 lettres). La vérification de `pages/auth/auth.service.ts` peut la remplacer |
| 28/12/2026 | 6 | Les 12 écrans sont faits. Séance personnalisée, cardio, prédéfinie, ajout à une séance existante et pendant une séance essayés, avec nom déjà pris et réseau coupé. **À tester sur iOS et Android** : zones sûres, flou, popups avec le clavier, bouton et geste retour |
| 28/12/2026 | 6 | Écarts avec la maquette, à confirmer : une séance prédéfinie passe par le récapitulatif, et toucher un exercice déjà choisi le retire |
| 28/12/2026 | 6 | `ChoiceCard` a une prop `actionLabel`, et l'erreur de `ExerciseGoalSheet` une marge. Bug noté : sans réseau, la liste des séances prédéfinies charge sans fin |
| 28/12/2026 | 7 | Les 7 écrans sont faits. Chiffres identiques à l'ancien code sur 400 historiques tirés au hasard. Compte vide, une séance, cardio et exercice supprimé essayés. **À tester sur iOS et Android** : flou, zones sûres, glisser sur la courbe, « Abdominaux » coupé dans `MuscleTile` sur le web |
| 28/12/2026 | 7 | `PERIODS` supprimé : `PERIOD_OPTIONS` est la seule source. Non corrigé : sur 3 et 6 mois, le total peut dépasser la somme des barres, et « par semaine » compte 4 semaines par mois en ignorant les mois sans séance |
| 28/12/2026 | 8 | Les 10 écrans sont faits. **À tester sur iOS et Android** : clavier, flou, bouton retour, vrai téléchargement des images |
| 28/12/2026 | 8 | Sans réseau, ou après 20 s sans réponse, un message remplace le chargement sans fin. Le compte n'est enregistré qu'une fois les séances et l'historique reçus. Un changement de mot de passe refusé n'affiche plus « modifié » |
| 28/12/2026 | 8 | Non corrigé : après une déconnexion, l'écran de connexion garde sans doute l'email et le mot de passe saisis |
| 28/12/2026 | 3, 5 à 8 | Phases réunies. `tsc` et exports passent, tests de chaque phase relancés sur l'ensemble, plus un parcours de la connexion à l'historique. Serveur simulé, rien n'a tourné sur un téléphone. Les cases non cochées sont codées, en attente d'un test sur iOS et Android |
| 28/12/2026 | 3, 5 à 8 | Ajout de `utils/serverError.ts` : les refus du serveur, écrits en anglais, s'affichent en français. À compléter si le serveur ajoute un message |
| 28/12/2026 | 9 | À réunir ou supprimer : `CreationLayout` et `StatsLayout`, les deux `formatExerciseCount`, `HystoryWorkout`, `ExerciseBtn`, `ExerciseCard`, `BtnMuscleGroup`, `BtnWorkoutSession`. À vérifier : `react-native-progress`, couleurs en dur de `Loader` |
| 28/12/2026 | 4 | Les 4 écrans sont faits. `tsc` et exports passent. Essayés dans un navigateur : pause, reprise, ±15 s, dernière série, molette, cardio, app rechargée pendant le repos, ancien minuteur sauvegardé, et chaque double enregistrement sauf l'ouverture par la notification. **À tester sur iOS et Android** : notification (pause, ±15 s, toucher), son, app en arrière-plan, appui long, clavier, bouton retour d'Android |
| 28/12/2026 | 4 | −15 et +15 changent aussi la durée réglée, donc le repos enregistré s'ils sont touchés avant la validation. Chaque série repart du repos de l'objectif |
| 28/12/2026 | 4 | Choisir un pas sur la molette ne change plus la charge, comme sur la maquette. Avant, le pas choisi était aussi ajouté |
| 28/12/2026 | 4 | Écarts avec la maquette : boutons − et + estompés une fois la série enregistrée, et « par 0,5 » avec la molette au lieu de « niveau » sous la résistance |
| 28/12/2026 | 4 | Cardio : la durée tapée après le départ du chrono change ce qui est enregistré, pas le décompte. ±60 s change les deux |
| 28/12/2026 | 4 | Arrêter, remplacer ou terminer une séance arrête le minuteur et sa notification : problème noté en phase 3 corrigé |
| 28/12/2026 | 4 | Non corrigé : si le repos finit pendant qu'on est sur un autre écran de l'app, rien ne sonne. Pendant le repos, l'écran de l'exercice affiche déjà « Valider la série 3 », qui rouvre le repos de la série 2 |
| 28/12/2026 | 9 | Dépendances devenues inutiles : `react-native-countdown-circle-timer` et `react-native-timer-picker` |
| 28/12/2026 | 4 | Superposition des onglets sur le web, notée en phase 2 : corrigée dans `App.tsx`. Rien ne change sur téléphone |
| 28/12/2026 | 3, 6 | Maquette mise à jour par Thomas, après la version 3 de `design/` : bouton lecture en séance, crayon et corbeille au choix des exercices et au récapitulatif. Variantes ajoutées dans `ExerciseRow`. `tsc` et exports passent. Essayés dans un navigateur à 390 et 320 px : ajout, modification, annulation, suppression, cardio, groupe vide, état vide, plus les parcours du minuteur. **À tester sur iOS et Android** |
| 28/12/2026 | 6 | Écart noté plus haut réglé : toucher un exercice déjà choisi le modifie au lieu de le retirer. En ajoutant à une séance existante, un exercice déjà présent reste grisé, donc la consigne y reste « Touche un exercice pour l'ajouter. » |
| 28/12/2026 | 3 | `ExerciseRow` : l'objectif passe sur deux lignes au lieu d'être coupé sur un petit écran |
| 28/12/2026 | 3 | Séance avant de commencer mise à jour d'après la maquette : crayon, message de séance vide, « Commencer » masqué. `tsc` et exports passent. Essayés dans un navigateur à 390 et 320 px, serveur simulé : modification, annulation, suppression acceptée puis refusée, durée mise à jour, séance vidée puis complétée. **À tester sur iOS et Android** |
| 28/12/2026 | 3 | Corrigé : si les séries d'un exercice diffèrent, la fiche de modification part de la première, comme la liste, et non de la dernière |
| 28/12/2026 | 3, 6 | Nouvel écran `AddExerciseScreen`, qui partage `components/ExercisePicker` avec `ReplaceExerciseScreen`. La fiche est préremplie avec la dernière performance. Les écrans de création ne servent plus qu'à créer une séance. `tsc` et exports passent. Essayés dans un navigateur à 390 et 320 px, serveur simulé : recherche, filtre, ajout avant et pendant la séance, avec et sans « Garder dans le programme », échec réseau avant la séance, remplacement. **À tester sur iOS et Android** |
| 28/12/2026 | 3, 4 | Hors maquette, demandé par Thomas : double progression, dans `services/progression`. Pour une charge, 8, 10 puis 12 répétitions (et 15 si le pas dépasse 10 % de la charge), puis charge augmentée du pas et retour à 8. Popup au retour sur la séance quand un exercice est terminé et réussi, avec l'objectif suivant modifiable. Raté de peu : rien. Loin (moins de 90 % ou charge plus légère) 3 séances de suite : proposition de descendre d'un palier. Cardio et poids du corps : la performance devient l'objectif |
| 28/12/2026 | 3, 4 | Pas de charge : `weightStep` de l'exercice (back-office), remplacé par celui réglé dans `ExerciseGoalSheet`, sinon 2,5 kg. `missedCount` est calculé en fin de séance et remis à zéro quand l'objectif change. Un exercice pas fini ne compte pas. **Mettre le backend en ligne avant l'app** (branche `claude/serene-fermi-8q8ej1`), puis lancer `npm run set:weight-steps` |
| 28/12/2026 | 3, 4 | `tsc` et exports passent. Essayés dans un navigateur à 390 et 320 px, serveur simulé : réussite, palier sauté, baisse, refus, cardio, pas personnel, fin de séance. **À tester sur iOS et Android** : ouverture de la popup après la transition, clavier |
| 28/12/2026 | 3, 4 | Les séances prédéfinies peuvent avoir des séries différentes : affichées « 3 × 8 à 12 · 20 à 30 kg », avec les valeurs de la bonne série au minuteur. Limite : si le téléphone ferme l'app pendant le repos de la dernière série, la popup peut ne pas s'afficher, mais l'échec est compté |
| 28/12/2026 | 4 | Minuteur : les boutons − et + partent du pas de l'exercice (celui de l'objectif, sinon du back-office, sinon 2,5 kg). Un pas choisi sur la molette vaut pour cet exercice, jusqu'à la fin de la séance ou jusqu'au réglage du pas dans l'objectif. L'ancien pas commun à tous les exercices n'est plus lu. Le pas de l'exercice est ajouté à la molette s'il n'y est pas (2 kg, 10 kg). Cardio inchangé. `tsc` et export Android passent, logique testée par script. **À tester sur iOS et Android** : molette avec 6 ou 7 pas |
