import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { Star, ShoppingCart, Heart, Eye, Sparkles, Filter, Check } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  activeCategory: 'all' | 'smartphones' | 'laptops' | 'accessories' | 'repairs';
  onCategoryChange: (cat: 'all' | 'smartphones' | 'laptops' | 'accessories' | 'repairs') => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (item: CartItem) => void;
  searchQuery: string;
  onToggleWishlist: (productId: string) => void;
  wishlistIds: string[];
}

export default function ProductGrid({
  products,
  activeCategory,
  onCategoryChange,
  onProductClick,
  onAddToCart,
  searchQuery,
  onToggleWishlist,
  wishlistIds,
}: ProductGridProps) {
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  // Filter products based on category and search query
  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation(); // prevent opening product details modal
    onAddToCart({
      product,
      quantity: 1,
    });
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId(null);
    }, 1500);
  };

  const formattedPrice = (val: number) => {
    return new Intl.NumberFormat('en-GH', {
      style: 'currency',
      currency: 'GHS',
      minimumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section id="shop-section" className="w-full py-16 md:py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="text-[11px] font-black tracking-widest text-blue-600 uppercase">Live Tech Inventory</span>
            <h2 id="products-section-heading" className="text-3xl font-display font-black text-gray-900 tracking-tight leading-none">
              Featured Devices
            </h2>
            <p className="text-xs text-gray-400 font-medium max-w-sm">
              Certified brand new and pre-owned devices checked by our senior tech engineers.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Tech' },
              { id: 'smartphones', label: 'Smartphones' },
              { id: 'laptops', label: 'Laptops' },
              { id: 'accessories', label: 'Accessories' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => onCategoryChange(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === tab.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                    : 'bg-gray-50 border border-gray-100 text-gray-500 hover:bg-gray-100 hover:text-black'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search Query Feedback */}
        {searchQuery && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-between text-xs text-blue-800">
            <span>
              Showing results for: "<strong>{searchQuery}</strong>" ({filteredProducts.length} devices found)
            </span>
          </div>
        )}

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
            <span className="text-4xl block mb-3">🔍</span>
            <h3 className="text-sm font-bold text-gray-800">No matching electronics found</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto">
              Try resetting your filters or searching for terms like "HP Omen", "iPhone", or "Speaker".
            </p>
            <button
              onClick={() => {
                onCategoryChange('all');
              }}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const isJustAdded = justAddedId === product.id;

            return (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                onClick={() => onProductClick(product)}
                className="group relative bg-white border border-gray-100 rounded-3xl p-4 flex flex-col justify-between hover:shadow-xl hover:border-gray-200/80 transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
              >
                {/* Image Wrap */}
                <div className="relative w-full aspect-square bg-gray-50 rounded-2xl p-4 flex items-center justify-center overflow-hidden mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500 filter drop-shadow-md"
                  />

                  {/* Hot or New Badges */}
                  {product.isHot && (
                    <span className="absolute top-2.5 left-2.5 bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded-md flex items-center gap-0.5 uppercase tracking-wide">
                      <Sparkles className="w-2.5 h-2.5 fill-current" /> Hot
                    </span>
                  )}
                  {product.isNew && (
                    <span className="absolute top-2.5 left-2.5 bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide">
                      New
                    </span>
                  )}

                  {/* Favorite toggle button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id);
                    }}
                    className={`absolute top-2.5 right-2.5 p-2 rounded-xl border transition-all ${
                      isWishlisted
                        ? 'bg-red-50 border-red-200 text-red-500'
                        : 'bg-white/80 backdrop-blur-xs border-gray-100 text-gray-400 hover:text-black hover:bg-white'
                    }`}
                    title={isWishlisted ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>

                  {/* Quick Action Overlay (Desktop hover) */}
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onProductClick(product);
                      }}
                      className="p-3 bg-white hover:bg-gray-100 text-charcoal font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-1 text-xs"
                      title="Quick view details"
                    >
                      <Eye className="w-4 h-4" /> Detail View
                    </button>
                  </div>
                </div>

                {/* Details text */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-black text-gray-400 tracking-wider">
                        {product.category}
                      </span>
                      {/* Star Rating */}
                      <div className="flex items-center text-amber-500 gap-0.5">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-[10px] font-bold text-gray-700">{product.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <h3 id={`product-name-${product.id}`} className="text-sm font-black text-gray-900 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>

                    {/* Quick Specs highlights */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {Object.entries(product.specs).slice(1, 3).map(([key, value]) => (
                        <span key={key} className="text-[9px] bg-gray-50 border border-gray-100 text-gray-500 px-1.5 py-0.5 rounded-md font-medium truncate max-w-[120px]">
                          {value}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and Action row */}
                  <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Price</span>
                      <span id={`product-price-${product.id}`} className="text-base font-display font-extrabold text-blue-600 leading-none mt-1">
                        {formattedPrice(product.price)}
                      </span>
                    </div>

                    {/* Quick add button */}
                    <button
                      onClick={(e) => handleAddToCart(e, product)}
                      className={`p-2.5 rounded-xl border transition-all ${
                        isJustAdded
                          ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-50'
                          : 'bg-gray-50 hover:bg-blue-600 hover:text-white border-gray-100 hover:border-blue-600 text-gray-600 shadow-xs'
                      }`}
                      title="Add to shopping cart"
                    >
                      {isJustAdded ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
