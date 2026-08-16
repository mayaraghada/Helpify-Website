
//GESTION DES TABS DE LA PAGE FONCTIONNALITEES
//Permet de basculer entre différents contenus en cliquant sur des boutons


// ============================================
// FONCTION PRINCIPALE : Initialiser les onglets
// ============================================

function initializeTabs() {
    // Récupérer tous les boutons d'onglets
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    // Ajouter un écouteur d'événement sur chaque bouton
    tabButtons.forEach(button => {
        button.addEventListener('click', handleTabClick);
    });
}


// ============================================
// GESTIONNAIRE D'ÉVÉNEMENT : Clic sur un onglet
// ============================================
function handleTabClick(event) {
    const clickedButton = event.currentTarget;
    
    // Étape 1 : Désactiver tous les onglets et contenus
    deactivateAllTabs();
    
    // Étape 2 : Activer l'onglet cliqué
    activateTab(clickedButton);

    // Étape 3 : Afficher le contenu correspondant
    showTabContent(clickedButton);
}

// ============================================
// FONCTION : Désactiver tous les onglets
// ============================================
function deactivateAllTabs() {
    // Retirer la classe 'active' de tous les boutons
    const allButtons = document.querySelectorAll('.tab-btn');
    allButtons.forEach(button => {
        button.classList.remove('active');
    });
    
    // Retirer la classe 'active' de tous les contenus
    const allContents = document.querySelectorAll('.tab-content');
    allContents.forEach(content => {
        content.classList.remove('active');
    });
}

// ============================================
// FONCTION : Activer un onglet spécifique
// ============================================
function activateTab(button) {
    button.classList.add('active');
}

// ============================================
// FONCTION : Afficher le contenu d'un onglet
// ============================================
function showTabContent(button) {
    // Récupérer l'ID du contenu à afficher
    const contentId = button.getAttribute('data-tab');
    
    // Trouver et activer le contenu correspondant
    const targetContent = document.getElementById(contentId);
    
    if (targetContent) {
        targetContent.classList.add('active');
    } else {
        console.error(`Contenu avec l'ID "${contentId}" introuvable`);
    }
}

// ============================================
// INITIALISATION AU CHARGEMENT DE LA PAGE
// ============================================
// Lancer le système d'onglets quand le DOM est prêt
document.addEventListener('DOMContentLoaded', initializeTabs() );




// Script du formulaire de contact

document.addEventListener('DOMContentLoaded', function() {
  
  const form = document.getElementById('contact-form');
  const bouton = form.querySelector('button');
  const texteOriginal = bouton.innerText;
  
  form.addEventListener('submit', function(event) {
    
    event.preventDefault();//ne pas chargé la page
    
    // Indicateur de chargement
    bouton.innerText = 'Envoi en cours...';
    
    // Envoi via EmailJS
    emailjs.sendForm('service_xyz123', 'template_aonz73j', form)
      .then(function() {
        // Succès - Afficher le pop-up personnalisé
        showPopup();
        form.reset();
      })
      .catch(function(error) {
        // Erreur
        alert('Échec de l\'envoi : ' + error.text);
      })
      .finally(function() {
        // Restaurer le bouton
        bouton.innerText = texteOriginal;
      });
  });
});

// Fonction pour afficher le pop-up
function showPopup() {
  const popup = document.getElementById('customPopup');
  popup.classList.add('show');
}

// Fonction pour fermer le pop-up
function closePopup() {
  const popup = document.getElementById('customPopup');
  popup.classList.remove('show');
}

// Fermer le pop-up en cliquant en dehors
document.getElementById('customPopup')?.addEventListener('click', function(e) {
  if (e.target === this) {
    closePopup();
  }
});