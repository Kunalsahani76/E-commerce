import { useEffect, useRef, useState } from 'react';
import { ShoppingCart, Search, Phone, Mail, User, Menu, ChevronDown, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { refurbishedProducts } from '../data/refurbishedProducts';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

export function Header() {
  const [isRefurbishedHovered, setIsRefurbishedHovered] = useState(false);
  const [isRefurbishedPinned, setIsRefurbishedPinned] = useState(false);
  const [isBrandsHovered, setIsBrandsHovered] = useState(false);
  const [isBrandsPinned, setIsBrandsPinned] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const refurbishedMenuRef = useRef<HTMLDivElement>(null);
  const brandsMenuRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, setIsAuthDialogOpen, logout } = useAuth();
  const { totalItems } = useCart();

  const isRefurbishedOpen = isRefurbishedHovered || isRefurbishedPinned;
  const isBrandsOpen = isBrandsHovered || isBrandsPinned;

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!refurbishedMenuRef.current?.contains(event.target as Node)) {
        setIsRefurbishedPinned(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!brandsMenuRef.current?.contains(event.target as Node)) {
        setIsBrandsPinned(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!userMenuRef.current?.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const handleProductSearch = (value: string) => {
    const normalizedValue = value.trim();
    if (!normalizedValue) {
      return;
    }

    const url = `/search?q=${encodeURIComponent(normalizedValue)}`;
    window.history.pushState({}, '', url);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-accent text-accent-foreground">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-6">
              <a href="tel:+916386051996" className="flex items-center gap-2 hover:opacity-80">
                <Phone className="h-4 w-4" />
                <span className="hidden sm:inline">+916386051996</span>
              </a>
              <a href="mailto:kunalsahani76@gmail.com" className="flex items-center gap-2 hover:opacity-80">
                <Mail className="h-4 w-4" />
                <span className="hidden md:inline">kunalsahani76@gmail.com</span>
              </a>
            </div>
            <div className="text-xs sm:text-sm">
              <span className="hidden sm:inline">🎉 Free Shipping on Orders Above 500</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="text-xl font-bold">JK</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-primary">JK DIGITAL HUB</h1>
                <p className="text-xs text-muted-foreground">Your Tech Partner</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl">
              <form
                className="relative w-full"
                onSubmit={(event) => {
                  event.preventDefault();
                  handleProductSearch(searchQuery);
                }}
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search for appliances, electronics..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 pr-12 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <Button type="submit" size="sm" className="absolute right-1 top-1/2 -translate-y-1/2">
                  <Search className="h-4 w-4" />
                </Button>
              </form>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <div ref={userMenuRef} className="relative hidden sm:block">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    if (!user) {
                      setIsAuthDialogOpen(true);
                      return;
                    }
                    setIsUserMenuOpen((prev) => !prev);
                  }}
                  className={user ? 'rounded-full bg-primary/10' : ''}
                >
                  {user ? (
                    <span className="text-sm font-bold text-primary">
                      {user.name
                        .split(' ')
                        .map((namePart) => namePart[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </span>
                  ) : (
                    <User className="h-5 w-5" />
                  )}
                </Button>
                {user && isUserMenuOpen && (
                  <div className="absolute right-0 top-full z-50 mt-3 w-56 rounded-xl border bg-white p-3 shadow-xl">
                    <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                    <p className="mt-0.5 text-xs text-gray-500">{user.email ?? user.phone}</p>
                    <button
                      type="button"
                      className="mt-3 inline-flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100"
                      onClick={() => {
                        logout();
                        setIsUserMenuOpen(false);
                      }}
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => {
                  window.history.pushState({}, '', '/cart');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                }}
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs text-white">
                  {totalItems}
                </span>
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="mt-3 md:hidden">
            <form
              className="relative w-full"
              onSubmit={(event) => {
                event.preventDefault();
                handleProductSearch(searchQuery);
              }}
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2 pr-10 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                <Search className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="hidden md:block border-b bg-secondary/30">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-8 py-3 text-sm font-medium">
            <a href="/" className="text-primary hover:underline">Home</a>
            <a href="#categories" className="hover:text-primary">All Categories</a>
            <a href="#deals" className="text-destructive hover:underline">Special Deals</a>
            <div
              ref={refurbishedMenuRef}
              className="relative"
              onMouseEnter={() => setIsRefurbishedHovered(true)}
              onMouseLeave={() => setIsRefurbishedHovered(false)}
            >
              <button
                type="button"
                onClick={() => setIsRefurbishedPinned((prevState) => !prevState)}
                className="inline-flex items-center gap-1 hover:text-primary"
              >
                Refurbished Products
                <ChevronDown className={`h-4 w-4 transition-transform ${isRefurbishedOpen ? 'rotate-180' : ''}`} />
              </button>
              <div
                className={`absolute left-0 top-full z-50 mt-3 w-80 transition-all duration-200 ${
                  isRefurbishedOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <div className="rounded-2xl border bg-white p-5 shadow-2xl">
                  <p className="mb-4 text-sm font-semibold text-gray-900">Refurbished Products</p>
                  <ul className="space-y-2">
                    {refurbishedProducts.map((product) => (
                      <li key={product.id}>
                        <a
                          href="/refurbished-products"
                          className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-blue-50 hover:text-primary"
                        >
                          {product.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/refurbished-products"
                    className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline"
                  >
                    View all refurbished products
                  </a>
                </div>
              </div>
            </div>
            <a href="#" className="hover:text-primary">New Arrivals</a>
            <a href="#" className="hover:text-primary">Best Sellers</a>
            <a href="#" className="hover:text-primary">Contact Us</a>
            <div
              ref={brandsMenuRef}
              className="relative"
              onMouseEnter={() => setIsBrandsHovered(true)}
              onMouseLeave={() => setIsBrandsHovered(false)}
            >
              <button
                type="button"
                onClick={() => setIsBrandsPinned((prevState) => !prevState)}
                className="inline-flex items-center gap-1 hover:text-primary"
              >
                Brands
                <ChevronDown className={`h-4 w-4 transition-transform ${isBrandsOpen ? 'rotate-180' : ''}`} />
              </button>
              <div
                className={`absolute right-0 top-full z-50 mt-3 w-64 transition-all duration-200 ${
                  isBrandsOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <div className="rounded-2xl border bg-white p-4 shadow-2xl">
                  <p className="mb-3 text-sm font-semibold text-gray-900">Brands</p>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="/lazer-products"
                        className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-blue-50 hover:text-primary"
                      >
                        Lazer Items
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.crompton.co.in"
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-blue-50 hover:text-primary"
                      >
                        Crompton Items
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
