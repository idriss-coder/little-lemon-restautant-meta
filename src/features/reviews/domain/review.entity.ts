export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}

export const mockReviews: Review[] = [
  {
    id: "1",
    author: "Mary Johnson",
    rating: 5,
    comment:
      "An exceptional culinary experience! The Mediterranean flavors are authentic and the service is impeccable. I highly recommend the bruschetta.",
    date: "2024-12-15",
  },
  {
    id: "2",
    author: "John Smith",
    rating: 5,
    comment:
      "The best Greek restaurant in Chicago! The atmosphere is warm and the Greek salad is simply divine. We will definitely come back.",
    date: "2024-12-10",
  },
  {
    id: "3",
    author: "Sarah Williams",
    rating: 4,
    comment:
      "Great value for money. The lemon dessert is a real delight. The staff is welcoming and the portions are generous.",
    date: "2024-12-05",
  },
  {
    id: "4",
    author: "Thomas Brown",
    rating: 5,
    comment:
      "A little corner of the Mediterranean in Chicago! Mario and Adrian have created a unique place where you feel like family. A must visit!",
    date: "2024-11-28",
  },
];

