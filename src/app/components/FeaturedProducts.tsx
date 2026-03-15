import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useCart } from '../contexts/CartContext';

const products = [
  {
    id: 1,
    name: 'Samsung French Door Refrigerator',
    price: 1299.99,
    originalPrice: 1599.99,
    discount: 19,
    rating: 4.8,
    reviews: 342,
    image: 'https://images.unsplash.com/photo-1758488438758-5e2eedf769ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwYXBwbGlhbmNlcyUyMHJlZnJpZ2VyYXRvcnxlbnwxfHx8fDE3NzE3NDYzNjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tag: 'Best Seller',
    inStock: true
  },
  {
    id: 2,
    name: 'LG Front Load Washing Machine',
    price: 799.99,
    originalPrice: 999.99,
    discount: 20,
    rating: 4.6,
    reviews: 218,
    image: 'https://images.unsplash.com/photo-1624381987697-3f93d65ddeea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXNoaW5nJTIwbWFjaGluZSUyMGxhdW5kcnl8ZW58MXx8fHwxNzcxNjgxMDI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tag: 'Hot Deal',
    inStock: true
  },
  {
    id: 3,
    name: 'Daikin 1.5 Ton Split AC',
    price: 649.99,
    originalPrice: 899.99,
    discount: 28,
    rating: 4.7,
    reviews: 456,
    image: 'https://images.unsplash.com/photo-1698479603408-1a66a6d9e80f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25lciUyMGh2YWN8ZW58MXx8fHwxNzcxNzQ2MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tag: 'Save 28%',
    inStock: true
  },
  {
    id: 4,
    name: 'Samsung 55" 4K Smart TV',
    price: 549.99,
    originalPrice: 799.99,
    discount: 31,
    rating: 4.9,
    reviews: 589,
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHRlbGV2aXNpb24lMjBzY3JlZW58ZW58MXx8fHwxNzcxNzQ2MzY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tag: 'Top Rated',
    inStock: true
  },
  {
    id: 5,
    name: 'Panasonic Microwave Oven',
    price: 189.99,
    originalPrice: 249.99,
    discount: 24,
    rating: 4.5,
    reviews: 167,
    image: 'https://images.unsplash.com/photo-1587892106866-e6b362b35449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb3dhdmUlMjBvdmVuJTIwYXBwbGlhbmNlfGVufDF8fHx8MTc3MTc0NjM2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    tag: 'New Arrival',
    inStock: true
  },
  {
    id: 6,
    name: 'Dyson Cordless Vacuum Cleaner',
    price: 449.99,
    originalPrice: 599.99,
    discount: 25,
    rating: 4.8,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1647940990395-967898eb0d65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YWN1dW0lMjBjbGVhbmVyJTIwbW9kZXJufGVufDF8fHx8MTc3MTc0NjM2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    tag: 'Limited Stock',
    inStock: true
  },
  {
    id: 7,
    name: 'Dell XPS 15 Laptop',
    price: 1499.99,
    originalPrice: 1899.99,
    discount: 21,
    rating: 4.7,
    reviews: 412,
    image: 'https://images.unsplash.com/photo-1729496281796-8a86a171939b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMGVsZWN0cm9uaWNzfGVufDF8fHx8MTc3MTY5MzQzMXww&ixlib=rb-4.1.0&q=80&w=1080',
    tag: 'Premium',
    inStock: true
  },
  {
    id: 8,
    name: 'Nespresso Coffee Maker',
    price: 299.99,
    originalPrice: 399.99,
    discount: 25,
    rating: 4.6,
    reviews: 298,
    image: 'https://images.unsplash.com/photo-1608354580875-30bd4168b351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtYWtlciUyMG1hY2hpbmV8ZW58MXx8fHwxNzcxNjg4MjM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tag: 'Trending',
    inStock: true
  }
];

export function FeaturedProducts() {
  const { addToCart } = useCart();

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600">
              Handpicked bestsellers at amazing prices
            </p>
          </div>
          <Button variant="outline" className="hidden md:flex">
            View All Products
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-xl"
            >
              {/* Discount Badge */}
              {product.discount > 0 && (
                <Badge className="absolute left-3 top-3 z-10 bg-destructive text-white">
                  {product.discount}% OFF
                </Badge>
              )}

              {/* Tag Badge */}
              <Badge className="absolute right-3 top-3 z-10 bg-primary">
                {product.tag}
              </Badge>

              {/* Wishlist Button */}
              <button className="absolute right-3 top-12 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md opacity-0 transition-opacity group-hover:opacity-100 hover:bg-gray-100">
                <Heart className="h-4 w-4 text-gray-600" />
              </button>

              {/* Product Image */}
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="mb-2 line-clamp-2 text-base font-semibold text-gray-900 group-hover:text-primary">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'fill-gray-200 text-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="mb-4 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-primary">
                    ${product.price}
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    ${product.originalPrice}
                  </span>
                </div>

                {/* Add to Cart Button */}
                <Button
                  className="w-full gap-2"
                  size="sm"
                  onClick={() =>
                    addToCart({
                      id: `featured-${product.id}`,
                      name: product.name,
                      image: product.image,
                      price: product.price,
                    })
                  }
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="w-full sm:w-auto">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
