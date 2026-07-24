import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { X, Star, Check, ShoppingBag, Shield, Sparkles, MessageSquare, Plus, Minus } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export default function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedStorage, setSelectedStorage] = useState(
    product.category === 'smartphones' ? '256GB' : product.category === 'laptops' ? '16GB RAM | 1TB SSD' : ''
  );
  const [selectedColor, setSelectedColor] = useState(
    product.category === 'smartphones' ? 'Titanium Gray' : 'Default Sleek Black'
  );
  const [addedMessage, setAddedMessage] = useState(false);

  const handleAdd = () => {
    onAddToCart({
      product,
      quantity,
      selectedColor: selectedColor || undefined,
      selectedStorage: selectedStorage || undefined,
    });
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
      onClose();
    }, 1500);
  };

  const formattedPrice = new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
    minimumFractionDigits: 0,
  }).format(product.price);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-300">
      <div 
        id="product-detail-card"
        className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-gray-100 max-h-[90vh] md:max-h-none overflow-y-auto"
      >
        {/* Close Button */}
        <button 
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-gray-500 bg-gray-100 rounded-full hover:bg-gray-200 hover:text-black transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Section */}
        <div className="w-full md:w-1/2 bg-gray-50 p-6 flex items-center justify-center relative min-h-[300px]">
          <img 
            src={product.image} 
            alt={product.name} 
            referrerPolicy="no-referrer"
            className="max-h-[320px] object-contain hover:scale-105 transition-transform duration-500 drop-shadow-xl"
          />
          {product.isHot && (
            <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Hot Selling
            </span>
          )}
          {product.isNew && (
            <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              New Arrival
            </span>
          )}
        </div>

        {/* Product Details Section */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase tracking-widest text-blue-600 font-bold bg-blue-50 px-2.5 py-1 rounded-md">
                {product.category}
              </span>
              <div className="flex items-center text-amber-500 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
                <span className="text-xs font-bold text-gray-600 ml-1">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <h2 id="modal-product-name" className="text-2xl md:text-3xl font-display font-bold text-gray-900 tracking-tight leading-tight mb-2">
              {product.name}
            </h2>

            <div className="text-2xl font-display font-extrabold text-blue-600 mb-4">
              {formattedPrice}
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Specifications Quick Grid */}
            <div className="bg-gray-50 rounded-2xl p-4 mb-6 border border-gray-100">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Key Specifications</h3>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                {Object.entries(product.specs).slice(0, 4).map(([key, value]) => (
                  <div key={key} className="flex flex-col">
                    <span className="font-semibold text-gray-400">{key}</span>
                    <span className="text-gray-800 font-medium truncate">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Custom Options for Premium Feel */}
            {product.category === 'smartphones' && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Storage Option</label>
                  <div className="flex gap-2">
                    {['128GB', '256GB', '512GB'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSelectedStorage(opt)}
                        className={`text-xs px-4 py-2 rounded-xl font-semibold border transition-all ${
                          selectedStorage === opt
                            ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold shadow-sm'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Color Casing</label>
                  <div className="flex gap-2">
                    {['Titanium Gray', 'Obsidian Black', 'Midnight Blue'].map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`text-xs px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1.5 ${
                          selectedColor === color
                            ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          color.includes('Gray') ? 'bg-gray-400' : color.includes('Black') ? 'bg-black' : 'bg-blue-900'
                        }`} />
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {product.category === 'laptops' && (
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Configuration</label>
                <div className="flex flex-col gap-2">
                  {[
                    '16GB RAM | 512GB SSD',
                    '16GB RAM | 1TB SSD',
                    '32GB RAM | 1TB SSD (+ GH₵2,500)'
                  ].map((cfg) => (
                    <button
                      key={cfg}
                      onClick={() => setSelectedStorage(cfg)}
                      className={`text-xs p-3 rounded-xl border text-left transition-all flex justify-between items-center ${
                        selectedStorage === cfg
                          ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold shadow-sm'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      <span>{cfg}</span>
                      {selectedStorage === cfg && <Check className="w-4 h-4 text-blue-600" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="mt-6 pt-6 border-t border-gray-100 flex items-center gap-4">
            {/* Quantity Selector */}
            <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50 p-1">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="p-1.5 hover:bg-white rounded-lg transition-colors text-gray-500 hover:text-black"
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-3.5 text-sm font-bold text-gray-800">{quantity}</span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                className="p-1.5 hover:bg-white rounded-lg transition-colors text-gray-500 hover:text-black"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Main Add Button */}
            <button
              id="add-to-cart-modal-submit"
              onClick={handleAdd}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 ${
                addedMessage 
                  ? 'bg-emerald-500 shadow-emerald-200' 
                  : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200 hover:shadow-blue-300'
              }`}
            >
              {addedMessage ? (
                <>
                  <Check className="w-5 h-5 animate-bounce" />
                  Successfully Added!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  Add to Shopping Cart
                </>
              )}
            </button>
          </div>

          <div className="mt-4 flex items-center justify-center gap-6 text-[11px] text-gray-400 font-medium">
            <span className="flex items-center gap-1 text-emerald-600 font-semibold">
              <Check className="w-3.5 h-3.5" /> 1-Year Local Warranty
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-600 font-semibold">
              <Check className="w-3.5 h-3.5" /> Genuine Product Certified
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
