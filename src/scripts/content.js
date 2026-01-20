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


// Écoute des messages du background script
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {

  if (request.action === "generateSIRET") {
    lastClickedElement = document.activeElement;

    const siret = generateSIRET();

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

    sendResponse({ success: true });

    return true; // Garde le canal de message ouvert
  }
});
