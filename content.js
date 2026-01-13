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

// Variable pour stocker le dernier élément cliqué
let lastClickedElement = null;

// Capture l'élément sur lequel on fait un clic droit
document.addEventListener('contextmenu', (e) => {
  const target = e.target;
  if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
    lastClickedElement = target;
    console.log('Element capturé pour SIRET:', target);
  }
}, true);

// Écoute des messages du background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Message reçu:', request);
  
  if (request.action === "generateSIRET") {
    if (lastClickedElement) {
      const siret = generateSIRET();
      console.log('SIRET généré:', siret);
      
      // Insertion du SIRET dans le champ
      if (lastClickedElement.isContentEditable) {
        lastClickedElement.textContent = siret;
      } else {
        lastClickedElement.value = siret;
      }
      
      // Focus sur le champ
      lastClickedElement.focus();
      
      // Déclenchement des événements pour que les frameworks JS détectent le changement
      lastClickedElement.dispatchEvent(new Event('input', { bubbles: true }));
      lastClickedElement.dispatchEvent(new Event('change', { bubbles: true }));
      
      console.log('SIRET inséré avec succès');
      sendResponse({ success: true });
    } else {
      console.log('Aucun élément sélectionné');
      sendResponse({ success: false, error: 'Aucun champ sélectionné' });
    }
    
    // Réinitialisation après un court délai
    setTimeout(() => {
      lastClickedElement = null;
    }, 100);
    
    return true; // Garde le canal de message ouvert
  }
});

console.log('Content script SIRET chargé');