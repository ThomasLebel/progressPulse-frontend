# ExerciseRow

Un exercice dans la liste de la séance. Son état dépend du nombre de séries enregistrées.

| Séries enregistrées | À droite | Carte |
|---|---|---|
| 0 | ⋮, qui ouvre « Remplacer l'exercice » | normale |
| au moins 1, sous l'objectif | « 1/3 » en `accent` | contour `accent-border` |
| objectif atteint ou dépassé | coche en `accent` | opacité 72 % |

Compte les **séries**, pas les répétitions : 9 reps au lieu de 10 finissent quand même l'exercice.

Toucher la carte ouvre l'exercice, même terminé. Pas d'icône play. Plusieurs exercices peuvent être en cours à la fois.

Le détail s'écrit « séries × reps · charge · repos ». Sans charge, on la saute : « 3 × 10 · 1 min 30 ».

**Dans une liste de choix** : `pp-exercise--chosen` avec une coche quand l'exercice est ajouté, un + sinon, et `pp-exercise--off` quand il est déjà dans la séance. **Avant de commencer une séance** : toucher la ligne la modifie, et une corbeille est à droite.
