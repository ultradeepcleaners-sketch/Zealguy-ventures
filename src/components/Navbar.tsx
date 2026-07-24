import React, { useState } from 'react';
import { Search, Heart, User, ShoppingBag, Menu, X, PhoneCall, MessageSquare } from 'lucide-react';
import { CartItem, Product } from '../types';

interface NavbarProps {
  cart: CartItem[];
  wishlistCount: number;
  onCartClick: () => void;
  onWishlistClick: () => void;
  onProfileClick: () => void;
  onSearch: (query: string) => void;
  products: Product[];
  onProductClick: (product: Product) => void;
}

export default function Navbar({ 
  cart, 
  wishlistCount, 
  onCartClick, 
  onWishlistClick, 
  onProfileClick,
  onSearch,
  products,
  onProductClick
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const filteredSuggestions = searchQuery.trim() 
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 4)
    : [];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setSearchQuery(q);
    onSearch(q);
  };

  const handleNavClick = (selector: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="w-full sticky top-0 z-40 bg-white border-b border-gray-100 shadow-xs">
      {/* Announcement Bar */}
      <div className="w-full bg-charcoal text-white text-[11px] font-semibold py-2.5 px-4 flex flex-col sm:flex-row items-center justify-between gap-2 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <span>🇬🇭</span>
          <span className="uppercase tracking-wider">Free Delivery in Accra & Environs</span>
        </div>
        
        <div className="flex items-center gap-4 text-gray-300">
          <a href="tel:+233547956875" className="hover:text-blue-400 transition-colors flex items-center gap-1">
            <PhoneCall className="w-3.5 h-3.5" /> Call/WhatsApp: +233 54 795 6875
          </a>
          <span className="hidden sm:inline text-gray-600">|</span>
          <span className="text-emerald-500 font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> Open Today Until 8:00 PM
          </span>
        </div>
      </div>

      {/* Primary Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        
        {/* Toggle Mobile menu (Mobile Only) */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-gray-600 hover:text-black rounded-xl hover:bg-gray-50 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Logo */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex flex-col group"
        >
          <span className="text-xl md:text-2xl font-display font-extrabold text-charcoal tracking-tighter leading-none group-hover:text-blue-600 transition-colors">
            IMMORTAL
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-blue-600 leading-none mt-1">
            ELECTRONICS
          </span>
        </a>

        {/* Dynamic Live Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <div className="w-full relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
              placeholder="Search smartphones, gaming laptops..."
              className="w-full text-xs pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all text-gray-900"
            />
          </div>

          {/* Suggestions Dropdown */}
          {searchFocused && filteredSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
              <div className="p-2.5 bg-gray-50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                Matching Tech Items
              </div>
              <div className="divide-y divide-gray-50">
                {filteredSuggestions.map(product => (
                  <button
                    key={product.id}
                    onClick={() => {
                      onProductClick(product);
                      setSearchQuery('');
                      onSearch('');
                    }}
                    className="w-full p-3 text-left hover:bg-blue-50/50 transition-colors flex items-center gap-3"
                  >
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 object-contain rounded-lg bg-gray-50 border border-gray-100" 
                    />
                    <div>
                      <h5 className="text-xs font-bold text-gray-900 truncate">{product.name}</h5>
                      <span className="text-[11px] font-extrabold text-blue-600">
                        {new Intl.NumberFormat('en-GH', { style: 'currency', currency: 'GHS', minimumFractionDigits: 0 }).format(product.price)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Widgets */}
        <div className="flex items-center gap-1.5 md:gap-3">
          <button 
            id="nav-wishlist-btn"
            onClick={onWishlistClick}
            className="relative p-2.5 text-gray-600 hover:text-black hover:bg-gray-50 rounded-xl transition-all"
            title="Favorites"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-blue-600 text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button 
            id="nav-profile-btn"
            onClick={onProfileClick}
            className="p-2.5 text-gray-600 hover:text-black hover:bg-gray-50 rounded-xl transition-all"
            title="User Account"
          >
            <User className="w-5 h-5" />
          </button>

          <button 
            id="nav-cart-btn"
            onClick={onCartClick}
            className="relative p-2.5 bg-charcoal hover:bg-blue-600 text-white rounded-xl transition-all flex items-center gap-1.5 px-3 md:px-4"
            title="Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-xs font-bold hidden sm:inline">Cart</span>
            <span className="bg-white/20 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Desktop Category Navigation */}
      <nav className="hidden lg:block bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center gap-8 py-3.5 text-xs font-bold text-gray-600">
            <li>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="hover:text-blue-600 transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#shop-section')}
                className="hover:text-blue-600 transition-colors"
              >
                Smartphones
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#shop-section')}
                className="hover:text-blue-600 transition-colors"
              >
                Laptops
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#shop-section')}
                className="hover:text-blue-600 transition-colors"
              >
                Accessories
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#repair-section')}
                className="hover:text-blue-600 transition-colors"
              >
                Repairs
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#special-offer')}
                className="hover:text-blue-600 transition-colors flex items-center gap-1"
              >
                Deals <span className="bg-red-500 text-[9px] text-white font-black px-1.5 py-0.5 rounded-full uppercase animate-pulse">Hot</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#blog-section')}
                className="hover:text-blue-600 transition-colors"
              >
                Blog
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#footer-section')}
                className="hover:text-blue-600 transition-colors"
              >
                Contact
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Menu Slide Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl p-4 z-50 animate-fadeIn space-y-4">
          {/* Mobile Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search smartphones, gaming laptops..."
              className="w-full text-xs pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none"
            />
          </div>

          <ul className="space-y-3.5 text-sm font-bold text-gray-700">
            <li>
              <button 
                onClick={() => { setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="w-full text-left py-1"
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#shop-section')}
                className="w-full text-left py-1"
              >
                Smartphones
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#shop-section')}
                className="w-full text-left py-1"
              >
                Laptops
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#shop-section')}
                className="w-full text-left py-1"
              >
                Accessories
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#repair-section')}
                className="w-full text-left py-1 text-blue-600"
              >
                Repairs & Diagnostics
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#special-offer')}
                className="w-full text-left py-1"
              >
                Deals & Special Offers
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#blog-section')}
                className="w-full text-left py-1"
              >
                Blog & News
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('#footer-section')}
                className="w-full text-left py-1"
              >
                Contact support
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
