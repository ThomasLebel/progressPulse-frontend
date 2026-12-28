# Timer

Compte à rebours du repos, avec −15 et +15 de chaque côté.

L'anneau est plein au départ et se vide dans le sens horaire. Le bouton dessous passe de Démarrer à Pause, puis Reprendre. Il est en `pp-btn--soft` : l'action principale de l'écran reste « Valider la saisie ».

**Passer le repos** : « Série suivante » est toujours à droite du bouton Démarrer ou Pause (`pp-timer-actions`), avant le départ comme pendant le décompte. Il enregistre la saisie affichée, arrête le chrono et ouvre la série suivante, sans confirmation. À la dernière série, il devient « Terminer l'exercice ».

Une fois la saisie validée, la barre du bas ne garde que Retour : ne répète pas « Série suivante » en bas.

Fournis le temps restant et la durée totale. Longueur du trait = 597 × restant ÷ total. Chiffres à chasse fixe pour que le temps ne bouge pas.
