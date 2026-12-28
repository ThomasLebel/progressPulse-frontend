# Changements

Ce dossier remplace entièrement les versions précédentes. Ne mélange pas avec d'anciens fichiers.

## Version 3 (actuelle)

| Écran | Changement |
|---|---|
| `SeanceEnCours`, `SeanceMenu`, `SeanceArret` | « Arrêter » passe d'une ligne sous la liste à un bouton en haut à droite. Le titre passe à gauche. |
| `Seance`, `SeanceRenommer` | « Renommer » et « Supprimer » passent du bas de la liste au haut de l'écran, à droite. Le titre passe à gauche. |
| `MainErreur` | Le message d'erreur est juste au-dessus de « Se connecter ». |

Design system : `README.md` (règle 1, exception pour les actions rares), `composants/ActionBar/README.md` (en-tête de séance), `composants/TextField/README.md` (place de l'erreur générale).

**À vérifier avant de coder**
- L'en-tête et la barre du bas restent fixes, seule la liste défile.
- « Supprimer la séance » n'a pas de popup dans la maquette. Si l'app ne demande pas déjà confirmation, propose une popup sur le modèle de `SeanceArret`.
- Le texte de `SeanceArret` suppose que la séance n'est pas enregistrée. Compare avec le comportement réel de l'app.

## Version 2

| Écran | Changement |
|---|---|
| `SeanceArret`, `CardioAjout`, `CardioSaisie`, `MainErreur`, `InscriptionErreur`, `RecapLogos` | Nouveaux écrans. |
| `Exercice`, `ExerciceSuivant` | Flèches pour parcourir les 10 dernières performances. |
| `StatsExercice`, `Poids` | Toucher la courbe affiche la valeur et la date du point. |
| `Fin` | Confettis. |
| `Muscles` | La tuile Cardio ouvre `CardioAjout`. |

Design system : tokens `danger`, `danger-soft`, `danger-border`, et fiches Button, TextField, LineChart et LogoPicker.
