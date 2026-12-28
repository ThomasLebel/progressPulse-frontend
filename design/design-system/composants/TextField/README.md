# TextField

Champ de texte avec son libellé au-dessus.

Le libellé reste toujours visible : le texte d'exemple ne le remplace pas. 16 px dans le champ, pour qu'iOS ne zoome pas.

Pour un nombre à ajuster, préfère Stepper.

Sur plusieurs lignes, utilise `textarea` dans le même bloc `pp-field`.

**Erreur sur un champ** : `is-error` sur `pp-field`, contour `danger`, et le message juste dessous (`pp-field__error`) avec son icône. **Erreur générale** (identifiants refusés, pas de réseau) : `pp-alert` juste au-dessus du bouton principal. Dis ce qui ne va pas et quoi faire, sans code technique. Relie le message au champ avec `aria-describedby`.
