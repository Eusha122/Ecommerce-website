import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, Menu, X, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import { useSearchStore } from '@/stores/searchStore';
import { products } from '@/data/products';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const cartItems = useCartStore((state) => state.getTotalItems());
  const wishlistItems = useWishlistStore((state) => state.getTotalItems());
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [openSearch, setOpenSearch] = useState(false);
  const { history, addTerm, clearHistory, load } = useSearchStore();
  const desktopSearchRef = useRef<HTMLDivElement | null>(null);
  const mobileSearchRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as Node;
      const inDesktop = desktopSearchRef.current?.contains(target);
      const inMobile = mobileSearchRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setOpenSearch(false);
      }
    }
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [] as string[];
    const names = products.map(p => p.name);
    const cats = Array.from(new Set(products.map(p => p.category)));
    const pool = [...names, ...cats];
    return pool.filter(item => item.toLowerCase().includes(q))
      .slice(0, 15);
  }, [query]);

  function submitSearch(term?: string) {
    const value = (term ?? query).trim();
    if (!value) return;
    addTerm(value);
    setOpenSearch(false);
    navigate(`/search?q=${encodeURIComponent(value)}`);
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <button
            className="p-2 text-gray-700 md:hidden"
            aria-label="Open menu"
            onClick={() => setIsDrawerOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-600 ml-2 md:ml-0">
            Emart
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8 hidden md:block" ref={desktopSearchRef}>
            <div className="relative">
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setOpenSearch(true); }}
                onFocus={() => setOpenSearch(true)}
                onKeyDown={(e) => { if (e.key === 'Enter') submitSearch(); if (e.key === 'Escape') setOpenSearch(false); }}
                type="text"
                placeholder="Search in Emart"
                className="w-full px-4 py-2 pl-10 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <button
                onClick={() => submitSearch()}
                className="absolute right-1 top-1 h-8 w-8 rounded-md bg-orange-100 text-orange-600 flex items-center justify-center"
              >
                <Search className="h-4 w-4" />
              </button>

              <div
                aria-hidden={!openSearch}
                className={`absolute left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-96 overflow-auto z-50 transform transition-all duration-200 origin-top ${openSearch ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
                  }`}
              >
                {/* Header Row */}
                <div className="flex items-center justify-between px-4 py-2 text-sm border-b">
                  <span className="text-gray-600">{query ? 'Suggestions' : 'Search History'}</span>
                  {!query && (
                    <button onClick={() => clearHistory()} className="text-orange-600 font-semibold">CLEAR</button>
                  )}
                </div>
                {/* Content */}
                <div className="py-1">
                  {query ? (
                    suggestions.length > 0 ? (
                      suggestions.map((s, idx) => (
                        <button
                          key={idx}
                          onClick={() => submitSearch(s)}
                          className="w-full flex items-center justify-between px-4 py-2 text-left hover:bg-gray-50"
                        >
                          <span className="text-gray-900">{s}</span>
                          <ChevronRight className="h-4 w-4 text-gray-300" />
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-sm text-gray-500">No suggestions</div>
                    )
                  ) : (
                    history.length > 0 ? (
                      history.map((h, idx) => (
                        <button
                          key={idx}
                          onClick={() => submitSearch(h)}
                          className="w-full px-4 py-2 text-left hover:bg-gray-50"
                        >
                          {h}
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-sm text-gray-500">No recent searches</div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Icons */}
          <div className="flex items-center space-x-4">
            <Link to="/wishlist" className="relative p-2 text-gray-600 hover:text-blue-600">
              <Heart className="h-6 w-6" />
              {wishlistItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlistItems}
                </span>
              )}
            </Link>
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-blue-600">
              <ShoppingCart className="h-6 w-6" />
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems}
                </span>
              )}
            </Link>
            <Link to="/profile" className="p-2 text-gray-600 hover:text-blue-600">
              <User className="h-6 w-6" />
            </Link>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-3" ref={mobileSearchRef}>
          <div className="relative">
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setOpenSearch(true); }}
              onFocus={() => setOpenSearch(true)}
              onKeyDown={(e) => { if (e.key === 'Enter') submitSearch(); if (e.key === 'Escape') setOpenSearch(false); }}
              type="text"
              placeholder="Search in Emart"
              className="w-full px-4 py-2 pl-10 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <button
              onClick={() => submitSearch()}
              className="absolute right-1 top-1 h-8 w-8 rounded-md bg-orange-100 text-orange-600 flex items-center justify-center"
            >
              <Search className="h-4 w-4" />
            </button>
            <div
              aria-hidden={!openSearch}
              className={`absolute left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-96 overflow-auto z-50 transform transition-all duration-200 origin-top ${openSearch ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
                }`}
            >
              <div className="flex items-center justify-between px-4 py-2 text-sm border-b">
                <span className="text-gray-600">{query ? 'Suggestions' : 'Search History'}</span>
                {!query && (
                  <button onClick={() => clearHistory()} className="text-orange-600 font-semibold">CLEAR</button>
                )}
              </div>
              <div className="py-1">
                {query ? (
                  suggestions.length > 0 ? (
                    suggestions.map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => submitSearch(s)}
                        className="w-full flex items-center justify-between px-4 py-2 text-left hover:bg-gray-50"
                      >
                        <span className="text-gray-900">{s}</span>
                        <ChevronRight className="h-4 w-4 text-gray-300" />
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-sm text-gray-500">No suggestions</div>
                  )
                ) : (
                  history.length > 0 ? (
                    history.map((h, idx) => (
                      <button
                        key={idx}
                        onClick={() => submitSearch(h)}
                        className="w-full px-4 py-2 text-left hover:bg-gray-50"
                      >
                        {h}
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-sm text-gray-500">No recent searches</div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="border-t border-gray-200">
          {/* Desktop menu */}
          <div className="hidden md:flex space-x-8 py-4">
            <Link to="/products" className="text-gray-700 hover:text-blue-600 font-medium">
              All Products
            </Link>
            <Link to="/products?category=electronics" className="text-gray-700 hover:text-blue-600 font-medium">
              Electronics
            </Link>
            <Link to="/products?category=clothing" className="text-gray-700 hover:text-blue-600 font-medium">
              Clothing
            </Link>
            <Link to="/products?category=home" className="text-gray-700 hover:text-blue-600 font-medium">
              Home & Garden
            </Link>
            <Link to="/products?category=sports" className="text-gray-700 hover:text-blue-600 font-medium">
              Sports
            </Link>
          </div>

          {/* Side drawer for mobile */}
          {isDrawerOpen && (
            <div className="md:hidden fixed inset-0 z-50">
              <div className="absolute inset-0 bg-black/40 transition-opacity" onClick={() => setIsDrawerOpen(false)} />
              <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-xl transform transition-transform duration-300 translate-x-0">
                <div className="flex items-center justify-between px-4 h-12 border-b">
                  <span className="font-semibold">Browse</span>
                  <button className="p-2" aria-label="Close" onClick={() => setIsDrawerOpen(false)}>
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="px-4 py-2 space-y-2">
                  <Link to="/" className="flex items-center justify-between py-2" onClick={() => setIsDrawerOpen(false)}>
                    <span>Home</span>
                  </Link>
                  <Link to="/products?category=electronics" className="block py-2" onClick={() => setIsDrawerOpen(false)}>Electronics</Link>
                  <Link to="/products?category=clothing" className="block py-2" onClick={() => setIsDrawerOpen(false)}>Clothing</Link>
                  <Link to="/products?category=home" className="block py-2" onClick={() => setIsDrawerOpen(false)}>Home &amp; Garden</Link>
                  <Link to="/products?category=sports" className="block py-2" onClick={() => setIsDrawerOpen(false)}>Sports</Link>
                </div>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
