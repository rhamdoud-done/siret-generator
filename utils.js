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