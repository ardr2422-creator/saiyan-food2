/* ==========================================================================
   SAIYAN FOOD — DONNÉES DU SITE
   C'est le SEUL fichier à modifier pour changer le menu, les prix ou les infos.
   Sur GitHub : ouvre ce fichier, clique sur le crayon ✏️, modifie, puis "Commit changes".
   Règles : garde les guillemets "..." autour des textes, et un point pour les prix (9.90).
   ========================================================================== */

window.SITE = {

  // Tant que le restaurant n'a pas validé le site, laisse true :
  // un bandeau "maquette" s'affiche et aucune commande n'est réellement envoyée.
  demo: true,

  infos: {
    adresse: "238 Route d'Enghien",
    ville: "95100 Argenteuil",
    telephone: "",              // ex : "01 23 45 67 89" (laisser vide pour masquer)
    instagram: "",              // ex : "https://www.instagram.com/nom_du_compte"
    avisGoogle: "https://www.google.com/maps/search/?api=1&query=Saiyan+Food+238+Route+d'Enghien+Argenteuil",
  },

  livraison: {
    frais: 0,                   // frais de livraison en euros (à définir)
    minimum: 0,                 // minimum de commande en euros (à définir)
  },

  // Horaires : "fermeture" plus petite que "ouverture" = ferme après minuit.
  horaires: [
    { jour: "Lundi",    ouverture: "18:30", fermeture: "04:00" },
    { jour: "Mardi",    ouverture: "18:30", fermeture: "04:00" },
    { jour: "Mercredi", ouverture: "18:30", fermeture: "04:00" },
    { jour: "Jeudi",    ouverture: "18:30", fermeture: "04:00" },
    { jour: "Vendredi", ouverture: "17:30", fermeture: "04:00" },
    { jour: "Samedi",   ouverture: "18:30", fermeture: "04:00" },
    { jour: "Dimanche", ouverture: "18:30", fermeture: "04:00" },
  ],

  // Options de personnalisation réutilisables (prix = supplément en euros)
  options: {
    burger: [
      { nom: "Sauce", type: "choix", choix: ["Sauce maison", "Barbecue", "Samouraï", "Algérienne", "Mayo", "Ketchup"] },
      { nom: "Suppléments", type: "plusieurs", choix: [["Cheddar", 1], ["Bacon de bœuf", 1.5], ["Œuf", 1], ["Steak en plus", 3]] },
      { nom: "Retirer", type: "plusieurs", choix: [["Sans oignon", 0], ["Sans salade", 0], ["Sans tomate", 0]] },
    ],
    sushi: [
      { nom: "Sauce", type: "choix", choix: ["Sucrée", "Salée", "Spicy mayo", "Sans sauce"] },
      { nom: "Extras", type: "plusieurs", choix: [["Gingembre", 0], ["Wasabi", 0], ["Baguettes", 0]] },
    ],
    bowl: [
      { nom: "Base", type: "choix", choix: ["Riz vinaigré", "Nouilles", "Salade"] },
      { nom: "Suppléments", type: "plusieurs", choix: [["Avocat", 1.5], ["Cheese", 1], ["Œuf mollet", 1]] },
    ],
  },

  // MENU D'EXEMPLE — à remplacer par les vrais plats et prix.
  // e = emoji (remplaçable plus tard par une photo), opt = options ci-dessus, badge/type = étiquette.
  menu: {
    "Burgers": [
      { id: "b1", e: "🍔", nom: "Burger Signature", desc: "Double steak, cheddar fondu, oignons caramélisés, sauce maison.", prix: 14.90, opt: "burger", badge: "Best-seller", type: "hot" },
      { id: "b2", e: "🍔", nom: "Burger Explosion", desc: "Triple steak, triple cheddar, bacon de bœuf, sauce barbecue.", prix: 18.90, opt: "burger", badge: "XXL" },
      { id: "b3", e: "🍗", nom: "Crispy Chicken", desc: "Poulet pané croustillant, salade, tomate, mayo épicée.", prix: 14.50, opt: "burger" },
      { id: "b4", e: "🔥", nom: "Burger Spicy", desc: "Steak, cheddar, jalapeños, oignons frits, sauce piquante.", prix: 15.90, opt: "burger", badge: "Épicé", type: "hot" },
      { id: "b5", e: "🌱", nom: "Burger Veggie", desc: "Galette végétale, avocat, roquette, sauce yaourt-herbes.", prix: 14.00, opt: "burger", badge: "Végé", type: "veg" },
    ],
    "Sushi & Rolls": [
      { id: "s1", e: "🍣", nom: "Crunchy Roll Saumon", desc: "8 pièces, saumon, avocat, cheese, oignons frits croustillants.", prix: 11.90, opt: "sushi", badge: "Best-seller", type: "hot" },
      { id: "s2", e: "🍣", nom: "Crunchy Roll Poulet", desc: "8 pièces, poulet pané, cheese, sauce teriyaki.", prix: 10.90, opt: "sushi" },
      { id: "s3", e: "🍱", nom: "California Saumon Avocat", desc: "8 pièces, saumon, avocat, sésame.", prix: 9.90, opt: "sushi" },
      { id: "s4", e: "🍙", nom: "Plateau Mix 24 pièces", desc: "Crunchy rolls, california et makis assortis.", prix: 24.90, opt: "sushi", badge: "À partager" },
      { id: "s5", e: "🥒", nom: "California Veggie", desc: "8 pièces, concombre, avocat, cheese.", prix: 8.90, opt: "sushi", badge: "Végé", type: "veg" },
    ],
    "Bowls & Wok": [
      { id: "w1", e: "🥗", nom: "Poké Bowl Saumon", desc: "Saumon, avocat, edamame, mangue, sauce sésame.", prix: 13.90, opt: "bowl" },
      { id: "w2", e: "🍜", nom: "Pad Thaï Poulet", desc: "Nouilles sautées, poulet, cacahuètes, citron vert.", prix: 13.50 },
      { id: "w3", e: "🥡", nom: "Bowl Crispy Chicken", desc: "Tenders, riz, crudités, sauce sweet chili.", prix: 12.90, opt: "bowl" },
    ],
    "Accompagnements": [
      { id: "a1", e: "🍟", nom: "Frites maison", desc: "Coupées sur place, double cuisson.", prix: 3.50 },
      { id: "a2", e: "🧀", nom: "Frites cheddar", desc: "Frites maison nappées de cheddar fondu.", prix: 4.90 },
      { id: "a3", e: "🍗", nom: "Tenders x5", desc: "Tenders croustillants + 1 sauce.", prix: 6.90 },
      { id: "a4", e: "🥟", nom: "Gyozas x5", desc: "Raviolis grillés poulet-légumes.", prix: 5.90 },
    ],
    "Boissons": [
      { id: "d1", e: "🥤", nom: "Soda 33cl", desc: "Au choix selon disponibilité.", prix: 2.50 },
      { id: "d2", e: "🧋", nom: "Thé glacé maison", desc: "Pêche ou fruits rouges.", prix: 3.50 },
      { id: "d3", e: "💧", nom: "Eau 50cl", desc: "Plate ou gazeuse.", prix: 1.50 },
    ],
    "Desserts": [
      { id: "z1", e: "🍡", nom: "Mochis x2", desc: "Vanille, mangue ou chocolat.", prix: 4.50 },
      { id: "z2", e: "🍨", nom: "Milkshake", desc: "Vanille, chocolat ou Oreo.", prix: 5.50, badge: "Nouveau" },
      { id: "z3", e: "🍪", nom: "Cookie géant", desc: "Pépites de chocolat, cœur fondant.", prix: 3.50 },
    ],
  },

  // FORMULES D'EXEMPLE
  formules: [
    { id: "f1", niveau: "NIVEAU 1", nom: "Menu Burger", contenu: ["1 burger au choix", "Frites maison", "Boisson 33cl"], prix: 18.90 },
    { id: "f2", niveau: "NIVEAU 2", nom: "Menu Fusion", contenu: ["1 burger au choix", "1 crunchy roll (8 pièces)", "Frites maison", "Boisson 33cl"], prix: 27.90, top: true },
    { id: "f3", niveau: "NIVEAU 3", nom: "Menu Sushi", contenu: ["2 rolls au choix (16 pièces)", "Gyozas x5", "Boisson 33cl"], prix: 24.90 },
  ],
};
