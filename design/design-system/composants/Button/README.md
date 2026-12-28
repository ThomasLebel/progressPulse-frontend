# Button

Bouton en pilule, décliné en cinq rôles.

| Classe | Quand |
|---|---|
| `pp-btn--primary` | L'action principale : fond en verre, texte blanc, et une pastille verte à droite qui porte l'icône. **Une seule par écran ou par popup.** |
| `pp-btn--secondary` | Annuler, dans une popup. |
| `pp-btn--soft` | Une action qui n'est pas la principale, comme Démarrer le minuteur : verre, texte blanc, icône verte, sans pastille. |
| `pp-btn--plain` | Retour et Ajouter, dans la barre du bas. |
| `pp-btn--link` | Tout voir, Instructions : un texte vert sans fond. |

Hauteur : 44 px dans une carte, `pp-btn--bar` (46 px) dans la barre du bas, `pp-btn--sheet` (48 px) dans une popup.

La pastille est un `<i class="pp-btn__chip">` placé après le texte, un rond de 28 px quelle que soit la hauteur du bouton. **Le bouton lui-même n'est jamais vert.** Trois icônes seulement : la coche pour valider ou enregistrer, le plus pour ajouter, le chevron pour avancer.

Fournis un verbe court et l'icône de la pastille. Dis ce que le bouton fait : « Valider la série 2 », pas « OK ».

**Action destructive** (`pp-btn--danger`, avec `pp-btn--primary`) : la pastille passe en `danger`. Seulement dans une popup de confirmation, jamais directement sur un écran.
