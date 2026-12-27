export const categories = [
  { slug: 'donuts', name: 'Donuts' },
  { slug: 'cakes', name: 'Cakes' },
  { slug: 'cookies', name: 'Cookies' },
  { slug: 'tea-time-cakes', name: 'Tea-Time Cakes' },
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
  sample?: boolean;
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
  },
  // Proposed additions for preview. Confirm names, prices and photos with the bakery.
  sample('strawberry', 'donuts', 'Strawberry Sprinkle', 99, 'Strawberry glaze and a shower of rainbow sprinkles.'),
  sample('chocolate-glaze', 'donuts', 'Chocolate Glaze', 109, 'A dark chocolate glaze with a smooth chocolate drizzle.'),
  sample('cinnamon', 'donuts', 'Cinnamon Sugar', 89, 'A light ring tossed in cinnamon sugar.'),
  sample('brownie', 'brownies', 'Fudge Brownie', 129, 'A crinkled top and a dense dark chocolate centre.'),
  sample('walnut-brownie', 'brownies', 'Walnut Brownie', 149, 'Toasted walnuts folded through chocolate brownie batter.'),
  sample('lemon', 'tea-time-cakes', 'Lemon Drizzle Loaf', 349, 'A soft lemon loaf with a tangy citrus glaze.'),
  sample('banana', 'tea-time-cakes', 'Banana Walnut Loaf', 379, 'Ripe bananas, toasted walnuts and a tender crumb.'),
  sample('blueberry', 'muffins', 'Blueberry Crumble Muffin', 119, 'Blueberries tucked under a buttery crumble topping.'),
  sample('chocolate-muffin', 'muffins', 'Chocolate Chunk Muffin', 119, 'Cocoa muffin with pockets of melted chocolate.'),
  sample('chocolate-jar', 'cake-jars', 'Chocolate Truffle Jar', 199, 'Layers of cocoa cake and silky chocolate ganache.'),
  sample('blueberry-jar', 'cake-jars', 'Blueberry Cheesecake Jar', 219, 'A biscuit base, cheesecake cream and blueberry compote.')
];

function sample(id: string, category: Category['slug'], name: string, price: number, note: string): Product {
  return { id, category, name, price, note, image: 'assets/bakery/' + id + '.webp', sample: true };
}
