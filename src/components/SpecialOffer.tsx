import React from 'react';
import { Percent, ArrowRight, Sparkles, Flame } from 'lucide-react';

interface SpecialOfferProps {
  onShopDealsClick: () => void;
}

export default function SpecialOffer({ onShopDealsClick }: SpecialOfferProps) {
  return (
    <section id="special-offer" className="w-full py-12 md:py-16 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner with electric blue gradient/emerald green trust details */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-charcoal via-blue-950 to-charcoal p-8 md:p-12 lg:p-16 text-white flex flex-col lg:flex-row items-center justify-between gap-8 border border-gray-800 shadow-2xl">
          {/* Decorative floating shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full filter blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full filter blur-2xl pointer-events-none" />

          {/* Text block */}
          <div className="space-y-4 max-w-xl text-center lg:text-left relative z-10">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-500/15 text-red-400 text-[10px] font-black tracking-widest rounded-full uppercase">
              <Flame className="w-3.5 h-3.5 fill-current animate-bounce" /> LIMITED TIME OFFER
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight leading-tight">
              Up to <span className="text-blue-500">30% OFF</span> on Premium Gaming Laptops
            </h2>
            
            <p className="text-xs text-gray-400 leading-relaxed max-w-md">
              Level up your gaming and compilation speeds with certified OMEN setups and Creator hardware. Valid this week only or while stocks last.
            </p>

            {/* Micro indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-[10px] font-bold text-gray-300 uppercase tracking-widest">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Genuine Warranty
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Free Accra Delivery
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Free Laptop Bag Included
              </span>
            </div>
          </div>

          {/* Offer Badge & Action column */}
          <div className="flex flex-col items-center gap-4 shrink-0 text-center relative z-10">
            <div className="w-24 h-24 sm:w-28 sm:h-28 bg-blue-600 rounded-full flex flex-col items-center justify-center font-display shadow-lg shadow-blue-500/20 transform hover:scale-105 transition-transform duration-300 border-4 border-white/10">
              <Percent className="w-6 h-6 text-white" />
              <span className="text-lg font-black mt-0.5 leading-none">30%</span>
              <span className="text-[9px] font-bold uppercase tracking-wider opacity-80 mt-1">Maximum</span>
            </div>

            <button
              id="shop-deals-btn"
              onClick={onShopDealsClick}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-black py-3.5 px-8 rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              Shop Deals Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
