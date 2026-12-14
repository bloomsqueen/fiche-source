// Firefox fournit "browser", Chrome fournit "chrome".
const api = globalThis.browser ?? globalThis.chrome;

const adressePanneau = api.runtime.getURL("panel.html");

// Au clic sur l'icône : ouvrir la fenêtre, ou la ramener devant si elle existe déjà.
api.action.onClicked.addListener(async () => {
  const fenetres = await api.windows.getAll({ populate: true });
  const existante = fenetres.find((f) =>
    f.tabs?.some((onglet) => onglet.url === adressePanneau)
  );

  if (existante) {
    await api.windows.update(existante.id, { focused: true });
    return;
  }

  await api.windows.create({
    url: adressePanneau,
    type: "popup",
    width: 400,
    height: 560,
  });
});
