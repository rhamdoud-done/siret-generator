function sendAction(action, tab){
    browser.tabs.sendMessage(tab.id, { action: action }, (response) => {
      if (browser.runtime.lastError) {
        console.error('Erreur:', browser.runtime.lastError.message);
      }
    });
}

// Création du menu contextuel au démarrage
browser.runtime.onInstalled.addListener(() => {
  browser.contextMenus.create({
    id: "generateSIRET",
    title: "Générer un SIRET",
    contexts: ["editable"]
  });
});

// Subscriptions
browser.contextMenus.onClicked.addListener((info, tab) => {
  sendAction(info.menuItemId, tab);
});

browser.commands.onCommand.addListener((command, tab) => {
  sendAction(command, tab);
});
