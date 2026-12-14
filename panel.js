// Firefox fournit "browser", Chrome fournit "chrome".
const api = globalThis.browser ?? globalThis.chrome;

const elements = {
  actuel: {
    titre: document.getElementById("actuel-titre"),
    domaine: document.getElementById("actuel-domaine"),
  },
  precedent: {
    titre: document.getElementById("precedent-titre"),
    domaine: document.getElementById("precedent-domaine"),
  },
};
const messageEl = document.getElementById("message");

// Gardés en mémoire seulement : tout disparaît quand la fenêtre se ferme.
let dernier = null;
let precedent = null;

// Transforme un onglet en fiche, ou renvoie null si ce n'est pas une page http(s).
function lireOnglet(onglet) {
  let url;
  try {
    url = new URL(onglet?.url);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return null;
  }
  const titre = (onglet.title ?? "").trim();
  return {
    cle: onglet.id + "|" + url.hostname, // sert à repérer un changement de site
    titre: titre !== "" ? titre : "Titre indisponible",
    domaine: url.hostname, // domaine seul, sans chemin ni paramètres
  };
}

// L'onglet actif de la fenêtre de navigation utilisée en dernier
// (on ignore cette petite fenêtre elle-même).
async function trouverOngletActif() {
  try {
    const onglets = await api.tabs.query({ active: true, windowType: "normal" });
    onglets.sort((a, b) => (b.lastAccessed ?? 0) - (a.lastAccessed ?? 0));
    return onglets[0];
  } catch {
    return undefined;
  }
}

function afficher(bloc, fiche) {
  // textContent : le texte est inséré tel quel, jamais interprété comme du HTML.
  bloc.titre.textContent = fiche ? fiche.titre : "—";
  bloc.domaine.textContent = fiche ? fiche.domaine : "—";
}

async function rafraichir() {
  const fiche = lireOnglet(await trouverOngletActif());

  if (fiche) {
    if (dernier && dernier.cle !== fiche.cle) {
      precedent = dernier;
    }
    dernier = fiche;
    afficher(elements.actuel, fiche);
    messageEl.hidden = true;
  } else {
    afficher(elements.actuel, null);
    messageEl.textContent =
      "Cette page est interne au navigateur (ou n'est pas une page web). " +
      "Ouvre un site en http ou https dans ta fenêtre de navigation.";
    messageEl.hidden = false;
  }

  afficher(elements.precedent, precedent);
}

api.tabs.onActivated.addListener(rafraichir);
api.tabs.onUpdated.addListener((idOnglet, changements) => {
  if (changements.title !== undefined || changements.url !== undefined || changements.status) {
    rafraichir();
  }
});
api.windows.onFocusChanged.addListener(rafraichir);

rafraichir();
