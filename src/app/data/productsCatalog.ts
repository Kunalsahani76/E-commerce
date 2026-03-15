import { refurbishedProducts } from './refurbishedProducts';

export type CatalogProduct = {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  label: string;
  sourcePath: string;
  keywords: string[];
};

const featuredProducts: CatalogProduct[] = [
  {
    id: 'featured-1',
    name: 'Samsung French Door Refrigerator',
    price: 1299.99,
    originalPrice: 1599.99,
    image:
      'https://images.unsplash.com/photo-1758488438758-5e2eedf769ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwYXBwbGlhbmNlcyUyMHJlZnJpZ2VyYXRvcnxlbnwxfHx8fDE3NzE3NDYzNjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    label: 'Featured Product',
    sourcePath: '/',
    keywords: ['samsung', 'fridge', 'refrigerator', 'kitchen'],
  },
  {
    id: 'featured-2',
    name: 'LG Front Load Washing Machine',
    price: 799.99,
    originalPrice: 999.99,
    image:
      'https://images.unsplash.com/photo-1624381987697-3f93d65ddeea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXNoaW5nJTIwbWFjaGluZSUyMGxhdW5kcnl8ZW58MXx8fHwxNzcxNjgxMDI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    label: 'Featured Product',
    sourcePath: '/',
    keywords: ['lg', 'washing machine', 'washer', 'laundry'],
  },
  {
    id: 'featured-3',
    name: 'Daikin 1.5 Ton Split AC',
    price: 649.99,
    originalPrice: 899.99,
    image:
      'https://images.unsplash.com/photo-1698479603408-1a66a6d9e80f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25lciUyMGh2YWN8ZW58MXx8fHwxNzcxNzQ2MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    label: 'Featured Product',
    sourcePath: '/',
    keywords: ['daikin', 'ac', 'air conditioner', 'split ac'],
  },
  {
    id: 'featured-4',
    name: 'Samsung 55" 4K Smart TV',
    price: 549.99,
    originalPrice: 799.99,
    image:
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHRlbGV2aXNpb24lMjBzY3JlZW58ZW58MXx8fHwxNzcxNzQ2MzY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    label: 'Featured Product',
    sourcePath: '/',
    keywords: ['tv', 'smart tv', '4k', 'samsung television'],
  },
  {
    id: 'featured-5',
    name: 'Panasonic Microwave Oven',
    price: 189.99,
    originalPrice: 249.99,
    image:
      'https://images.unsplash.com/photo-1587892106866-e6b362b35449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb3dhdmUlMjBvdmVuJTIwYXBwbGlhbmNlfGVufDF8fHx8MTc3MTc0NjM2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    label: 'Featured Product',
    sourcePath: '/',
    keywords: ['microwave', 'oven', 'panasonic', 'kitchen appliance'],
  },
  {
    id: 'featured-6',
    name: 'Dyson Cordless Vacuum Cleaner',
    price: 449.99,
    originalPrice: 599.99,
    image:
      'https://images.unsplash.com/photo-1647940990395-967898eb0d65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YWN1dW0lMjBjbGVhbmVyJTIwbW9kZXJufGVufDF8fHx8MTc3MTc0NjM2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    label: 'Featured Product',
    sourcePath: '/',
    keywords: ['dyson', 'vacuum', 'cleaner', 'cordless'],
  },
  {
    id: 'featured-7',
    name: 'Dell XPS 15 Laptop',
    price: 1499.99,
    originalPrice: 1899.99,
    image:
      'https://images.unsplash.com/photo-1729496281796-8a86a171939b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMGVsZWN0cm9uaWNzfGVufDF8fHx8MTc3MTY5MzQzMXww&ixlib=rb-4.1.0&q=80&w=1080',
    label: 'Featured Product',
    sourcePath: '/',
    keywords: ['laptop', 'computer', 'dell', 'xps'],
  },
  {
    id: 'featured-8',
    name: 'Nespresso Coffee Maker',
    price: 299.99,
    originalPrice: 399.99,
    image:
      'https://images.unsplash.com/photo-1608354580875-30bd4168b351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtYWtlciUyMG1hY2hpbmV8ZW58MXx8fHwxNzcxNjg4MjM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    label: 'Featured Product',
    sourcePath: '/',
    keywords: ['coffee maker', 'nespresso', 'coffee machine'],
  },
];

const refurbishedCatalogProducts: CatalogProduct[] = refurbishedProducts.map((product) => ({
  id: `refurbished-${product.id}`,
  name: product.name,
  image: product.image,
  price: product.price,
  originalPrice: product.originalPrice,
  label: product.condition,
  sourcePath: '/refurbished-products',
  keywords: [product.name.toLowerCase(), 'refurbished', 'appliance'],
}));

export const catalogProducts: CatalogProduct[] = [...featuredProducts, ...refurbishedCatalogProducts];

export function searchCatalogProducts(query: string): CatalogProduct[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return [];
  }

  const terms = normalizedQuery.split(/\s+/).filter(Boolean);

  return catalogProducts.filter((product) => {
    const searchableText = `${product.name} ${product.keywords.join(' ')}`.toLowerCase();
    return terms.every((term) => searchableText.includes(term));
  });
}
