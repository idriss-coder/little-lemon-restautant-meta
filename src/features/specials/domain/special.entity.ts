export interface Special {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isWeeklySpecial: boolean;
}

export const mockSpecials: Special[] = [
  {
    id: "1",
    name: "Greek Salad",
    description:
      "The famous Greek salad with crispy romaine lettuce, peppers, olives and our homemade vinaigrette topped with crispy feta.",
    price: 12.99,
    image: "/images/greek salad.jpg",
    category: "Starters",
    isWeeklySpecial: true,
  },
  {
    id: "2",
    name: "Bruschetta",
    description:
      "Our bruschetta is made with grilled bread topped with fresh tomatoes, garlic, olive oil and basil. Perfect to start your meal.",
    price: 7.99,
    image: "/images/bruchetta.svg",
    category: "Starters",
    isWeeklySpecial: true,
  },
  {
    id: "3",
    name: "Lemon Dessert",
    description:
      "A creation by our pastry chef. A moist lemon cake with a light cream and red berry coulis.",
    price: 6.99,
    originalPrice: 8.99,
    image: "/images/lemon dessert.jpg",
    category: "Desserts",
    isWeeklySpecial: true,
  },
];

