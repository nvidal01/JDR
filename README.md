# Denerim — Affrontement sur les docks (prototype 5.0)

Prototype narratif jouable dans un navigateur. Il fonctionne localement, sans serveur distant ni compte joueur. La progression est conservée dans le stockage local du navigateur (`localStorage`). Il n'y a volontairement aucun bouton « recommencer » dans l'interface joueur.

## Modifier le texte et les scènes manuellement

Les principaux fichiers sont :

- `index.html` : titre, introduction, ordre des panneaux et emplacement des illustrations.
- `style.css` : couleurs, typographies, tailles, marges, dimensions des images et mise en page.
- `js/combat.js` : règles, textes narratifs, jets de dés, actions et enchaînement du combat.
- `assets/scenes/` : images de combat et vues de Denerim.
- `assets/lore/` : emblème, carte et illustration de légende.
