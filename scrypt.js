/*
 * AURORA PROJECT - script.js (VERSION FIABILISÉE)
 * Gère le clic, l'animation d'apparition et l'audio.
 */

// S'assure que le script s'exécute uniquement lorsque le DOM est prêt
document.addEventListener('DOMContentLoaded', () => {
    // 1. Récupération des éléments
    const revealButton = document.getElementById('reveal-button');
    const messageContainer = document.getElementById('message-container');
    const triggerContainer = document.getElementById('trigger-container');
    const backgroundAudio = document.getElementById('background-audio');

    // 2. Vérification que le bouton et le conteneur principal existent
    if (!revealButton || !messageContainer || !triggerContainer) {
        console.error("ERROR: Crucial HTML elements not found. Check your IDs in index.html.");
        return; // Arrête l'exécution si les éléments de base manquent
    }

    // 3. Fonction pour activer l'Aurore
    function activateAuroraEffect() {
        // --- 3.1. DÉMARRER L'ANIMATION DU MESSAGE ---
        messageContainer.classList.add('show');
        
        // --- 3.2. MASQUER LE BOUTON ---
        // Utilise une transition pour le faire disparaître en douceur
        triggerContainer.style.transition = 'opacity 0.5s ease-out';
        triggerContainer.style.opacity = '0';
        
        // Cache complètement le conteneur après la transition
        setTimeout(() => {
            triggerContainer.classList.add('hidden');
        }, 500); 

        // --- 3.3. DÉMARRER L'AUDIO ---
        if (backgroundAudio) {
            backgroundAudio.volume = 0.3; // Volume doux (30%)
            // Démarre la lecture (nécessite une interaction utilisateur préalable, fournie par le clic)
            backgroundAudio.play().catch(error => {
                console.warn("Could not start audio playback:", error);
            });
        }
    }

    // 4. Attache l'écouteur d'événement au clic du bouton
    revealButton.addEventListener('click', activateAuroraEffect);
});