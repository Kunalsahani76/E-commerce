import { useEffect, useMemo, useState } from 'react';
import { Button } from './ui/button';
import { ArrowRight, Zap } from 'lucide-react';
import { catalogProducts } from '../data/productsCatalog';

export function HeroSection() {
  const carouselItems = useMemo(
    () =>
      catalogProducts
        .filter((product, index, allProducts) => allProducts.findIndex((p) => p.image === product.image) === index)
        .map((product) => ({
          image: product.image,
          name: product.name,
        })),
    [],
  );

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (carouselItems.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveSlide((prevSlide) => (prevSlide + 1) % carouselItems.length);
    }, 3000);

    return () => {
      window.clearInterval(interval);
    };
  }, [carouselItems.length]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="relative z-10 container mx-auto px-4 py-10 md:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Zap className="h-4 w-4" />
              Trusted by 10,000+ Customers
            </div>
            
            <h1 className="text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
              Powering Your Home with{' '}
              <span className="text-primary">Smart Technology</span>
            </h1>
            
            <p className="text-base text-gray-600 md:text-lg">
              Discover premium home appliances and consumer electronics at unbeatable prices. 
              100% genuine products with warranty and fast delivery across the nation.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2">
                Shop Now
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline">
                Explore Categories
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                  <span className="text-2xl">✓</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Genuine Products</p>
                  <p className="text-xs text-gray-500">100% Authentic</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-2xl">🚚</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Fast Delivery</p>
                  <p className="text-xs text-gray-500">2-5 Business Days</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
                  <span className="text-2xl">🛡️</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Warranty Support</p>
                  <p className="text-xs text-gray-500">Up to 5 Years</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-blue-200 opacity-20 blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-purple-200 opacity-20 blur-3xl"></div>
            
            <div className="relative rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 p-5 shadow-2xl md:p-6">
              <img
                key={carouselItems[activeSlide]?.image}
                src={carouselItems[activeSlide]?.image}
                alt={carouselItems[activeSlide]?.name ?? 'Home Appliances'}
                className="h-[320px] w-full rounded-xl object-cover shadow-lg transition-opacity duration-500 md:h-[380px] lg:h-[430px]"
              />
              <div className="absolute bottom-8 left-8 rounded-lg bg-black/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                {carouselItems[activeSlide]?.name ?? 'Featured Product'}
              </div>
              <div className="absolute bottom-8 right-8 flex max-w-[220px] flex-wrap justify-end gap-1.5">
                {carouselItems.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      activeSlide === index ? 'w-5 bg-white' : 'w-2.5 bg-white/60 hover:bg-white/90'
                    }`}
                  />
                ))}
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 rounded-xl bg-white p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                    <span className="text-xl">🎁</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Special Offer</p>
                    <p className="text-xs text-gray-600">Up to 40% OFF</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Wave */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-0" aria-hidden="true">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
