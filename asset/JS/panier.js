function lirePanier() {
  return JSON.parse(localStorage.getItem("panier")) || [];
}

function sauvegarderPanier(panier) {
  localStorage.setItem("panier", JSON.stringify(panier));
}

function formaterPrix(nombre) {
  return nombre.toFixed(2).replace(".", ",") + " €";
}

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
          <div class="article-title geist">${produit.nom}</div>
          <div class="article-price geist">${formaterPrix(produit.prix * produit.quantite)}</div>
        </div>
        <div class="article-amount">
          <p class="geist">Quantité</p>
          <div class="amount-square">
            <button class="amount-less geist" onclick="decrement(this)">-</button>
            <div class="amount-number geist">${produit.quantite}</div>
            <button class="amount-more geist" onclick="increment(this)">+</button>
          </div>
        </div>
        <button class="trash-icon hover-outline" onclick="supprimer(this)">
          <ion-icon name="trash-outline"></ion-icon>
        </button>
      </div>`;
  }

  if (panier.length === 0) {
    html = "<p class=\"geist\">Votre panier est vide.</p>";
  }

  liste.innerHTML = html;
  calculerTotal();
}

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
    total = total + 5.99;
  }

  document.querySelector(".recap-price").textContent = "Prix Total : " + formaterPrix(total);
  document.querySelector(".pay-count").textContent = "(" + nbArticles + " articles)";
}

afficherPanier();