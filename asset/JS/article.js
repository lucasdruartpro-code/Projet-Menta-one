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

const boutonsAjout = document.querySelectorAll('.ajout-panier-button');

boutonsAjout.forEach(function (bouton) {
    bouton.addEventListener('click', function () {
        const carte = bouton.closest('.carte-article');
        const id = bouton.dataset.id;

        
        const produit = {
            id: id,
            nom: carte.querySelector('.name').textContent,
            prix: Number(carte.querySelector('.number').textContent.replace('€', '').replace(',', '.').trim()),
            
            image: carte.querySelector('.article-image').getAttribute('src').replace('asset/', ''),
            quantite: 1
        };

        
        const panier = JSON.parse(localStorage.getItem('panier')) || [];

       
        const existant = panier.find(function (p) { return p.id === id; });
        if (existant) {
            existant.quantite = existant.quantite + 1;
        } else {
            panier.push(produit);
        }

        localStorage.setItem('panier', JSON.stringify(panier));

        
        const ancienTexte = bouton.innerHTML;
        bouton.textContent = 'Ajouté ✓';
        setTimeout(function () { bouton.innerHTML = ancienTexte; }, 1000);
    });
});