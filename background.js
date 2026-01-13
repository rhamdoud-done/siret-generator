// Création du menu contextuel au démarrage
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "generateSIRET",
    title: "Générer un SIRET",
    contexts: ["editable"]
  });
  console.log('Menu contextuel SIRET créé');
});

// Écoute des clics sur le menu contextuel
chrome.contextMenus.onClicked.addListener((info, tab) => {
  console.log('Menu cliqué:', info.menuItemId);
  
  if (info.menuItemId === "generateSIRET") {
    chrome.tabs.sendMessage(tab.id, { action: "generateSIRET" }, (response) => {
      if (chrome.runtime.lastError) {
        console.error('Erreur:', chrome.runtime.lastError.message);
      } else {
        console.log('Réponse:', response);
      }
    });
  }
});

console.log('Background script SIRET chargé');