# SIRET Generator ✅

Ce dépôt contient une extension cross-plateforme qui a pour but de générer des sirets valides et aléatoires à des fins de test.

## Fonctionnalités

Cette extension ajoute plusieurs fonctionnalités en rapport avec la génération de numéro SIRET.

### Popup

Un popup peut être ouvert en cliquant sur l'icône de l'extension dans la barre des tâches de votre navigateur.
Depuis ce popup, vous pouvez générer un/des SIRETs, et les copier dans votre presse-papier.

### Menu contextuel

L'extension ajoute un menu contextuel sur tous les champs de type texte qui permet d'y insérer un SIRET aléatoire.
Pour l'utiliser, faites un clic droit sur un champ texte, et sélectionnez l'option "Générer un SIRET"

### Raccourci clavier

Il est également possible de générer un siret via un raccourci clavier. Quand un champ texte est actif, il suffit d'activer ce raccourci pour y insérer un SIRET aléatoire.
Ce raccourci est indiqué en bas du popup de l'extension, et peut varier d'un utilisateur à l'autre.

## Installer l'extension

Pour installer l'extension, voir la page des [releases](https://github.com/rhamdoud-done/siret-generator/releases).
Téléchargez simplmeent le fichier qui correspond à votre navigateur, et glissez-le dans ce dernier.


## Installer en mode développeur
Il est également possible de la charger en mode développeur. Cette solution n'est viable que pour chrome, puisque firefox la désinstallera à la fermeture de l'application.

### Sous Chrome 🔧

1. Ouvrez le navigateur (basé sur Chrome).
2. Accédez à la page des extensions :
   - Saisissez `chrome://extensions/` dans la barre d'adresse, ou
   - Menu → Plus d'outils → Extensions.
3. Activez le **Mode développeur** (toggle en haut à droite).
4. Cliquez sur **Charger l'extension non empaquetée** (ou **Load unpacked**).
5. Dans la boîte de dialogue, sélectionnez le dossier du projet (le dossier contenant `manifest.json`). Exemple :
   - `/home/youruser/path/to/siret-generator`
6. L'extension devrait apparaître dans la liste. Activez-la si nécessaire.

### Sous firefox

1. Ouvrez le navigateur (basé sur Firefox).
2. Accédez à la page de débuggage : `about:debugging`
3. Ouvrez l'onglet "Ce Firefox" (ou le nom de votre navigateur), à gauche de l'écran
4. Dans la catégorie "Extensions Temporaires", cliquez "Charger un module complémentaire temporaire"
5. Dans la boîte de dialogue, sélectionnez le dossier du fichier `manifest.json` de l'extension.

## Recharger et déboguer 🐞

- Pour recharger rapidement après une modification :
  - Sous Chrome:
    - Soit cliquez sur l'icône « Recharger » de l'extension dans la page `chrome://extensions/`,
    - Soit cliquez sur **Mettre à jour** (Update) pour recharger toutes les extensions.
  - Sous Firefox:
	- Depuis la page sur laquelle l'extension a été ajoutée
	- Cliquez sur le bouton "Actualiser" affiché avec les détails de l'extension
