function increment(bouton) {
  const nombre = bouton.closest(".amount-square").querySelector(".amount-number");

  let quantite = Number(nombre.textContent);
  quantite = quantite + 1;
  nombre.textContent = quantite;

  const article = bouton.closest(".article");
  const prixUnitaire = Number(article.dataset.prix);
  const prixLigne = prixUnitaire * quantite;
  article.querySelector(".article-price").textContent = prixLigne.toFixed(2).replace(".", ",") + " €";
  calculerTotal();
}

function decrement(bouton) {
  const nombre = bouton.closest(".amount-square").querySelector(".amount-number");

  let quantite = Number(nombre.textContent);
  if (quantite > 1) {
    quantite = quantite - 1;
  }
  nombre.textContent = quantite;

  const article = bouton.closest(".article");
  const prixUnitaire = Number(article.dataset.prix);
  const prixLigne = prixUnitaire * quantite;
  article.querySelector(".article-price").textContent = prixLigne.toFixed(2).replace(".", ",") + " €";
  calculerTotal();

}


function supprimer(bouton) {
  bouton.closest(".article").remove();
  calculerTotal();
}




function calculerTotal() {
  let total = 0;
  const articles = document.querySelectorAll(".article");
  for (const article of articles) {
    const prix = Number(article.dataset.prix);
    const quantite = Number(article.querySelector(".amount-number").textContent);
    total = total + prix * quantite;
  }
  total = total + 5.99;
  document.querySelector(".recap-price").textContent = "Prix Total : " + total.toFixed(2).replace(".", ",") + " €";
}
function lirePanier() {
  return JSON.parse(localStorage.getItem("panier")) || [];
}

function sauvegarderPanier(panier) {
  localStorage.setItem("panier", JSON.stringify(panier));
}

function formaterPrix(nombre) {
  return nombre.toFixed(2).replace(".", ",") + " €";
}

// Construit les articles à partir du localStorage
function afficherPanier() {
  const liste = document.querySelector(".panier-liste");
  const panier = lirePanier();
  let html = "";

  for (const produit of panier) {
    html += `
      <div class="article" data-id="${produit.id}" data-prix="${produit.prix}">
        <div class="article-img">
          <img src="${produit.image}" alt="${produit.nom}">
        </div>
        <div class="article-infos">
          <div class="article-title">${produit.nom}</div>
          <div class="article-price">${formaterPrix(produit.prix * produit.quantite)}</div>
        </div>
        <div class="article-amount">
          <p>Quantité</p>
          <div class="amount-square">
            <button class="amount-less" onclick="decrement(this)">-</button>
            <div class="amount-number">${produit.quantite}</div>
            <button class="amount-more" onclick="increment(this)">+</button>
          </div>
        </div>
        <button class="trash-icon" onclick="supprimer(this)">
          <ion-icon name="trash-outline"></ion-icon>
        </button>
      </div>`;
  }

  if (panier.length === 0) {
    html = "<p>Votre panier est vide.</p>";
  }

  liste.innerHTML = html;
  calculerTotal();
}

// Met à jour la quantité d'un article dans le localStorage et à l'écran
function changerQuantite(bouton, nouvelleQuantite) {
  const article = bouton.closest(".article");
  const id = article.dataset.id;
  const prixUnitaire = Number(article.dataset.prix);

  article.querySelector(".amount-number").textContent = nouvelleQuantite;
  article.querySelector(".article-price").textContent = formaterPrix(prixUnitaire * nouvelleQuantite);

  const panier = lirePanier();
  const produit = panier.find(function (p) { return p.id === id; });
  produit.quantite = nouvelleQuantite;
  sauvegarderPanier(panier);

  calculerTotal();
}

function increment(bouton) {
  const quantite = Number(bouton.closest(".amount-square").querySelector(".amount-number").textContent);
  changerQuantite(bouton, quantite + 1);
}

function decrement(bouton) {
  const quantite = Number(bouton.closest(".amount-square").querySelector(".amount-number").textContent);
  if (quantite > 1) {
    changerQuantite(bouton, quantite - 1);
  }
}

function supprimer(bouton) {
  const id = bouton.closest(".article").dataset.id;
  const panier = lirePanier().filter(function (p) { return p.id !== id; });
  sauvegarderPanier(panier);
  afficherPanier();
}

function calculerTotal() {
  const panier = lirePanier();
  let total = 0;
  let nbArticles = 0;

  for (const produit of panier) {
    total = total + produit.prix * produit.quantite;
    nbArticles = nbArticles + produit.quantite;
  }

  if (panier.length > 0) {
    total = total + 5.99; // frais de livraison
  }

  document.querySelector(".recap-price").textContent = "Prix Total : " + formaterPrix(total);
  document.querySelector(".tag-panier").textContent = "Mon panier (" + nbArticles + " articles)";
  document.querySelector(".pay-count").textContent = "(" + nbArticles + " articles)";
}

afficherPanier();