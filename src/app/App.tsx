import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { FeaturedProducts } from './components/FeaturedProducts';
import { WhyChooseUs } from './components/WhyChooseUs';
import { PromoBanner } from './components/PromoBanner';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { RefurbishedProductsPage } from './components/RefurbishedProductsPage';
import { SearchResultsPage } from './components/SearchResultsPage';
import { CartPage } from './components/CartPage';
import { AuthDialog } from './components/AuthDialog';
import { LazerProductsPage } from './components/LazerProductsPage';

export default function App() {
  const [locationState, setLocationState] = useState({
    pathname: window.location.pathname,
    search: window.location.search,
  });

  useEffect(() => {
    const handleNavigation = () => {
      setLocationState({
        pathname: window.location.pathname,
        search: window.location.search,
      });
    };

    window.addEventListener('popstate', handleNavigation);
    return () => {
      window.removeEventListener('popstate', handleNavigation);
    };
  }, []);

  const normalizedPath = locationState.pathname.replace(/\/+$/, '') || '/';
  const searchQuery = new URLSearchParams(locationState.search).get('q') ?? '';
  const isRefurbishedPage = normalizedPath === '/refurbished-products';
  const isSearchPage = normalizedPath === '/search';
  const isCartPage = normalizedPath === '/cart';
  const isLazerProductsPage = normalizedPath === '/lazer-products';

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {isRefurbishedPage ? (
          <RefurbishedProductsPage />
        ) : isLazerProductsPage ? (
          <LazerProductsPage />
        ) : isCartPage ? (
          <CartPage />
        ) : isSearchPage ? (
          <SearchResultsPage query={searchQuery} />
        ) : (
          <>
            <HeroSection />
            <CategoriesSection />
            <FeaturedProducts />
            <WhyChooseUs />
            <PromoBanner />
            <Testimonials />
          </>
        )}
      </main>
      <Footer />
      <AuthDialog />
    </div>
  );
}
