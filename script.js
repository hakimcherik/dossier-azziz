// Filtres pour les produits
document.querySelectorAll(".filtre-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    // Désactiver tous les boutons
    document
      .querySelectorAll(".filtre-btn")
      .forEach((b) => b.classList.remove("active"));
    // Activer le bouton cliqué
    btn.classList.add("active");

    // Filtrer les produits
    const categorie = btn.getAttribute("data-categorie");
    document.querySelectorAll(".produit").forEach((produit) => {
      if (
        categorie === "toutes" ||
        produit.getAttribute("data-categorie") === categorie
      ) {
        produit.style.display = "block";
      } else {
        produit.style.display = "none";
      }
    });
  });
});

// Animation au défilement pour la barre de navigation
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.2)";
  } else {
    header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
  }
});

// Menu burger pour mobile (optionnel)
document.addEventListener("DOMContentLoaded", () => {
  // Code pour un menu burger ici si nécessaire
});
