// Écoute l'événement de chargement complet du DOM avant d'exécuter le code
document.addEventListener("DOMContentLoaded", () => {
    // Affiche un message dans la console pour confirmer le chargement du fichier
    console.log("🟢 i18n.js chargé");

    // Déterminer le bon chemin vers le JSON
    // Déclare une variable pour stocker le préfixe du chemin vers les fichiers de traduction
    let pathPrefix;
    // Vérifie si l'URL actuelle contient "/pages/" pour déterminer le niveau de profondeur
    if (window.location.pathname.includes("/pages/")) {
        // Si on est dans un sous-dossier "pages", remonte d'un niveau avec "../"
        pathPrefix = "../assets/translations/"; // Depuis un sous-dossier
    } else {
        // Si on est à la racine, utilise un chemin relatif simple
        pathPrefix = "assets/translations/"; // Depuis la racine
    }
    // Affiche le chemin détecté dans la console pour déboguer
    console.log("📂 Chemin détecté pour les JSON :", pathPrefix);

    // Définit la langue par défaut du site
    const defaultLang = "fr";
    // Récupère la langue sauvegardée dans le localStorage, ou utilise la langue par défaut
    const currentLang = localStorage.getItem("helpify_lang") || defaultLang;

    // Fonction pour charger la langue
    // Définit une fonction asynchrone pour charger et appliquer une langue
    async function setLanguage(lang) {
        // Affiche dans la console la langue vers laquelle on tente de basculer
        console.log("🔄 Tentative de changement de langue vers :", lang);
        
        // Sauvegarde la langue sélectionnée dans le localStorage pour persistance
        localStorage.setItem("helpify_lang", lang);

        // Gestion RTL
        // Vérifie si la langue sélectionnée est l'arabe
        if (lang === "ar") {
            // Active le mode RTL (Right-To-Left) pour l'arabe
            document.documentElement.setAttribute("dir", "rtl");
            // Définit l'attribut de langue du document à "ar"
            document.documentElement.setAttribute("lang", "ar");
        } else {
            // Active le mode LTR (Left-To-Right) pour les autres langues
            document.documentElement.setAttribute("dir", "ltr");
            // Définit l'attribut de langue du document selon la langue choisie
            document.documentElement.setAttribute("lang", lang);
        }

        // Construit l'URL complète du fichier JSON de traduction
        const url = `${pathPrefix}${lang}.json`;
        // Affiche l'URL qui sera interrogée dans la console
        console.log("📡 Fetching URL :", url);

        // Bloc try-catch pour gérer les erreurs potentielles
        try {
            // Effectue une requête HTTP pour récupérer le fichier JSON
            const response = await fetch(url);
            // Vérifie si la réponse HTTP est correcte (statut 200-299)
            if (!response.ok) {
                // Lance une erreur si le statut HTTP indique un problème
                throw new Error(`Erreur HTTP: ${response.status}`);
            }
            // Convertit la réponse en objet JSON
            const translations = await response.json();
            // Affiche un message de succès dans la console
            console.log("✅ JSON chargé avec succès");
            // Appelle la fonction pour appliquer les traductions à la page
            applyTranslations(translations);
        } catch (error) {
            // Affiche l'erreur dans la console si le chargement échoue
            console.error("❌ ERREUR CHARGEMENT TRADUCTION :", error);
        }
    }

    // Appliquer les textes
    // Définit une fonction pour appliquer les traductions aux éléments HTML
    function applyTranslations(translations) {
        // Sélectionne tous les éléments HTML ayant l'attribut "data-i18n"
        const elements = document.querySelectorAll("[data-i18n]");
        // Affiche le nombre d'éléments trouvés à traduire
        console.log(`📝 ${elements.length} éléments à traduire trouvés`);
        
        // Parcourt chaque élément à traduire
        elements.forEach((el) => {
            // Récupère la clé de traduction depuis l'attribut "data-i18n"
            const key = el.getAttribute("data-i18n");
            // Vérifie si la clé existe dans l'objet de traductions
            if (translations[key]) {
                // Vérifie si l'élément est un champ de saisie (INPUT ou TEXTAREA)
                if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
                    // Pour les champs de saisie, modifie le placeholder
                    el.placeholder = translations[key];
                } else {
                    // Pour les autres éléments, modifie le contenu HTML
                    el.innerHTML = translations[key];
                }
            } else {
                // Affiche un avertissement si la clé n'existe pas dans le JSON
                console.warn(`⚠️ Clé manquante dans le JSON : ${key}`);
            }
        });
    }

    // Initialisation
    // Charge la langue actuelle au démarrage de la page
    setLanguage(currentLang);

    // GESTION DU SELECTEUR (Complexe car la navbar charge dynamiquement)
    // On vérifie toutes les 500ms si le sélecteur est apparu
    // Crée un intervalle qui s'exécute toutes les 500ms pour vérifier la présence du sélecteur
    const checkSelectorInterval = setInterval(() => {
        // Tente de récupérer l'élément sélecteur de langue par son ID
        const langSelector = document.getElementById("language-selector");
        // Vérifie si le sélecteur existe maintenant dans le DOM
        if (langSelector) {
            // Affiche un message de confirmation dans la console
            console.log("🟢 Sélecteur de langue trouvé !");
            // Définit la valeur du sélecteur sur la langue actuelle
            langSelector.value = currentLang;
            // Ajoute un écouteur d'événement pour détecter les changements de langue
            langSelector.addEventListener("change", (e) => {
                // Appelle setLanguage avec la nouvelle valeur sélectionnée
                setLanguage(e.target.value);
            });
            // Arrête l'intervalle car le sélecteur a été trouvé et configuré
            clearInterval(checkSelectorInterval); // On arrête de chercher
        }
    }, 500); // Vérifie toutes les 500 millisecondes
});