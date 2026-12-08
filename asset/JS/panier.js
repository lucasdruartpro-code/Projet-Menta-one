function increment(bouton) {
  let nombre = bouton.closest(".amount-square").querySelector(".amount-number");

  let quantite = Number(nombre.textContent);
  quantite = quantite + 1;
  nombre.textContent = quantite;
}


function decrement(bouton) {
  let nombre = bouton.closest(".amount-square").querySelector(".amount-number");

  let quantite = Number(nombre.textContent);
  if (quantite > 1) {
    quantite = quantite - 1;
  }
  nombre.textContent = quantite;
}


function supprimer(bouton) {
  bouton.closest(".article").remove();
}
