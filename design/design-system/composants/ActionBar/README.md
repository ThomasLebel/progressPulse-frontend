# ActionBar

Barre du bas des écrans de séance : Retour à gauche, action principale à droite.

Elle remplace TabBar sur Séance, Exercice et Minuteur, à `space-26` du bas et `space-22` des côtés. **Il n'y a pas de flèche de retour en haut de l'écran** : tout se fait au pouce.

**Deux actions** : Retour et l'action principale partagent la même barre (`pp-bar pp-actionbar`).

**Trois actions** : Retour se détache dans un rond à gauche (`pp-bar pp-back`), et la barre garde Ajouter et l'action principale. Le tout est dans un `pp-actions`. Le rond n'a pas de texte : donne-lui `aria-label="Retour"`.

Jamais plus de trois actions. L'action principale est toujours à droite, en `pp-btn--primary`, avec sa pastille verte.

**Retour seul** (`pp-bar pp-backbar`) : une petite pilule, à gauche. Pour les écrans où l'on touche directement un élément de la liste.

## En-tête de séance

En haut de l'écran de séance : nom et résumé à gauche, actions rares à droite, en `pp-btn--secondary`, toujours avec un texte. L'en-tête reste fixe quand la liste défile, comme la barre du bas.

- Avant de commencer : Renommer et Supprimer.
- Séance en cours : Arrêter, avec un carré en `danger`.
- Un nom long passe sur deux lignes, les boutons ne rétrécissent pas.
