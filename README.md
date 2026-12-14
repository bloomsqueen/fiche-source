# Fiche source

Petite extension de navigateur (Manifest V3) pour Chrome et Firefox. Un clic sur son icône affiche le **titre** et le **domaine** de la page web ouverte dans l'onglet actif.

Version 0.1.0 : rien n'est sauvegardé, aucun appel réseau n'est fait. Tout reste dans la fenêtre de l'extension.

## Pourquoi la permission `activeTab` ?

C'est la seule permission demandée. Elle donne accès au titre et à l'adresse de l'onglet actif, uniquement au moment où tu cliques sur l'icône de l'extension. Après, l'accès disparaît.

L'extension ne peut donc pas lire tes autres onglets ni ton historique, et elle ne tourne pas en arrière-plan sur les sites que tu visites.

## Télécharger et décompresser

1. Sur la page du dépôt, clique sur le bouton vert **Code**, puis sur **Download ZIP**.
2. Décompresse le fichier téléchargé (`fiche-source-main.zip`).
3. Tu obtiens un dossier `fiche-source-main` qui contient directement `manifest.json`. C'est ce dossier que les navigateurs vont charger. Garde-le à un endroit stable : si tu le déplaces ou le supprimes, l'extension disparaît.

## Charger dans Chrome

1. Ouvre `chrome://extensions`.
2. Active **Mode développeur** (en haut à droite).
3. Clique sur **Charger l'extension non empaquetée**, puis choisis le dossier `fiche-source-main`.
4. Épingle l'icône avec le bouton en forme de puzzle, pour l'avoir sous la main.

**Retirer :** sur `chrome://extensions`, clique sur **Supprimer** dans la carte « Fiche source », puis confirme.

## Charger dans Firefox (version 109 ou plus récente)

1. Ouvre `about:debugging#/runtime/this-firefox`.
2. Clique sur **Charger un module complémentaire temporaire…**.
3. Choisis le fichier `manifest.json` dans le dossier `fiche-source-main`.
4. L'icône apparaît dans la barre d'outils (sinon, cherche-la dans le menu des extensions).

Le chargement est temporaire : le module disparaît quand tu fermes Firefox.

**Retirer :** sur `about:debugging`, clique sur **Supprimer** sous « Fiche source ». Tu peux aussi simplement fermer Firefox.

## Quatre essais à vérifier

1. **Page https avec un long chemin.** Ouvre par exemple `https://fr.wikipedia.org/wiki/Pomodoro_(technique)?foo=bar`, puis clique sur l'icône. Attendu : le titre de la page, et le domaine seul `fr.wikipedia.org`, sans chemin ni `?foo=bar`.
2. **Page http (sans le « s »).** Ouvre `http://neverssl.com`, puis clique sur l'icône. Attendu : un titre et le domaine `neverssl.com`.
3. **Page interne du navigateur.** Ouvre `chrome://extensions` (Chrome) ou `about:debugging` (Firefox), puis clique sur l'icône. Attendu : des tirets « — » à la place du titre et du domaine, et un message qui t'invite à ouvrir un site en http ou https.
4. **Page sans titre exploitable.** Ouvre un fichier texte ou une image en ligne, par exemple `https://www.w3.org/robots.txt`, puis clique sur l'icône. Attendu : « Titre indisponible » si le navigateur ne fournit aucun titre. Chrome et Firefox remplacent parfois le titre vide par le nom du fichier : dans ce cas, le nom s'affiche et c'est normal. Dans les deux cas, le domaine `www.w3.org` doit apparaître.

## Limites de cette version

- Aucune sauvegarde, aucun envoi de données.
- Seules les pages `http` et `https` sont prises en charge.
