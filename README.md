# Charger l'extension en mode développeur ✅

Ce dépôt contient une extension Chromium/Brave/Chrome (fichiers principaux : `manifest.json`, `background.js`, `content.js`).

Voici comment la charger en mode développeur.

## Étapes (Chromium / Brave / Chrome) 🔧

1. Ouvrez le navigateur (Chromium, Brave ou Chrome).
2. Accédez à la page des extensions :
   - Saisissez `chrome://extensions/` dans la barre d'adresse, ou
   - Menu → Plus d'outils → Extensions.
3. Activez le **Mode développeur** (toggle en haut à droite).
4. Cliquez sur **Charger l'extension non empaquetée** (ou **Load unpacked**).
5. Dans la boîte de dialogue, sélectionnez le dossier du projet (le dossier contenant `manifest.json`). Exemple :
   - `/home/youruser/path/to/siret-generator`
6. L'extension devrait apparaître dans la liste. Activez-la si nécessaire.

## Recharger et déboguer 🐞

- Pour recharger rapidement après une modification :
  - Soit cliquez sur l'icône « Recharger » de l'extension dans la page `chrome://extensions/`,
  - Soit cliquez sur **Mettre à jour** (Update) pour recharger toutes les extensions.# siret-generator
