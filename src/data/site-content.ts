export type Dish = {
  category: "Antipasti" | "Primi piatti" | "Secondi" | "Specialita" | "Dolci";
  name: string;
  description: string;
  price: string;
  image: string;
};

export type Review = {
  name: string;
  rating: number;
  quote: string;
  source: "google" | "thefork";
};

export const dishCards: Dish[] = [
  {
    category: "Antipasti",
    name: "Tagliere del Contadino",
    description:
      "Salumi artigianali, formaggi locali e confetture stagionali.",
    price: "16 EUR",
    image:
      "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Primi piatti",
    name: "Tagliatelle al Ragù Bianco",
    description:
      "Pasta fresca fatta in casa con ragù di cortile e rosmarino.",
    price: "15 EUR",
    image:
      "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Secondi",
    name: "Filetto di Branzino al Forno",
    description: "Pesce fresco del giorno, patate novelle e olive taggiasche.",
    price: "22 EUR",
    image:
      "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Specialita",
    name: "Piatto al Tartufo Bastian Contrario",
    description:
      "Tagliolini freschi con tartufo di stagione e burro montato.",
    price: "13 EUR",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Dolci",
    name: "Tiramisù della Casa",
    description: "Crema al mascarpone, caffè espresso e cacao amaro.",
    price: "7 EUR",
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80",
  },
];

export const galleryImages: string[] = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80",
];

export const events = [
  {
    title: "Menu di Primavera",
    description:
      "Nuovi piatti stagionali con verdure locali, erbe aromatiche e pasta fresca.",
  },
  {
    title: "Degustazione Vini del Territorio",
    description:
      "Percorso guidato con 5 calici in abbinamento ai nostri antipasti.",
  },
  {
    title: "Eventi Privati",
    description:
      "Sale riservate per compleanni, cene aziendali e ricorrenze speciali.",
  },
];

export const reviews: Review[] = [
  {
    name: "Martina R.",
    rating: 5,
    quote:
      "Atmosfera calda, servizio attento e una delle migliori paste fresche della zona.",
    source: "google",
  },
  {
    name: "Giovanni T.",
    rating: 5,
    quote:
      "Ingredienti eccellenti e piatti al tartufo davvero memorabili. Torneremo presto.",
    source: "thefork",
  },
  {
    name: "Elisa C.",
    rating: 5,
    quote:
      "Locale autentico, ideale per una cena in famiglia o una serata romantica.",
    source: "google",
  },
  {
    name: "Luca P.",
    rating: 5,
    quote:
      "Cucina toscana ben curata, porzioni generose e ottimo rapporto qualita-prezzo.",
    source: "thefork",
  },
  {
    name: "Francesca M.",
    rating: 4,
    quote:
      "Ambiente particolare nel centro di Lucca, personale cordiale e servizio rapido.",
    source: "google",
  },
  {
    name: "Sara D.",
    rating: 5,
    quote:
      "Prenotato su TheFork, esperienza ottima: menu ricco e specialita al tartufo consigliate.",
    source: "thefork",
  },
];

export const openingHours = [
  "Lunedi: 12:00 - 14:30 / 19:00 - 23:00",
  "Martedi: 12:00 - 14:30 / 19:00 - 23:00",
  "Mercoledi: Chiuso",
  "Giovedi: 12:00 - 14:30 / 19:00 - 23:30",
  "Venerdi: 12:00 - 14:30 / 19:00 - 23:30",
  "Sabato: 12:00 - 15:00 / 19:00 - 24:00",
  "Domenica: 12:00 - 15:00 / 19:00 - 23:00",
];
