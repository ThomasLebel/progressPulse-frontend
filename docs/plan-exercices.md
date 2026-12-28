# Plan : exercices en ligne, groupes et remplacement en séance

Décidé avec Thomas le 27/12/2026. Mettre à jour les cases au fur et à mesure.

**Périmètre actuel : phase 4**, demandée par Thomas le 27/12/2026. Les phases 0 à 3 sont faites et en production.

## Objectif

1. Ajouter un exercice depuis un back-office web, sans toucher au code ni republier l'app.
2. Héberger les GIF en ligne, mais garder une app qui marche **sans réseau** en salle.
3. Ajouter à chaque exercice un groupe (`movement`) qui relie les exercices similaires.
4. Plus tard : remplacer un exercice pendant la séance (machine prise).

## Existant

Deux dépôts git voisins : `frontend-progressPulse` et `../backend-progressPulse` (Express, Mongoose, Vercel).

- 100 exercices en base et 100 GIF dans `assets/` (83 Mo, environ 0,8 Mo chacun, 1,6 Mo maximum).
- `exercise.image` contient une clé, résolue par `utils/images/images.ts` : `images[muscleGroupe.toLowerCase()][image]`.
- Cette table est utilisée dans `components/ExerciseCard.tsx`, `ExercicesChoiceScreen`, `WorkoutChoiceScreen` et `ExerciceScreen`. `ExerciseBtn` et `WorkoutSummaryScreen` reçoivent l'image déjà résolue.
- `workoutCreation.exercises[].imagePath` stocke le `number` d'un `require()` dans Redux.
- API : `GET /exercises` (tout) et `GET /exercises/:muscleGroup`. Aucune route d'écriture.
- Aucun rôle admin. Le token utilisateur est une chaîne aléatoire stockée dans `User`.
- Les noms d'exercices ne sont pas uniques (deux « Fentes », deux « Squat », deux « Élévations latérales poulie ») : toujours identifier par `_id`.

## Décisions

| Sujet | Choix |
|---|---|
| Hébergeur | Cloudinary, offre gratuite |
| Champs ajoutés à l'exercice | `imageUrl?: string`, `movement?: string` |
| Ancien champ `image` | Conservé, pour les versions de l'app déjà installées |
| Back-office | Page `/admin` servie par le backend |
| Accès admin | Connexion existante + `isAdmin` sur `User`, vérifié côté serveur à chaque route |
| Envoi des GIF | Direct du navigateur vers Cloudinary, avec signature du backend (évite la limite de taille des requêtes Vercel) |
| Stockage sur le téléphone | `expo-file-system`, dossier permanent `document`, pas le cache |

## Contrat entre le backend et l'app

Fixé le 27/12/2026. Ne pas s'en écarter sans mettre cette section à jour.

### Exercice

```ts
interface Exercise {
  _id: string;
  name: string;
  muscleGroupe: string;  // valeur exacte de la liste ci-dessous
  description?: string;
  image?: string;        // ancienne clé, jamais modifiée ni remplie par le back-office
  imageUrl?: string;     // URL https Cloudinary complète, avec sa version (/v123/)
  movement?: string;     // identifiant de groupe, ex. "developpe-couche"
  weightStep?: number;   // ajouté le 28/12/2026 : pas de charge en kg, absent = 2,5 kg
}
```

- `muscleGroupe` : `Abdominaux`, `Biceps`, `Cardio`, `Dos`, `Épaules`, `Fessiers`, `Ischio`, `Pectoraux`, `Quadriceps`, `Triceps`. Rien d'autre : l'app a cette liste en dur.
- `movement` : minuscules sans accent, mots séparés par un tiret, `^[a-z0-9]+(-[a-z0-9]+)*$`. Le serveur normalise la saisie (« Développé couché » devient `developpe-couche`).
- `imageUrl` : le serveur accepte uniquement `https://res.cloudinary.com/<CLOUDINARY_CLOUD_NAME>/image/upload/v<version>/…` finissant par `.gif` ou `.webp`. La version est obligatoire.
- Champ absent = champ non renseigné. Les deux nouveaux champs sont absents avant la migration : l'app doit marcher sans.
- Un GIF remplacé change **toujours** d'URL. L'app compare les URL, rien d'autre.

### Routes publiques

`GET /exercises` et `GET /exercises/:muscleGroup` : format inchangé, `{ result: true, data: Exercise[] }`, avec les nouveaux champs en plus. L'app n'utilise plus que `GET /exercises`.

### Routes admin

En-tête `Authorization: Bearer <token>` sur toutes. Le token vient de `POST /users/signin`, inchangée. Erreurs : `{ result: false, error: string }`.

| Route | Corps | Succès |
|---|---|---|
| `GET /admin/api/me` | | 200 `{ result: true, username }` |
| `POST /admin/api/exercises` | `name`, `muscleGroupe` obligatoires ; `description`, `imageUrl`, `movement` | 201 `{ result: true, exercise }` |
| `PUT /admin/api/exercises/:id` | les mêmes champs, tous facultatifs ; chaîne vide = effacer `description`, `imageUrl` ou `movement` | 200 `{ result: true, exercise }` |
| `POST /admin/api/upload-signature` | | 200 `{ result: true, uploadUrl, fields }` |

- 401 : token absent ou inconnu. 403 : utilisateur sans `isAdmin`. 400 : champ invalide. 404 : exercice inconnu. 503 : variables Cloudinary absentes.
- Tout champ hors liste (`_id`, `image`, etc.) est ignoré. Aucune suppression.
- `fields` contient tout ce que le navigateur ajoute au formulaire avec `file` : `api_key`, `timestamp`, `signature`, `public_id`, `allowed_formats`, `overwrite`. Le navigateur renvoie ces champs tels quels. `public_id` est aléatoire (`exercises/<uuid>`), choisi par le serveur. Le navigateur envoie ensuite `secure_url` comme `imageUrl`.
- Signature calculée avec le module `crypto` de Node, sans nouvelle dépendance.
- Page : `GET /admin`, fichiers statiques dans `public/admin/`.

### Migration

- Classement relu : `docs/groupes-exercices.json`, tableau de `{ _id, name, muscleGroupe, gif, movement }`, `gif` étant le chemin depuis la racine du frontend.
- Le script utilise un `public_id` fixe, `exercises/<_id>`, pour être relancé sans doublon.

### App

- Slice `exerciseCatalog`, sous `.value` : `exercises: Exercise[]`, `files: Record<_id, { imageUrl, fileName }>`, `isSetupDone: boolean`.
- Affichage des images uniquement par `components/ExerciseImage`, avec `exerciseID`.
- `utils/images` et les GIF de `assets/` restent en place, sans être importés, jusqu'à la validation de Thomas. Le script de migration lit ces GIF.

## Phase 0 : préparer le backend

- [x] Le backend a des changements **non commités** sur `conversion-ts`. Demander à Thomas quoi en faire avant toute modification.
- [x] **Risque de panne en production** : ces changements déplacent la connexion MongoDB de `src/app.ts` vers `src/bin/www.ts`. Or `vercel.json` démarre `dist/app.js`, qui ne se connecterait donc plus à la base. À corriger avant tout déploiement. Corrigé le 27/12/2026 (commit local `db7a4f9`) : `vercel.json` vise `src/vercel.ts`, qui connecte la base. Reste à confirmer sur un déploiement Preview.
- [x] Vérifier ce qui tourne en production : `origin/main` est antérieur à la migration TypeScript, et `dist/` est ignoré par git.
  Constat du 27/12/2026 : Vercel déploie automatiquement `main`, commit `25bfc4d` (JavaScript). **Pousser sur `main` met donc en production.** `vercel.json` de `conversion-ts` vise `dist/app.js`, absent de git : ce déploiement échouerait.
- [x] Lancer `npm test` et `npm run build` pour connaître l'état de départ.
  Constat : build à 0 erreur. `npm test` échoue sur les 4 fichiers, car `package.json` cite `tsconfig.test.json` qui n'existe pas. Avec ce fichier (essai hors du dépôt), 13 tests passent et 3 sont à écrire. Les tests **commités** visaient la vraie base ; les non commités utilisent une base en mémoire.

## Phase 1 : backend et back-office

- [x] Ajouter `imageUrl` et `movement` au modèle et au type `Exercise`.
- [x] Ajouter `isAdmin` (défaut `false`) au modèle `User`. Aucune route ne doit permettre de le modifier : Thomas l'active à la main en base.
- [x] Middleware admin : token dans l'en-tête `Authorization`, jamais dans l'URL.
- [x] Routes admin : créer et modifier un exercice, obtenir une signature d'envoi Cloudinary.
- [ ] Suppression d'exercice : hors périmètre, car les séances et l'historique y font référence.
- [x] Page `/admin` : connexion, liste avec recherche, formulaire (nom, muscle, description, GIF, groupe avec suggestions des groupes existants).
- [x] Tests Jest : accès refusé sans token et sans `isAdmin`, création, modification.
- [x] Variables d'environnement : `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`. Thomas les saisit lui-même dans `.env` et Vercel.

## Phase 2 : migration des données

- [x] Vérifier la taille maximale par fichier de l'offre gratuite Cloudinary.
  10 Mo par image, 25 MP par image, 50 MP cumulés par animation. Nos GIF : 1,65 Mo et 11,8 MP au maximum.
- [x] Comparer GIF et WebP animé sur 3 exercices (poids, qualité, affichage iOS et Android), puis faire choisir Thomas.
  Comparé le 27/12/2026 : WebP qualité 75, 69 à 80 % plus léger. **Choix de Thomas : WebP qualité 75.** Les 100 fichiers sont dans `../backend-progressPulse/backups/webp` (hors git), 87,3 Mo réduits à 20,2 Mo. Affichage sur téléphone à vérifier.
- [x] Classer les 100 exercices dans un fichier `_id` → `movement`, **relu par Thomas** avant usage. Un groupe peut couvrir plusieurs muscles (ex. fentes : fessiers, ischio, quadriceps).
  Proposition prête le 27/12/2026 : `docs/groupes-exercices.md` (à relire) et `.json` (lu par le script). **Validée par Thomas.**
- [x] Script : envoyer les 100 GIF, puis remplir `imageUrl` et `movement`. Il doit avoir un mode simulation et pouvoir être relancé sans doublon.
  Écrit et testé sur base en mémoire (`npm run migrate:exercises`, simulation par défaut). Restauration : `npm run restore:exercises`. **Migration faite en production le 27/12/2026** : 100 images WebP et 29 groupes, vérifiés en ligne.
- [x] Thomas sauvegarde la collection, lance le script et déploie. **Claude ne lance rien sur la base de production.**

## Phase 3 : app hors ligne

Comportement attendu :

- **Première connexion** : écran bloquant « Préparation de tes exercices » avec progression (42/100). L'app s'ouvre quand tout est téléchargé.
- **Ouvertures suivantes** : ouverture immédiate, vérification en arrière-plan, téléchargement des seuls exercices nouveaux ou modifiés.
- **Sans réseau** : vérification ignorée, l'app utilise ce qu'elle a.
- **Coupure pendant le premier chargement** : reprise là où il s'est arrêté, boutons « Réessayer » et « Continuer quand même ». Les GIF manquants arrivent ensuite en arrière-plan.

Tâches :

- [x] Slice Redux persisté pour le catalogue complet (nom, muscle, description, `movement`, `imageUrl`) et les fichiers téléchargés.
- [x] Service de synchronisation : comparer l'`imageUrl` distante à celle téléchargée. Un GIF remplacé doit donc changer d'URL (version Cloudinary dans l'URL).
- [x] Écran bloquant, affiché aussi aux utilisateurs **déjà connectés** qui mettent l'app à jour (`useSigninScreen` les envoie directement vers `TabNavigator`).
- [x] Un seul point d'accès aux images, par `_id` : fichier local, sinon `imageUrl`, sinon image de repli. Les séances déjà stockées n'ont pas `imageUrl`, il faut passer par le catalogue.
- [x] `ExercicesChoiceScreen` lit le catalogue local au lieu de l'API.
- [x] Remplacer tous les usages de `utils/images`, puis supprimer cette table et les GIF des exercices de `assets/`.
  Usages remplacés le 27/12/2026. Table et 100 GIF supprimés le même jour, après la migration vérifiée et avec l'accord de Thomas. Copies : Cloudinary, `backups/webp` du backend et historique Git.
- [x] Refactorer les écrans fortement modifiés selon « Screen hooks » du `CLAUDE.md`.
- [x] `npx tsc --noEmit` à 0 erreur, puis test réel en mode avion.
  0 erreur le 27/12/2026. Testé par Thomas sur son téléphone avec Expo Go, app ouverte puis fermée.

Pièges :

- Stocker le **nom** du fichier, pas son chemin absolu : sur iOS, le dossier de l'app peut changer après une mise à jour.
- Télécharger vers un fichier temporaire puis le renommer, sinon une coupure laisse un GIF incomplet.
- Limiter les téléchargements simultanés (environ 4).
- La déconnexion ne doit pas effacer le catalogue ni les GIF.
- `expo-file-system` est présent dans `node_modules` mais absent de `package.json` : l'ajouter avec `npx expo install` et lire la doc de la version installée (SDK 58).

**Ordre de mise en production : backend, puis migration, puis app.**

## Phase 4 : remplacer un exercice en séance

Codée, testée et mise en production le 27/12/2026 (backend, puis app).

- [x] Menu ⋮ sur la carte pendant la séance, avec « Remplacer l'exercice ». Absent quand l'exercice est terminé.
- [x] Page avec « Exercices similaires » (même `movement`) puis « Tous les exercices », recherche et filtre par muscle.
- [x] Charge, séries, reps et repos préremplis avec la dernière performance, modifiables. Tout est vide si l'exercice n'a jamais été fait.
- [x] Case « Remplacer définitivement dans le programme », décochée par défaut. Sinon le programme retrouve l'exercice d'origine en fin de séance.
- [x] Les séries déjà faites sur l'exercice d'origine restent dans l'historique.
- [x] « Ajouter » pendant la séance : case « Garder dans le programme », décochée par défaut. Hors séance, l'ajout reste définitif.
- [x] Le temporaire marche sans réseau. Si le définitif échoue, la saisie est gardée : réessayer, ou décocher la case.
- [x] Validée par Thomas.
- [x] Mettre en production.

Fonctionnement :

- `currentWorkout.exercises` contient les exercices de la séance dès le premier changement. Absent (séance non modifiée ou commencée avant la mise à jour) : ce sont ceux du programme. Toujours passer par `services/currentSession`.
- `programExerciseID` retient l'exercice du programme dont l'entrée occupe la place. Absent pour un ajout temporaire : la case « définitif » est alors masquée.
- Route : `PUT /usersWorkouts/replaceExercise`, corps `{ workoutID, exerciseID, exerciseToAdd: { exercise, rest, customSets } }`, réponse `{ result, updatedWorkout }`. Garde la position et peut être relancée sans doublon. 404 si la séance ou l'exercice est introuvable, 409 si le remplaçant est déjà dans le programme.

## À corriger séparément

Trouvé pendant la relecture du 27/12/2026 :

- Données à corriger dans le back-office : voir les anomalies de `docs/groupes-exercices.md`.
- Sans réseau, `WorkoutChoiceScreen`, la connexion et la suppression d'un exercice ou d'une séance restent bloqués sur le chargement.

`useWorkoutEndingScreen` ne gère pas l'erreur réseau : sans connexion, l'enregistrement de fin de séance reste bloqué sur le chargement.
