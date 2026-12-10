"use strict";

const TITRE_INDISPONIBLE = "Titre indisponible";
const MESSAGE_AIDE =
  "Impossible de lire cet onglet. Fiche source fonctionne uniquement sur les " +
  "pages web en http:// ou https://. Les pages internes du navigateur " +
  "(chrome://, nouvel onglet), le Chrome Web Store et les fichiers locaux ne " +
  "sont pas accessibles. Ouvrez une page web, puis cliquez de nouveau sur " +
  "l'icône de l'extension.";

function afficherFiche(titre, domaine) {
  document.getElementById("titre").textContent = titre;
  document.getElementById("domaine").textContent = domaine;
  document.getElementById("fiche").hidden = false;
}

function afficherAide() {
  const aide = document.getElementById("aide");
  aide.textContent = MESSAGE_AIDE;
  aide.hidden = false;
}

function lireUrl(url) {
  if (typeof url !== "string" || url === "") {
    return null;
  }
  try {
    const adresse = new URL(url);
    if (adresse.protocol !== "http:" && adresse.protocol !== "https:") {
      return null;
    }
    return adresse;
  } catch {
    return null;
  }
}

async function main() {
  try {
    const [onglet] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });
    const adresse = onglet ? lireUrl(onglet.url) : null;
    if (!adresse || adresse.hostname === "") {
      afficherAide();
      return;
    }
    const titre =
      typeof onglet.title === "string" && onglet.title.trim() !== ""
        ? onglet.title.trim()
        : TITRE_INDISPONIBLE;
    afficherFiche(titre, adresse.hostname);
  } catch {
    afficherAide();
  }
}

main();
