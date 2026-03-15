export type RefurbishedProduct = {
  id: number;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  condition: string;
};

export const refurbishedProducts: RefurbishedProduct[] = [
  {
    id: 1,
    name: 'Refrigerators',
    image:
      'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=1200&q=80',
    price: 749.99,
    originalPrice: 999.99,
    condition: 'Certified Refurbished',
  },
  {
    id: 2,
    name: 'Washing Machines',
    image:
      'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1200&q=80',
    price: 499.99,
    originalPrice: 699.99,
    condition: 'Like New',
  },
  {
    id: 3,
    name: 'Air Conditioners',
    image:
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
    price: 429.99,
    originalPrice: 629.99,
    condition: 'Certified Refurbished',
  },
  {
    id: 4,
    name: 'Air Fryers',
    image:
      'https://images.unsplash.com/photo-1585515656973-6e8f0f4b3f9f?auto=format&fit=crop&w=1200&q=80',
    price: 89.99,
    originalPrice: 139.99,
    condition: 'Tested & Sanitized',
  },
  {
    id: 5,
    name: 'Vacuum Cleaners',
    image:
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=1200&q=80',
    price: 189.99,
    originalPrice: 279.99,
    condition: 'Like New',
  },
  {
    id: 6,
    name: 'Water Purifiers',
    image:
      'https://images.unsplash.com/photo-1510552776732-7197882d4ea0?auto=format&fit=crop&w=1200&q=80',
    price: 159.99,
    originalPrice: 239.99,
    condition: 'Certified Refurbished',
  },
  {
    id: 7,
    name: 'Mixer Grinders/Blenders',
    image:
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=1200&q=80',
    price: 69.99,
    originalPrice: 109.99,
    condition: 'Tested & Sanitized',
  },
  {
    id: 8,
    name: 'Iron',
    image:
      'https://images.unsplash.com/photo-1616627453527-6fe702b3cd2b?auto=format&fit=crop&w=1200&q=80',
    price: 39.99,
    originalPrice: 69.99,
    condition: 'Like New',
  },
  {
    id: 9,
    name: 'Air Coolers',
    image:
      'https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&w=1200&q=80',
    price: 219.99,
    originalPrice: 319.99,
    condition: 'Certified Refurbished',
  },
];
