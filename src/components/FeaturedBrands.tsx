import React from 'react';
import { BRANDS } from '../data';

export default function FeaturedBrands() {
  return (
    <section className="w-full py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section title */}
        <div className="text-center space-y-1 mb-8">
          <span className="text-[10px] font-black tracking-widest text-gray-400 uppercase">Authorized Partners & Spares</span>
          <h2 id="brands-heading" className="text-xl md:text-2xl font-display font-black text-gray-900 tracking-tight">
            Premium Brands We Repair & Sell
          </h2>
        </div>

        {/* Brands Grayscale hover grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {BRANDS.map((brand, idx) => (
            <div
              key={idx}
              className="group bg-gray-50 border border-gray-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center h-28 hover:bg-white hover:border-gray-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              {/* Logo text - Grayscale standard, color on hover */}
              <div className="text-lg md:text-xl font-display font-black tracking-tighter text-gray-400 grayscale group-hover:grayscale-0 group-hover:text-blue-600 transition-all duration-300 select-none">
                {brand.logoText}
              </div>
              
              {/* Brand Name */}
              <div className="text-[11px] font-bold text-gray-800 mt-2">
                {brand.name}
              </div>

              {/* Subtitle */}
              {brand.logoSub && (
                <div className="text-[9px] text-gray-400 font-medium scale-95 mt-0.5">
                  {brand.logoSub}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
