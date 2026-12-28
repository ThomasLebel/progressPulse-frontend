# Stepper

Réglage d'une valeur avec − et +, en deux tailles.

- **Grand** (`pp-stepper--lg`) : au minuteur. Libellé au-dessus, valeur dans un champ modifiable au clavier, un réglage sous l'autre.
- **Ligne** (`pp-stepper-rows`) : dans une popup. Libellé à gauche, réglage à droite.

**La valeur est toujours un champ modifiable**, dans les deux tailles. On touche le nombre, il se sélectionne, on tape le nouveau.

- Clavier : `inputmode="numeric"` pour les séries, les répétitions et le repos, `inputmode="decimal"` pour la charge et le poids.
- Repos : « 130 » ou « 1:30 » donne 1:30, « 90 » donne 1:30, « 2 » donne 2:00.
- La valeur est validée en quittant le champ. Vide ou illisible, elle revient à la précédente. Trop grande ou trop petite, elle est ramenée à la limite.

Un appui court change d'un pas. Un appui long fait défiler la valeur, sauf pour la charge au minuteur, où il ouvre StepDial.

Pas : 1 pour les séries et les répétitions, 2,5 kg pour la charge, 15 secondes pour le repos. Écris les décimales avec une virgule.
