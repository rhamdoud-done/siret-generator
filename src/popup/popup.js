// Charger le script utils.js pour accéder aux fonctions
const script = document.createElement('script');
script.src = 'siret.js';
document.head.appendChild(script);

// Variable globale pour stocker le SIRET actuel
let currentSIRET = '';

// Fonction pour formater le SIRET (ajout d'espaces pour la lisibilité)
function formatSIRET(siret) {
  return siret.substring(0, 3) + ' ' +
         siret.substring(3, 6) + ' ' +
         siret.substring(6, 9) + ' ' +
         siret.substring(9, 14);
}

// Fonction pour afficher un nouveau SIRET
function displayNewSIRET() {
  // Attendre que utils.js soit chargé
  if (typeof generateSIRET !== 'undefined') {
    currentSIRET = generateSIRET();
    document.getElementById('siretDisplay').textContent = formatSIRET(currentSIRET);
  } else {
    setTimeout(displayNewSIRET, 50);
  }
}

// Fonction pour copier le SIRET dans le presse-papier
function copySIRET() {
  navigator.clipboard.writeText(currentSIRET).then(() => {
    const msg = document.getElementById('copiedMsg');
    msg.classList.add('show');
    setTimeout(() => {
      msg.classList.remove('show');
    }, 2000);
  });
}

// Display currently assigned shortcut
let gettingAllCommands = browser.commands.getAll();
gettingAllCommands.then((commands) => {
  for (let command of commands) {
      if(command.name === "generateSIRET"){
	  document.getElementById('shortcut').textContent = command.shortcut;
      }
  }
});


// Événements
document.getElementById('reloadBtn').addEventListener('click', displayNewSIRET);
document.getElementById('copyBtn').addEventListener('click', copySIRET);

// Générer un SIRET au chargement
displayNewSIRET();
