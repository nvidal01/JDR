# Denerim — Affrontement sur les docks (prototype 5.0)

Prototype narratif jouable dans un navigateur. Il fonctionne localement, sans serveur distant ni compte joueur. La progression est conservée dans le stockage local du navigateur (`localStorage`). Il n'y a volontairement aucun bouton « recommencer » dans l'interface joueur.

## Lancer le jeu

1. Décompresser l'archive.
2. Ouvrir un terminal dans le dossier `chroniques_denerim_v5`.
3. Lancer `python -m http.server 8000`.
4. Ouvrir `http://localhost:8000`.

Il est préférable d'utiliser un petit serveur local plutôt que d'ouvrir directement le fichier HTML, afin que les chemins des images et les sauvegardes fonctionnent correctement.

## Règles implémentées

- Raclissa : 5 PV ; masse d'arme : D20 + 24.
- Abominations : 4 PV chacune ; armure 32 ; attaque : D20 + 25.
- Posture défensive : armure 42. Posture offensive : armure 36 et +4 aux attaques de Raclissa.
- Résolution d'une attaque : résultat inférieur à armure −10 = échec cuisant ; résultat inférieur ou égal à l'armure = attaque manquée ; résultat supérieur à l'armure = 1 PV ; résultat supérieur d'au moins 10 à l'armure ou D20 naturel 20 = 2 PV.
- Un D20 supérieur à 17 étourdit une cible qui survit et lui fait perdre sa prochaine action.
- Un échec d'attaque d'une abomination lui fait perdre sa prochaine action.
- « Réflexe de guerrière » permet de relancer un dé une seule fois dans le combat.
- La rage orque ajoute simultanément +6 à l'armure et +4 aux attaques pendant trois tours de Raclissa.
- Le point faible du plexus se révèle sur un 20 naturel ou par un jet automatique de Sagesse (D20 strictement inférieur à 2) au début du tour de Raclissa.
- Les attaques ennemies sont jouées séparément : le joueur doit poursuivre après chaque assaut.
- Le soutien de Silal et les jets de Sagesse sont aléatoires ; le joueur ne les déclenche pas.
- Le joueur peut attirer la troisième abomination vers Raclissa. Il peut également tenter une projection vers Silal, avec un risque de chute pour l'archère.
- Le ponton se rompt après cinq actions d'attaque de Raclissa. La solidité n'est pas affichée. Tous les combattants tombent alors dans l'eau jusqu'à la taille et subissent −10 à leurs résultats d'attaque. Raclissa peut aussi être projetée seule dans l'eau par un coup critique.
- Dans l'eau, Raclissa peut tenter une épreuve de Force pour renverser une abomination et lui faire perdre une action.
- L'armée intervient au round 8.
- Raclissa ne meurt pas : à 0 PV, elle perd connaissance et Silal prend le relais ; le chapitre se termine.

## Modifier le texte et les scènes manuellement

Les principaux fichiers sont :

- `index.html` : titre, introduction, ordre des panneaux et emplacement des illustrations.
- `style.css` : couleurs, typographies, tailles, marges, dimensions des images et mise en page.
- `js/combat.js` : règles, textes narratifs, jets de dés, actions et enchaînement du combat.
- `assets/scenes/` : images de combat et vues de Denerim.
- `assets/lore/` : emblème, carte et illustration de légende.

### Modifier les descriptions littéraires

Dans `js/combat.js`, repérer le tableau `const BEATS = [...]`. Chaque élément entre apostrophes est une description successive. Tu peux remplacer les phrases, en ajouter ou en retirer. Garde une virgule entre deux descriptions. Elles sont affichées au fil du combat, avant le résumé des dés et des PV ; elles ne doivent donc pas annoncer si une attaque touche ou est parée.

### Modifier l'introduction

Dans `index.html`, repérer `<div id="intro"`. Les paragraphes qui suivent les titres « Le port sous la menace » constituent le texte d'ouverture. Tu peux les réécrire directement.

### Changer une illustration

Remplace le fichier image en conservant son nom, ou modifie son chemin dans `index.html` / `js/combat.js` :

- `assets/lore/embleme.webp` : emblème dans l'en-tête.
- `assets/scenes/port_denerim.webp` : grande image d'introduction.
- `assets/scenes/raclissa_combat.webp` : scène côté Raclissa.
- `assets/scenes/attaque_abominations.webp` : affichée pendant les attaques des abominations (c'est la deuxième illustration de combat fournie précédemment).
- `assets/scenes/silal_archer.png` : illustration de Silal dans le panneau latéral.
- `assets/lore/cavalier.webp` : illustration de légende dans l'introduction.
- `assets/lore/carte.webp` : carte dans le panneau latéral.

Les formats PNG, JPG et WEBP sont adaptés. Si tu changes le nom d'un fichier, change aussi le chemin correspondant dans le HTML ou le JavaScript.

### Modifier les règles

Au début de `js/combat.js`, repérer `const RULES` et `function fresh`. Les valeurs de PV, armure et dégâts sont initialisées dans `RULES` et dans les objets `hero` / `enemies`. La posture est gérée dans `function posture`, les attaques de Raclissa dans `function heroAttack`, les attaques ennemies dans `function enemyAttack`, et la rage dans `function rage`.

Après une modification du code, actualise la page. Pour repartir d'une sauvegarde de test, efface les données du site depuis les outils de développement du navigateur (Application/Storage → Local Storage). Cette opération n'est pas proposée au joueur dans l'interface.

## Points encore à valider pendant le test

Certaines valeurs n'avaient pas été précisées et restent des paramètres provisoires : le ponton cède après cinq actions d'attaque de Raclissa ; une projection vers Silal est risquée si le D20 de risque dépasse 14 ; le soutien de Silal a une probabilité de 55 % par fin de round ; la rage orque ne peut être déclenchée qu'une fois. Ces paramètres peuvent être ajustés directement dans `js/combat.js`.
