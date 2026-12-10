const articles = [
  {
    fournisseur: "Josa",
    identifiantFournisseur: "1458976A",
    identifiantInterne: "122458",
    designationFournisseur: "Etiquette B417 blanche 40x40",
    designationInterne: "Etiquette Blanche 40x40",
    unite: "Rouleau",
    uniteParColis: 10,
    contenuParUnite: 2000,
    prixUnitaire: 10,
    seuilSecurite: 20000,
    quantiteEnStock: 35,
  },
  {
    fournisseur: "Ameri",
    identifiantFournisseur: "34577KC",
    identifiantInterne: "122889",
    designationFournisseur: "Carton blanc 20*15*10",
    designationInterne: "Petit carton blanc 20*15*10",
    unite: "Carton",
    uniteParColis: 10,
    contenuParUnite: 1,
    prixUnitaire: 0.4,
    seuilSecurite: 35000,
    quantiteEnStock: 12620,
  },
  {
    fournisseur: "Soluplastique",
    identifiantFournisseur: "10258766",
    identifiantInterne: "122089",
    designationFournisseur: "Film étirable transparent 500 mètres 23 micron",
    designationInterne: "Film étirable transparent 500 mètres",
    unite: "Bobine",
    uniteParColis: 50,
    contenuParUnite: 1,
    prixUnitaire: 12,
    seuilSecurite: 30,
    quantiteEnStock: 12,
  },
  {
    fournisseur: "Barqplus",
    identifiantFournisseur: "1AB416",
    identifiantInterne: "122018",
    designationFournisseur: "Barquette blanche 27*17*4",
    designationInterne: "Grande barquette blanche 27*17*4",
    unite: "Barquette",
    uniteParColis: 120,
    contenuParUnite: 1,
    prixUnitaire: 0.12,
    seuilSecurite: 60000,
    quantiteEnStock: 78000,
  },
  {
    fournisseur: "SuperNet",
    identifiantFournisseur: "4857632KI23",
    identifiantInterne: "122001",
    designationFournisseur: "Papier Absorbant 100 feuilles",
    designationInterne: "Papier Absorbant 100 feuilles",
    unite: "Rouleau",
    uniteParColis: 10,
    contenuParUnite: 1,
    prixUnitaire: 0.12,
    seuilSecurite: 30,
    quantiteEnStock: 76,
  },
];

function afficheArticle(articles) {
  for (let i = 0; i < articles.length; i++) {
    console.log(
      articles[i].designationInterne +
        ":" +
        articles[i].quantiteEnStock +
        " " +
        articles[i].unite,
    );
  }
}
afficheArticle(articles);

function calculValeurStock(articles) {
  let total = 0;
  for (let i = 0; i < articles.length; i++) {
    total = total + articles[i].quantiteEnStock * articles[i].prixUnitaire;
  }
  return total;
}
console.log("Valeur totale du stock :" + calculValeurStock(articles) + "€");

function commandeUrgente(articles) {
  for (let i = 0; i < articles.length; i++) {
    const seuilEnUnite= articles[i].seuilSecurite/articles[i].contenuParUnite;
   if (articles[i].quantiteEnStock <= seuilEnUnite) {
  console.log("COMMANDE URGENTE : " + articles[i].designationInterne);
} else {
  console.log("EN STOCK : " + articles[i].designationInterne);
}
  }
}
  commandeUrgente(articles);
