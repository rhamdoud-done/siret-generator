// Fonction pour calculer la clé de Luhn
function calculateLuhnKey(number) {
  const size = number.length;
  let bal = 1;
  let total = 0;
  
  for (let i = size - 1; i >= 0; i--) {
    const digit = parseInt(number[i]);
    let step = digit * (bal + 1);
    
    if (step > 9) {
      step = step - 9;
    }
    
    total += step;
    bal = 1 - bal;
  }
  
  const key = (10 - (total % 10)) % 10;
  return key;
}

// Fonction pour générer un SIRET valide
function generateSIRET() {
  // Génération du SIREN (9 chiffres)
  let siren = '';
  for (let i = 0; i < 9; i++) {
    siren += Math.floor(Math.random() * 10);
  }
  
  // Génération du NIC (4 chiffres)
  let nic = '';
  for (let i = 0; i < 4; i++) {
    nic += Math.floor(Math.random() * 10);
  }
  
  // Calcul de la clé de contrôle
  const siretPartial = siren + nic;
  const checksum = calculateLuhnKey(siretPartial);
  const siret = siretPartial + checksum;
  
  return siret;
}

// Fonction pour formater le SIRET (ajout d'espaces pour la lisibilité)
function formatSIRET(siret) {
  return siret.substring(0, 3) + ' ' + 
         siret.substring(3, 6) + ' ' + 
         siret.substring(6, 9) + ' ' + 
         siret.substring(9, 14);
}

// Variable globale pour stocker le SIRET actuel
let currentSIRET = '';

// Fonction pour afficher un nouveau SIRET
function displayNewSIRET() {
  currentSIRET = generateSIRET();
  document.getElementById('siretDisplay').textContent = formatSIRET(currentSIRET);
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

// Événements
document.getElementById('reloadBtn').addEventListener('click', displayNewSIRET);
document.getElementById('copyBtn').addEventListener('click', copySIRET);

// Générer un SIRET au chargement
displayNewSIRET();