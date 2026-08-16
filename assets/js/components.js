// async = "Asynchrone" - cette fonction peut attendre des choses (comme télécharger un fichier)
//name = Le nom du fichier à charger (ex: "navbar" ou "footer")
//targetId = L'ID de l'élément HTML où mettre le contenu
async function loadComponent(name, targetId) {
  try {
    // 2️⃣ Télécharge le fichier HTML du composant
    const response = await fetch(`/components/${name}.html`);

    // 3️⃣ Convertit la réponse en texte HTML
    const html = await response.text();

    // 4️⃣ Insère le HTML dans l'élément cible de la page
    document.getElementById(targetId).innerHTML = html;

    // 5️⃣ Si c'est la navbar, initialiser le menu mobile
    if (name === "navbar") {
      initMobileMenu();
    }

    // 6️⃣ Si une erreur survient, l'affiche dans la console
  } catch (error) {
    console.error(`Erreur: ${name}`, error);
  }

  // Récupère le chemin de la page actuelle (ex: /pages/apropos.html)
  const currentPage = window.location.pathname;

  // Parcourt tous les liens de la navbar
  document.querySelectorAll(".navbar-menu a").forEach((link) => {
    // Récupère l'attribut href du lien (ex: pages/apropos.html)
    const linkHref = link.getAttribute("href");

    // Si le chemin actuel contient le href du lien
    if (currentPage.includes(linkHref)) {
      // Ajoute la classe "active" pour le style CSS
      link.classList.add("active");
    }
  });
}

/* ============================================
   Gestion du menu mobile (sidebar)
   ============================================ */
function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const navbarMenu = document.getElementById("navbarMenu");
  const menuOverlay = document.getElementById("menuOverlay");
  const menuLinks = document.querySelectorAll(".navbar-menu a");

  // Fonction pour ouvrir le menu
  function openMenu() {
    navbarMenu.classList.add("active");
    menuOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Empêche le scroll
  }

  // Fonction pour fermer le menu
  function closeMenu() {
    navbarMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
    document.body.style.overflow = ""; // Réactive le scroll
  }

  // Ouvrir le menu au clic sur le bouton hamburger
  if (menuToggle) {
    menuToggle.addEventListener("click", openMenu);
  }

  // Fermer le menu au clic sur le bouton close
  if (menuClose) {
    menuClose.addEventListener("click", closeMenu);
  }

  // Fermer le menu au clic sur l'overlay
  if (menuOverlay) {
    menuOverlay.addEventListener("click", closeMenu);
  }

  // Fermer le menu au clic sur un lien
  menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

// Chargement au démarrage
document.addEventListener("DOMContentLoaded", () => {
  loadComponent("navbar", "navbar-container");
  loadComponent("footer", "footer-container");
});
