# Fiche source

Petite extension de navigateur (Manifest V3) pour Chrome et Firefox. Un clic sur son icône ouvre une petite fenêtre flottante qui affiche le **titre** et le **domaine** du site ouvert dans ta fenêtre de navigation, et ceux du **site précédent**. Elle reste ouverte et se met à jour quand tu changes d'onglet, ce qui permet de comparer deux sites.

Version 0.2.0 : rien n'est sauvegardé, aucun appel réseau n'est fait. Les deux sites affichés restent en mémoire de la fenêtre et disparaissent quand tu la fermes.

## Pourquoi la permission `tabs` ?

C'est la seule permission demandée. Pour que la fenêtre se mette à jour quand tu changes d'onglet, l'extension doit pouvoir lire le titre et l'adresse de l'onglet actif sans que tu cliques à chaque fois. La permission plus légère `activeTab` ne le permet pas : elle ne donne accès qu'à l'onglet où tu as cliqué sur l'icône, au moment du clic.

**Ce que cela implique :** `tabs` donne accès au titre et à l'adresse de tous les onglets ouverts. Chrome l'annonce sous la forme « Lire ton historique de navigation ». Elle ne donne pas accès au contenu des pages (ce que tu écris, tes mots de passe).

**Ce que l'extension en fait :**
- elle n'affiche que le titre et le domaine (jamais le chemin ni les paramètres de l'adresse) ;
- elle n'envoie rien sur internet ;
- elle ne sauvegarde rien.

Tu peux le vérifier : le code ne contient aucun `fetch`, aucun stockage et aucun script externe.

## Télécharger et décompresser

1. Sur la page du dépôt, clique sur le bouton vert **Code**, puis sur **Download ZIP**.
2. Décompresse le fichier téléchargé (`fiche-source-main.zip`).
3. Tu obtiens un dossier `fiche-source-main`. Ouvre-le : si tu vois directement `manifest.json` dedans, c'est bon. Si tu vois seulement un autre dossier `fiche-source-main`, c'est celui-là qu'il faut charger.
4. Garde ce dossier à un endroit stable : si tu le déplaces ou le supprimes, l'extension disparaît.

Pour télécharger une version précise plutôt que la plus récente, voir « Historique des versions » plus bas.

## Charger dans Chrome (version 121 ou plus récente)

1. Ouvre `chrome://extensions`.
2. Active **Mode développeur** (en haut à droite).
3. Clique sur **Charger l'extension non empaquetée**, puis choisis le dossier qui contient `manifest.json`.
4. Épingle l'icône avec le bouton en forme de puzzle.

**Retirer :** sur `chrome://extensions`, clique sur **Supprimer** dans la carte « Fiche source », puis confirme.

## Charger dans Firefox (version 121 ou plus récente)

1. Ouvre `about:debugging#/runtime/this-firefox`.
2. Clique sur **Charger un module complémentaire temporaire…**.
3. Choisis le fichier `manifest.json` du dossier décompressé.
4. L'icône apparaît dans la barre d'outils (sinon, cherche-la dans le menu des extensions).

Le chargement est temporaire : le module disparaît quand tu fermes Firefox.

**Retirer :** sur `about:debugging`, clique sur **Supprimer** sous « Fiche source ». Tu peux aussi simplement fermer Firefox.

## Quatre essais à vérifier

1. **Comparer deux sites.** Ouvre `https://fr.wikipedia.org/wiki/Pomodoro_(technique)?foo=bar` dans un onglet et `http://neverssl.com` dans un autre. Clique sur l'icône, puis change d'onglet. Attendu : la fenêtre reste ouverte. « Site actuel » montre le site de l'onglet affiché, avec le domaine seul (`fr.wikipedia.org`, sans chemin ni `?foo=bar`), et « Site précédent » montre l'autre site.
2. **Un seul exemplaire de la fenêtre.** Clique plusieurs fois sur l'icône. Attendu : la même fenêtre revient au premier plan, sans qu'une deuxième s'ouvre.
3. **Page interne du navigateur.** Ouvre `chrome://extensions` (Chrome) ou `about:debugging` (Firefox) dans ta fenêtre de navigation. Attendu : « Site actuel » affiche des tirets « — » et un message demande d'ouvrir un site en http ou https. Le « Site précédent » ne change pas.
4. **Rien n'est gardé.** Ferme la fenêtre de l'extension puis rouvre-la avec l'icône. Attendu : « Site précédent » est vide (« — »), parce que rien n'a été sauvegardé. Si le titre d'une page est vide, « Titre indisponible » s'affiche (Chrome et Firefox le remplacent parfois par l'adresse ou le nom du fichier : c'est normal).

## Design

L'extension reprend l'ambiance de Pomodoro Spotify : une fenêtre façon vieux Windows avec une barre jaune, des boutons en relief et le domaine affiché sur un écran LCD. Le texte est toujours posé sur un fond uni, jamais directement sur le décor. Aucune police, image ou script n'est chargé depuis un site externe.

## Limites de cette version

- Aucune sauvegarde, aucun envoi de données.
- Seules les pages `http` et `https` sont prises en charge.
- Les fenêtres de navigation privée ne sont pas suivies, sauf si tu l'autorises dans les réglages de l'extension.
- Seul le site précédent est gardé, pas un historique complet.

## Historique des versions

Chaque version indique les fichiers inclus, la permission demandée et ce qu'elle fait. Le numéro de version est celui de la ligne `"version"` dans `manifest.json`.

### 0.2.0 (version actuelle)

- **Ce que ça fait :** un clic sur l'icône ouvre une petite fenêtre flottante qui reste ouverte quand tu changes d'onglet. Elle affiche le titre et le domaine du site actuel, et ceux du site précédent, pour les comparer.
- **Permission :** `tabs` (lecture du titre et de l'adresse des onglets, pour suivre le changement d'onglet).
- **Fichiers inclus :**
  - `manifest.json` : déclaration de l'extension ;
  - `background.js` : ouvre la fenêtre au clic sur l'icône, ou la ramène devant si elle existe déjà ;
  - `panel.html` : l'affichage de la fenêtre ;
  - `panel.css` : le style (ambiance rétro skyblog) ;
  - `panel.js` : lit l'onglet actif, remplit la fenêtre et la met à jour tout seul ;
  - `icon-16.png`, `icon-32.png`, `icon-48.png`, `icon-128.png` : les icônes de l'extension ;
  - `README.md` : cette documentation.
- **Design :** ambiance rétro des années 2000, comme Pomodoro Spotify. Thème jour (ciel bleu et rose) et thème nuit (violet), choisi automatiquement selon le réglage clair ou sombre de ton système.
- **Navigateurs :** Chrome 121 ou plus, Firefox 121 ou plus.
- **Données :** rien n'est sauvegardé ni envoyé. Le site précédent est gardé en mémoire tant que la fenêtre est ouverte.

### 0.1.0

- **Ce que ça fait :** un clic sur l'icône ouvre une popup qui affiche le titre et le domaine de la page ouverte. La popup se ferme dès qu'on clique ailleurs, donc on ne peut pas comparer deux sites.
- **Permission :** `activeTab` (accès à l'onglet seulement au moment du clic).
- **Fichiers inclus :**
  - `manifest.json` : déclaration de l'extension ;
  - `popup.html` : l'affichage de la popup ;
  - `popup.js` : lit l'onglet actif et remplit la popup ;
  - `README.md` : cette documentation.
- **Navigateurs :** Chrome et Firefox récents, Manifest V3.
- **Données :** rien n'est sauvegardé ni envoyé.

### Télécharger une version précise

Le bouton **Download ZIP** de la page du dépôt télécharge toujours la version la plus récente. Pour une version précise, ouvre la page **Releases** du dépôt, choisis la version (par exemple `v0.1.0`), puis clique sur **Source code (zip)**.
