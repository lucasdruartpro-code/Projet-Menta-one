alert('JS chargé');
const marques = document.querySelectorAll('.marque');
const cartes = document.querySelectorAll('.carte-article');

marques.forEach(function (marque) {

    marque.addEventListener('click', function () {

        marque.classList.toggle('active');

        cartes.forEach(function (carte) {

            const choix = document.querySelectorAll('.marque.active');

            const marqueSelectionnee = carte.dataset.marque;

            let afficher = choix.length === 0;

            choix.forEach(function (bouton) {
                if (bouton.dataset.marque === marqueSelectionnee) {
                    afficher = true;
                }
            });

            carte.classList.toggle('cache', !afficher);

        });

    });

});