import React from 'react';
import { Smartphone, Laptop, Headphones, Wrench, ChevronRight } from 'lucide-react';

interface CategoriesProps {
  onSelectCategory: (category: 'all' | 'smartphones' | 'laptops' | 'accessories' | 'repairs') => void;
  activeCategory: string;
}

const CATEGORIES = [
  {
    id: 'smartphones',
    title: 'Smartphones',
    subtitle: 'New & Pre-Owned',
    icon: <Smartphone className="w-8 h-8 text-blue-600" />,
    color: 'from-blue-500/10 to-blue-500/0',
    hoverBorder: 'hover:border-blue-300 hover:shadow-blue-50',
    count: '3 Flagships'
  },
  {
    id: 'laptops',
    title: 'Laptops',
    subtitle: 'Gaming & Workstation',
    icon: <Laptop className="w-8 h-8 text-purple-600" />,
    color: 'from-purple-500/10 to-purple-500/0',
    hoverBorder: 'hover:border-purple-300 hover:shadow-purple-50',
    count: '2 Pro Models'
  },
  {
    id: 'accessories',
    title: 'Accessories',
    subtitle: 'Original & Genuine',
    icon: <Headphones className="w-8 h-8 text-amber-600" />,
    color: 'from-amber-500/10 to-amber-500/0',
    hoverBorder: 'hover:border-amber-300 hover:shadow-amber-50',
    count: '2 Audio/Gear'
  },
  {
    id: 'repairs',
    title: 'Professional Repairs',
    subtitle: 'Same Day Fixing',
    icon: <Wrench className="w-8 h-8 text-emerald-600" />,
    color: 'from-emerald-500/10 to-emerald-500/0',
    hoverBorder: 'hover:border-emerald-300 hover:shadow-emerald-50',
    count: '7 Certified Fixes'
  }
];

export default function Categories({ onSelectCategory, activeCategory }: CategoriesProps) {
  
  const handleCategoryClick = (catId: string) => {
    if (catId === 'repairs') {
      const element = document.querySelector('#repair-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      onSelectCategory(catId as any);
      const element = document.querySelector('#shop-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="w-full py-12 md:py-16 bg-gray-50 border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center space-y-2 mb-10">
          <span className="text-[11px] font-black tracking-widest text-blue-600 uppercase">Interactive Navigation</span>
          <h2 id="categories-section-heading" className="text-2xl md:text-3xl font-display font-black text-gray-900 tracking-tight">
            Shop Tech By Category
          </h2>
          <p className="text-xs text-gray-400 font-medium max-w-md mx-auto">
            Click any category to filter our live product shelf or explore our professional repair options instantly.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`group w-full text-left bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between h-48 transition-all duration-300 transform hover:-translate-y-1 ${cat.hoverBorder} ${
                  isActive ? 'border-blue-600 ring-2 ring-blue-50' : ''
                }`}
              >
                {/* Visual Circle Backing */}
                <div className={`p-4 rounded-2xl bg-radial ${cat.color} self-start`}>
                  {cat.icon}
                </div>

                {/* Details */}
                <div className="w-full">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-black text-gray-900 leading-snug group-hover:text-blue-600 transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-[11px] text-gray-400 font-medium leading-none mt-1">
                        {cat.subtitle}
                      </p>
                    </div>
                    
                    {/* Navigation arrow */}
                    <span className="p-1.5 bg-gray-50 text-gray-400 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Stock count */}
                  <div className="mt-4 pt-3 border-t border-gray-50 text-[10px] text-gray-400 font-semibold flex justify-between items-center uppercase tracking-wider">
                    <span>Availability</span>
                    <span className="text-emerald-600 font-black">{cat.count}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
