import { BadgeCheck, ShieldCheck } from 'lucide-react';
import { Button } from './ui/button';
import { refurbishedProducts } from '../data/refurbishedProducts';
import { useCart } from '../contexts/CartContext';

export function RefurbishedProductsPage() {
  const { addToCart } = useCart();

  return (
    <section className="bg-gray-50 py-14 md:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white md:p-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-100">
            Refurbished Products
          </p>
          <h1 className="mb-3 text-3xl font-bold md:text-4xl">Quality Appliances at Better Prices</h1>
          <p className="max-w-3xl text-sm text-blue-50 md:text-base">
            Every unit is tested, cleaned, and quality-checked by experts. Shop trusted refurbished
            products with warranty support.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium md:text-sm">
              <BadgeCheck className="h-4 w-4" />
              Certified Quality
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium md:text-sm">
              <ShieldCheck className="h-4 w-4" />
              Warranty Included
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">All Refurbished Categories</h2>
          <p className="text-sm text-gray-500">{refurbishedProducts.length} products</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {refurbishedProducts.map((product) => (
            <article
              key={product.id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-52 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="space-y-3 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">{product.condition}</p>
                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-primary">${product.price}</span>
                  <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                </div>
                <Button
                  className="w-full"
                  onClick={() =>
                    addToCart({
                      id: `refurbished-${product.id}`,
                      name: product.name,
                      image: product.image,
                      price: product.price,
                    })
                  }
                >
                  Add to Cart
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
