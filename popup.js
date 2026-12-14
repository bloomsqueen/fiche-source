// Firefox fournit "browser", Chrome fournit "chrome".
const api = globalThis.browser ?? globalThis.chrome;

const titreEl = document.getElementById("titre");
const domaineEl = document.getElementById("domaine");
const messageEl = document.getElementById("message");

async function afficher() {
  let onglet;
  try {
    [onglet] = await api.tabs.query({ active: true, currentWindow: true });
  } catch {
    onglet = undefined;
  }

  // On ne garde que les pages web http ou https.
  let url = null;
  try {
    url = new URL(onglet?.url);
  } catch {
    url = null;
  }

  if (!url || (url.protocol !== "http:" && url.protocol !== "https:")) {
    titreEl.textContent = "—";
    domaineEl.textContent = "—";
    messageEl.textContent =
      "Cette page est interne au navigateur (ou n'est pas une page web). " +
      "Ouvre un site en http ou https dans l'onglet actif, " +
      "puis clique de nouveau sur l'icône « Fiche source ».";
    messageEl.hidden = false;
    return;
  }

  const titre = (onglet.title ?? "").trim();
  // textContent : le texte est inséré tel quel, jamais interprété comme du HTML.
  titreEl.textContent = titre !== "" ? titre : "Titre indisponible";
  domaineEl.textContent = url.hostname; // domaine seul, sans chemin ni paramètres
  messageEl.hidden = true;
}

afficher();
