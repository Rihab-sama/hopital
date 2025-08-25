// Script pour filtrer les services par catégorie
document.addEventListener('DOMContentLoaded', function () {
    // Sélectionner tous les boutons de catégorie et les services
    const categoryButtons = document.querySelectorAll('.category-btn');
    const serviceCards = document.querySelectorAll('.service-card');


    // Fonction pour filtrer les services
    function filterServices(category) {
        serviceCards.forEach(card => {
            // Obtenir les catégories auxquelles cette carte appartient
            const cardCategories = card.dataset.categories.split(' ');

            // Réinitialiser l'animation pour permettre la ré-animation
            card.style.animation = 'none';
            card.offsetHeight; // Déclencher le reflow

            // Si "tout" est sélectionné ou que la carte correspond à la catégorie sélectionnée
            if (category === 'all' || cardCategories.includes(category)) {
                card.style.display = 'block';
                // Ajouter un délai aléatoire pour une animation échelonnée
                const delay = Math.random() * 0.3;
                card.style.animation = `fadeIn 0.5s ease-out ${delay}s forwards`;
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Gestionnaire d'événements pour les boutons de catégorie
    categoryButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Retirer la classe active de tous les boutons
            categoryButtons.forEach(btn => btn.classList.remove('active'));

            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');

            // Filtrer les services
            const category = this.getAttribute('data-category');
            filterServices(category);
        });
    });

    // Déclencher le filtre "Tous" par défaut
    filterServices('all');

    // Ajouter un effet sonore subtil au clic (optionnel)
    categoryButtons.forEach(button => {
        button.addEventListener('mousedown', function () {
            this.style.transform = 'scale(0.95)';
        });

        button.addEventListener('mouseup', function () {
            this.style.transform = 'scale(1)';
        });

        button.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1)';
        });
    });
});
