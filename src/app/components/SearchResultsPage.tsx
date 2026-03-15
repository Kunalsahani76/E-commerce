import { SearchX } from 'lucide-react';
import { Button } from './ui/button';
import { searchCatalogProducts } from '../data/productsCatalog';
import { useCart } from '../contexts/CartContext';

type SearchResultsPageProps = {
  query: string;
};

export function SearchResultsPage({ query }: SearchResultsPageProps) {
  const { addToCart } = useCart();
  const results = searchCatalogProducts(query);

  return (
    <section className="bg-gray-50 py-14 md:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">Search Results</p>
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
            {query ? `Results for "${query}"` : 'Search Products'}
          </h1>
          <p className="mt-2 text-sm text-gray-600 md:text-base">
            {results.length} product{results.length === 1 ? '' : 's'} found
          </p>
        </div>

        {results.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <SearchX className="mx-auto mb-3 h-10 w-10 text-gray-400" />
            <p className="text-lg font-semibold text-gray-900">No matching products found</p>
            <p className="mt-2 text-sm text-gray-500">
              Try searching with product names like `refrigerator`, `air conditioner`, or `vacuum`.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-56 overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="space-y-3 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">{product.label}</p>
                  <h3 className="text-base font-semibold text-gray-900">{product.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-primary">${product.price}</span>
                    <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                  </div>
                  <Button
                    className="w-full"
                    onClick={() =>
                      addToCart({
                        id: product.id,
                        name: product.name,
                        image: product.image,
                        price: product.price,
                      })
                    }
                  >
                    Add to Cart
                  </Button>
                  <Button
                    className="w-full"
                    variant="outline"
                    onClick={() => {
                      window.location.href = product.sourcePath;
                    }}
                  >
                    View Category
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
