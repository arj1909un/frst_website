export const categories = [
  { slug: 'donuts', name: 'Donuts' },
  { slug: 'cakes', name: 'Cakes' },
  { slug: 'cookies', name: 'Cookies' },
  { slug: 'tea-time-cakes', name: 'Tea time Cakes' },
  { slug: 'cake-jars', name: 'Cake Jars' },
  { slug: 'muffins', name: 'Muffins' },
  { slug: 'brownies', name: 'Brownies' }
] as const;

export type Category = (typeof categories)[number];

export interface Product {
  id: string;
  name: string;
  category: Category['slug'];
  image: string;
  price: number; // Whole rupees
  customisable?: boolean;
  note?: string;
  categoryNote?: string;
}

export const products: readonly Product[] = [
  {
    id: 'vanilla', name: 'Classic Vanilla Cake', category: 'cakes',
    image: 'assets/images/cakes/download (2).jpeg', price: 599, customisable: true
  },
  {
    id: 'black-forest', name: 'Black Forest Cake', category: 'cakes',
    image: 'assets/images/cakes/download (5).jpeg', price: 599, customisable: true
  },
  {
    id: 'fruit', name: 'Fruit Cake', category: 'cakes',
    image: 'assets/images/cakes/download (4).jpeg', price: 699, customisable: true
  },
  {
    id: 'red-velvet', name: 'Red Velvet', category: 'cakes',
    image: 'assets/images/pastries/download (3).jpeg', price: 749, customisable: true,
    note: 'With Cream Cheese frosting'
  },
  {
    id: 'choco-chip', name: 'Choco Chip Cookies', category: 'cookies',
    image: 'assets/images/cookies/download.jpeg', price: 199
  },
  {
    id: 'dink', name: 'Dink Cookies', category: 'cookies',
    image: 'assets/images/cookies/istockphoto-923305170-612x612.jpg', price: 149,
    categoryNote: 'Sugar Free'
  },
  {
    id: 'coconut', name: 'Coconut Cookies', category: 'cookies',
    image: 'assets/images/cookies/download (1).jpeg', price: 179,
    note: 'With Desiccated Coconut'
  }
];
