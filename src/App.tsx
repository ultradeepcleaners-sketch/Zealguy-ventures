import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedBrands from './components/FeaturedBrands';
import ProductGrid from './components/ProductGrid';
import RepairServices from './components/RepairServices';
import WhyChooseUs from './components/WhyChooseUs';
import SpecialOffer from './components/SpecialOffer';
import CustomerReviews from './components/CustomerReviews';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';

// Modals & Sidebars
import ProductDetailModal from './components/ProductDetailModal';
import RepairModal from './components/RepairModal';
import CartSidebar from './components/CartSidebar';

// Admin Views
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

// Data, Types & DB
import { REVIEWS } from './data';
import { CartItem, Product, Review } from './types';
import { StoreDB } from './lib/db';

export default function App() {
  // Navigation View State
  const [currentView, setCurrentView] = useState<'storefront' | 'admin-login' | 'admin-dashboard'>('storefront');

  // Load products dynamically from local storage DB
  const [dbProducts, setDbProducts] = useState<Product[]>(() => {
    return StoreDB.getProducts();
  });

  // Global Shopping Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Global Wishlist State
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  // Active Category State for Shop Grid
  const [activeCategory, setActiveCategory] = useState<'all' | 'smartphones' | 'laptops' | 'accessories' | 'repairs'>('all');

  // Live Search Query
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Product for Quick Detail Modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Repair Scheduler Modal States
  const [repairModalOpen, setRepairModalOpen] = useState(false);
  const [initialRepairServiceId, setInitialRepairServiceId] = useState<string | undefined>(undefined);

  // Live Review Listings State (allowing user submission immediately)
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);

  // Handlers
  const handleAddToCart = (newItem: CartItem) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) =>
          item.product.id === newItem.product.id &&
          item.selectedColor === newItem.selectedColor &&
          item.selectedStorage === newItem.selectedStorage
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += newItem.quantity;
        return updated;
      }

      return [...prevCart, newItem];
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddNewReview = (newReviewData: Omit<Review, 'id' | 'date'>) => {
    const freshReview: Review = {
      ...newReviewData,
      id: `rev-custom-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
    setReviewsList((prev) => [freshReview, ...prev]);
  };

  const triggerRepairBooking = (serviceId?: string) => {
    setInitialRepairServiceId(serviceId);
    setRepairModalOpen(true);
  };

  const handleCheckoutSuccess = (orderData: {
    customer: { name: string; phone: string; email: string; address: string };
    items: CartItem[];
    total: number;
    shippingFee: number;
    paymentStatus: 'pending' | 'paid' | 'failed';
    orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  }) => {
    StoreDB.createOrder(orderData);
    setDbProducts(StoreDB.getProducts());
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col font-sans">
      {/* ⚡ Premium Admin Cohesive Switcher Bar */}
      <div className="w-full bg-amber-500 text-charcoal text-xs font-bold py-2.5 px-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md z-50 relative border-b border-amber-600 shrink-0">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-charcoal opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-charcoal"></span>
          </span>
          <span className="uppercase tracking-wider text-[10px] font-black">Admin Terminal Controller Bar</span>
          <span className="hidden md:inline text-charcoal/60">|</span>
          <span className="text-charcoal/80 font-medium hidden md:inline">Instant bypass to view real-time orders, manage inventory catalog, change store settings & edit prices.</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            id="switch-to-storefront"
            onClick={() => {
              setCurrentView('storefront');
              setDbProducts(StoreDB.getProducts());
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              currentView === 'storefront'
                ? 'bg-charcoal text-white shadow-md'
                : 'bg-amber-600/20 hover:bg-amber-600/40 text-charcoal'
            }`}
          >
            🏬 View Storefront
          </button>
          <button
            id="switch-to-admin"
            onClick={() => {
              setCurrentView('admin-dashboard');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              currentView === 'admin-dashboard'
                ? 'bg-charcoal text-white shadow-md'
                : 'bg-amber-600/20 hover:bg-amber-600/40 text-charcoal animate-pulse'
            }`}
          >
            🛠️ View Admin Panel
          </button>
        </div>
      </div>

      {currentView === 'admin-login' && (
        <AdminLogin
          onLoginSuccess={() => setCurrentView('admin-dashboard')}
          onBackToStore={() => setCurrentView('storefront')}
        />
      )}

      {currentView === 'admin-dashboard' && (
        <AdminDashboard
          onLogout={() => {
            setCurrentView('storefront');
            setDbProducts(StoreDB.getProducts());
          }}
          onRefreshStorefront={() => {
            setDbProducts(StoreDB.getProducts());
          }}
        />
      )}

      {currentView === 'storefront' && (
        <div id="main-application-wrap" className="min-h-screen bg-white font-sans text-charcoal antialiased selection:bg-blue-600 selection:text-white">
          {/* Navigation Header */}
          <Navbar
            cart={cart}
            wishlistCount={wishlistIds.length}
            onCartClick={() => setCartOpen(true)}
            onWishlistClick={() => {
              alert(`Your Saved Favorites Shelf has ${wishlistIds.length} devices saved. Toggle favorites directly on the product cards to edit!`);
            }}
            onProfileClick={() => {
              setCurrentView('admin-dashboard');
            }}
            onSearch={(q) => setSearchQuery(q)}
            products={dbProducts}
            onProductClick={(p) => setSelectedProduct(p)}
          />

          {/* Hero Banner & Sliding Highlights & Trust Badges */}
          <Hero
            onBookRepairClick={() => triggerRepairBooking()}
            onShopNowClick={() => {
              const element = document.querySelector('#shop-section');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          />

          {/* Shop Category Grid */}
          <Categories
            onSelectCategory={(cat) => setActiveCategory(cat)}
            activeCategory={activeCategory}
          />

          {/* Grayscale Brand Hub */}
          <FeaturedBrands />

          {/* Interactive Products Shelf */}
          <ProductGrid
            products={dbProducts}
            activeCategory={activeCategory}
            onCategoryChange={(cat) => setActiveCategory(cat)}
            onProductClick={(p) => setSelectedProduct(p)}
            onAddToCart={handleAddToCart}
            searchQuery={searchQuery}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
          />

          {/* Professional Repairs Diagnostic Panel */}
          <RepairServices 
            onBookRepairClick={triggerRepairBooking} 
          />

          {/* Interactive counters statistics banner */}
          <WhyChooseUs />

          {/* Limited Offers discount promotion card */}
          <SpecialOffer
            onShopDealsClick={() => {
              setActiveCategory('laptops');
              const element = document.querySelector('#shop-section');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          />

          {/* Testimonials Review Hub (Interactive reviews submission) */}
          <CustomerReviews
            reviews={reviewsList}
            onAddReview={handleAddNewReview}
          />

          {/* Knowledge base Articles and guides section */}
          <BlogSection />

          {/* Map, locations, support times & Copyright footer */}
          <Footer onAdminClick={() => setCurrentView('admin-dashboard')} />

          {/* QUICK VIEW POPUP DETAILED CARD MODAL */}
          {selectedProduct && (
            <ProductDetailModal
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
              onAddToCart={handleAddToCart}
            />
          )}

          {/* STEP-BY-STEP REPAIRS APPOINTMENT MODAL */}
          {repairModalOpen && (
            <RepairModal
              onClose={() => setRepairModalOpen(false)}
              initialServiceId={initialRepairServiceId}
            />
          )}

          {/* SLIDING SHOPPING CART DRAWER */}
          {cartOpen && (
            <CartSidebar
              cart={cart}
              onClose={() => setCartOpen(false)}
              onUpdateQuantity={handleUpdateCartQuantity}
              onRemoveItem={handleRemoveCartItem}
              onClearCart={handleClearCart}
              onCheckoutSuccess={handleCheckoutSuccess}
            />
          )}
        </div>
      )}
    </div>
  );
}

