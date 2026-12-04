# Présentation — 5 minutes

## Script proposé

### 0:00–0:40 — Le concept

« Bonsoir. Voici **BREAK THE WEB — Pingu Protocol**. Notre point de départ est une question simple : si le web est cassé, qu'est-ce qu'on casse dans un jeu de casse-briques ? Notre réponse : les briques sont les composants du web lui-même. Le réseau est infecté, les pop-ups prennent le contrôle, et Pingu part nettoyer le DOM. »

### 0:40–1:20 — L'interprétation

« Ici, “casser” a deux sens. On détruit des composants corrompus pour restaurer l'expérience, et on manipule vraiment la structure de la page. Un bouton HTML devient une cible, une pub devient un obstacle, un virus déclenche une distorsion visuelle. Le terrain de jeu raconte donc le thème jusque dans son implémentation. »

### 1:20–2:10 — Démonstration jouable

1. Depuis l'accueil, ouvrir le briefing puis lancer la mission.
2. Montrer le déplacement à la souris ou au clavier et faire rebondir la balle.
3. Détruire quelques briques; attirer l'attention sur les libellés HTML, les effets et le score combo.
4. Montrer un bonus lorsqu'il tombe; illustrer le multi-balle ou le laser si le bonus est obtenu.
5. Faire une transition de niveau, puis montrer le Big Bug, sa barre de vie intégrée à l'objectif et ses tirs.

« Le son est synthétisé dans le navigateur et démarre après une action volontaire. On peut le couper à tout moment. Sur téléphone, on guide Pingu au doigt. »

### 2:10–3:10 — Comment le DOM joue

« Les briques ne sont pas dessinées sur un canvas. JavaScript construit des éléments `div` identifiables par type : bouton, navigation, formulaire, publicité, cookie, lien, erreur. À chaque frame, la balle est comparée aux rectangles réels de ces éléments. Un impact modifie leur état, leur résistance et le score. La destruction ajoute une classe CSS, puis retire le nœud du DOM. La même idée s'applique aux power-ups, obstacles, particules et messages de score. »

« Ça transforme la métaphore en mécanique : le joueur observe une page qui se vide et se reconfigure, au lieu d'une illustration de page web. »

### 3:10–4:00 — Originalité et progression

« Les trois zones changent le rythme : cache corrompu, pandémonium des pop-ups, puis boss final. Les composants blindés demandent plusieurs impacts, les nœuds explosifs détruisent leurs voisins et certains se régénèrent. Les bonus temporaires changent la stratégie. Les virus ajoutent un glitch, tandis que le boss se déplace et attaque. Les combos encouragent les séries sans pénaliser la lisibilité. »

« Pingu est un dessin original en CSS, conçu comme un petit agent numérique. Nous ne le présentons pas comme le logo officiel KPS. »

### 4:00–4:40 — Technique et accessibilité

« Le shell d'interface utilise React et Vite, avec des composants distincts pour l'accueil, le briefing, le HUD et l'écran de résultat. Le moteur conserve les composants de jeu comme de vrais nœuds DOM : chaque brique est créée, mesurée, modifiée et supprimée par le jeu. On combine ainsi une interface à composants avec l'exigence centrale du défi. L'interface s'adapte au mobile; clavier, souris et tactile sont pris en charge. Le son est optionnel, les éléments de statut ont des libellés accessibles, et les animations respectent la préférence de réduction de mouvement du système. »

### 4:40–5:00 — Conclusion

« BREAK THE WEB transforme une règle d'arcade en déclaration de code : parfois, pour réparer une interface, il faut d'abord savoir quoi enlever. Pingu a neutralisé le Big Bug. À vous de reprendre le contrôle du web. »

## Questions probables du jury

**Pourquoi ne pas avoir utilisé un canvas ?**  
Parce que le défi demande une interprétation qui fasse jouer les éléments HTML. Ici, les briques sont des nœuds DOM qui sont créés, touchés, modifiés et supprimés; le DOM n'est pas un simple décor.

**Comment fonctionnent les collisions ?**  
À chaque mise à jour de la boucle `requestAnimationFrame`, la balle avance selon son vecteur. Ses coordonnées sont comparées aux limites mesurées des composants DOM et de la plateforme; l'impact inverse la direction et met à jour l'état du composant.

**Pingu est-il la mascotte officielle ?**  
Non. C'est une interprétation visuelle originale en CSS, clairement présentée comme telle. Nous n'avons pas reçu ni intégré de fichier officiel dans ce projet.

**Qu'est-ce qui rend le jeu différent d'un Breakout classique ?**  
Les cibles sont des composants web sémantiques, leur destruction agit sur le DOM, et leurs types introduisent des réactions thématiques : explosion de nœuds, régénération, glitch et boss qui attaque.

**Le jeu est-il déjà hébergé ou inscrit ?**  
Cette livraison est prête pour un hébergement statique. Aucun déploiement ni envoi national n'est revendiqué; l'URL devra être publiée puis transmise selon la procédure officielle confirmée.

**Comment l'adapter si le règlement ou le parcours de soumission précise certains détails ?**  
Le site est statique et configurable à la source. On peut adapter les textes, l'identité visuelle et le chemin de déploiement sans dépendre d'un service ou d'une configuration secrète.
