export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image?: string;
  allergens?: string[];
  isVegetarian?: boolean;
  isSpicy?: boolean;
}

export type MenuCategory = "starters" | "mains" | "desserts" | "drinks";

export const MENU_CATEGORIES: { value: MenuCategory; label: string }[] = [
  { value: "starters", label: "Starters" },
  { value: "mains", label: "Main Courses" },
  { value: "desserts", label: "Desserts" },
  { value: "drinks", label: "Drinks" },
];

export const mockMenuItems: MenuItem[] = [
  // Starters
  {
    id: "1",
    name: "Greek Salad",
    description:
      "Crispy romaine lettuce, cucumber, cherry tomatoes, Kalamata olives, red onion and feta, all dressed with our homemade olive oil vinaigrette.",
    price: 12.99,
    category: "starters",
    image: "/images/greek salad.jpg",
    isVegetarian: true,
    allergens: ["dairy"],
  },
  {
    id: "2",
    name: "Bruschetta",
    description:
      "Grilled ciabatta bread topped with marinated fresh tomatoes, garlic, fresh basil and extra virgin olive oil. Sprinkled with parmesan.",
    price: 7.99,
    category: "starters",
    image: "/images/bruchetta.svg",
    isVegetarian: true,
    allergens: ["gluten", "dairy"],
  },
  {
    id: "3",
    name: "Lentil Soup",
    description:
      "Traditional Mediterranean soup with red lentils, carrots, onions and mild spices. Served with warm pita bread.",
    price: 8.99,
    category: "starters",
    isVegetarian: true,
    allergens: ["gluten"],
  },
  {
    id: "4",
    name: "Mixed Mezze",
    description:
      "Assortment of hummus, baba ganoush, tzatziki and falafel. Served with pita bread and crisp vegetables.",
    price: 14.99,
    category: "starters",
    isVegetarian: true,
    allergens: ["gluten", "sesame", "dairy"],
  },

  // Main Courses
  {
    id: "5",
    name: "Mediterranean Chicken",
    description:
      "Grilled chicken breast marinated with Provençal herbs, served with roasted vegetables and lemon pilaf rice.",
    price: 22.99,
    category: "mains",
    allergens: ["gluten"],
  },
  {
    id: "6",
    name: "Moussaka",
    description:
      "Traditional Greek casserole with eggplant, spiced lamb and creamy béchamel sauce. A reinvented classic.",
    price: 19.99,
    category: "mains",
    allergens: ["gluten", "dairy"],
  },
  {
    id: "7",
    name: "Grilled Branzino",
    description:
      "Whole charcoal-grilled sea bass, seasoned with sea salt, lemon and fresh herbs. Served with seasonal vegetables.",
    price: 28.99,
    category: "mains",
    allergens: ["fish"],
  },
  {
    id: "8",
    name: "Mushroom Risotto",
    description:
      "Creamy risotto with wild mushrooms, aged parmesan and black truffle. Finished with beurre monté.",
    price: 21.99,
    category: "mains",
    isVegetarian: true,
    allergens: ["dairy"],
  },
  {
    id: "9",
    name: "Lamb Kebab",
    description:
      "Tender lamb skewers marinated in Middle Eastern spices, served with tabbouleh and tahini sauce.",
    price: 24.99,
    category: "mains",
    isSpicy: true,
    allergens: ["sesame"],
  },

  // Desserts
  {
    id: "10",
    name: "Lemon Cake",
    description:
      "Our signature dessert: moist Sicilian lemon cake, mascarpone glaze and red berry coulis.",
    price: 8.99,
    category: "desserts",
    image: "/images/lemon dessert.jpg",
    allergens: ["gluten", "dairy", "eggs"],
  },
  {
    id: "11",
    name: "Baklava",
    description:
      "Flaky pastry with walnuts and pistachios, soaked in honey and orange blossom syrup.",
    price: 7.99,
    category: "desserts",
    allergens: ["gluten", "tree nuts"],
  },
  {
    id: "12",
    name: "Tiramisu",
    description:
      "The Italian classic: coffee-soaked ladyfingers, mascarpone cream and cocoa.",
    price: 9.99,
    category: "desserts",
    allergens: ["gluten", "dairy", "eggs"],
  },
  {
    id: "13",
    name: "Homemade Sorbet",
    description:
      "Trio of artisanal sorbets: lemon, raspberry and mango. Refreshing and light.",
    price: 6.99,
    category: "desserts",
    isVegetarian: true,
  },

  // Drinks
  {
    id: "14",
    name: "Homemade Lemonade",
    description:
      "Freshly squeezed lemonade with a hint of mint and honey. Served iced.",
    price: 4.99,
    category: "drinks",
    isVegetarian: true,
  },
  {
    id: "15",
    name: "Mint Tea",
    description:
      "Traditional Moroccan green tea with fresh mint. Served in authentic glassware.",
    price: 3.99,
    category: "drinks",
    isVegetarian: true,
  },
  {
    id: "16",
    name: "Mediterranean Red Wine",
    description:
      "Sommelier's selection: full-bodied red wine with notes of ripe fruit and spices.",
    price: 9.99,
    category: "drinks",
    allergens: ["sulfites"],
  },
  {
    id: "17",
    name: "Greek Coffee",
    description:
      "Traditional Greek coffee prepared in a briki, served with a loukoum.",
    price: 4.49,
    category: "drinks",
    isVegetarian: true,
  },
];

