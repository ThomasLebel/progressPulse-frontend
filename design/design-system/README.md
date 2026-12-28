Progress Pulse est une app mobile de musculation, utilisée debout, entre deux séries, souvent d'une seule main. Chaque règle en découle : **lisible d'un coup d'œil, faisable au pouce**.

## Les quatre règles

1. **Tout au pouce.** Navigation, retour et validation sont en bas : TabBar sur les écrans principaux, ActionBar pendant une séance. Aucune flèche de retour ni croix en haut de l'écran. Seule exception : les actions rares d'une séance (Renommer, Supprimer, Arrêter) sont en haut à droite, toujours visibles même si la liste est longue.
2. **Une seule pastille verte par écran.** Le bouton principal est en verre (`surface-strong`), et seule la pastille de son icône est en `accent`. Aucun bouton n'a de fond vert. Les autres actions sont en verre sans pastille, ou en texte.
3. **Le vert a un sens.** `accent` marque la pastille de l'action principale, l'onglet actif, ce qui est en cours ou terminé, et la meilleure valeur. Un titre ou un chiffre ordinaire reste en `text`. Seule exception : la phrase d'accueil sous « Hello Alex ».
4. **Pas de nouvelle couleur de fond.** Cartes et barres sont du blanc translucide sur le dégradé. Une couleur pleine jure tout de suite.

## Écrire

- Tutoie, avec des verbes simples : « Nomme ta séance », « Glisse pour choisir le pas ».
- Un bouton dit ce qu'il fait : « Valider la série 2 », « Ajouter à la séance ». Garde « Compris » pour une popup qu'on ne fait que lire.
- Majuscule au premier mot seulement. Ni capitales, ni emoji.
- Un exercice se résume ainsi : « 3 × 10 · 26 kg · 1 min 30 ». Signe ×, point médian, virgule décimale, espace avant l'unité.
- Le temps qui défile s'écrit « 1:30 ». Une durée de séance s'écrit « 41 min ».

## Couleurs

Un seul thème, sombre. Le fond d'écran est un dégradé vertical : `bg-top` en haut, `bg-mid` à 55 %, `bg-bottom` en bas (classe `pp-screen`).

Du plus discret au plus présent : `surface` pour les cartes, `surface-control` pour les boutons ronds, `surface-strong` pour la barre du bas. Les popups sont opaques, en `sheet`.

`text` et `text-muted` se lisent sur tous ces fonds. Sur `accent`, écris toujours en `on-accent`, jamais en blanc.

La couleur ne porte jamais l'information seule : un exercice terminé a une coche, un exercice en cours affiche « 1/3 ».
`danger` est réservé aux erreurs et à la confirmation d'une action destructive. Il est toujours accompagné d'une icône et d'un texte.

## Typographie

Hanken Grotesk partout, de 400 à 700. La hiérarchie vient surtout de la taille, qui reste contenue : 28 px au maximum pour un titre. Seul le minuteur est plus grand (`timer`, 52 px).

Chiffres qui changent en direct : `font-variant-numeric: tabular-nums`. Rien sous 13 px, sauf les libellés d'onglets (`tab`, 11 px).

## Mise en page

- Référence : 390 × 844 px, marges de `space-22`.
- La barre du bas flotte à `space-26` du bord. Laisse au moins 100 px libres sous le contenu qui défile.
- `radius-card` pour toute carte, `radius-pill` pour tout bouton, `radius-sheet` en haut d'une popup.
- Pas d'ombre : la profondeur vient du contour et de la translucidité.
- Cible tactile : `size-touch` (44 px) au minimum, même si le dessin est plus petit.

## Gestes et états

- **Appui long** sur − ou + : la valeur défile, ou la molette du pas s'ouvre pour la charge. Un appui long a toujours un équivalent en simple toucher.
- **En cours** : contour `accent-border`. **Terminé** : opacité 72 % et coche.
- **Focus clavier** : contour de 2 px en `accent`, décalé de 2 px.
- **Animations** : une popup monte, son voile apparaît, l'anneau se vide, et des confettis tombent une fois à la fin d'une séance puis s'effacent. Rien d'autre. Si le système demande de réduire les animations, affiche directement l'état final.

## Icônes

Formes pleines, une seule couleur, dans `assets/Icones`. Elles viennent de la maquette A4. Plus, moins et remplacer sont au trait de 2 px, bouts ronds.

Une icône seule a toujours un `aria-label`. Dans la barre d'onglets, elle est toujours accompagnée de son libellé.

## Photos

Les démonstrations sont sur fond blanc : garde-le (`photo`). En vignette, 48 px et `radius-thumb`. En grand, avec le fondu d'ExercisePhoto. Ne détoure pas et n'inverse pas les couleurs.

## Utiliser les composants

Les composants sont du HTML et du CSS, sans dépendance à un framework. Sur le web comme sur un canevas Design, charge `tokens.css`, puis `components/bundle.css`, et place le tout dans un élément `pp-screen`. Les styles de texte sont aussi des classes : `page-title`, `caption`, `label`… Le balisage de chaque composant est dans son `preview.html` : reprends-le tel quel dans ton composant.

En React Native, reprends les valeurs de `tokens.json` et les règles de chaque composant : le HTML et le CSS servent alors de référence visuelle.
