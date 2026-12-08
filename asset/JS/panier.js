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
  const prixLigne= prixUnitaire * quantite;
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