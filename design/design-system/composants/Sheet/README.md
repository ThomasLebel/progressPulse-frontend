# Sheet

Popup qui monte du bas de l'écran. C'est le seul format de popup de l'app.

- Fond `sheet`, voile `scrim` derrière, poignée en haut.
- **Pas de croix en haut à droite.** On ferme avec Annuler, en touchant le voile ou en tirant vers le bas.
- Boutons en bas : Annuler à gauche, action principale à droite, deux fois plus large.
- Popup à lire seulement : un seul bouton, « Compris ».

Fournis un titre, un contenu court et le verbe de l'action. Si un champ ouvre le clavier, la popup remonte au-dessus de lui.

Donne-lui `role="dialog"`, `aria-modal="true"` et un titre relié, et rends le focus au bouton d'origine à la fermeture.
