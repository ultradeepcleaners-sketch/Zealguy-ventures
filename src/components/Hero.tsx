import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Zap, CreditCard, Truck, Star } from 'lucide-react';

interface HeroProps {
  onBookRepairClick: () => void;
  onShopNowClick: () => void;
}

const HERO_SLIDES = [
  {
    id: 'hp-omen',
    badge: 'EXCLUSIVE GAMING BEAST',
    title: 'HP OMEN Gaming PC',
    highlight: 'THE FUTURE OF TECHNOLOGY STARTS HERE',
    desc: 'Premium New & Pre-Owned Gaming Laptops. Equipped with Ryzen 7 & Radeon RX 6600M graphics to execute AAA gaming smoothly.',
    price: 'GH₵10,800',
    image: '/src/assets/images/hp_omen_laptop_1784632870551.jpg',
    bgTheme: 'bg-radial from-blue-950/20 via-transparent to-transparent'
  },
  {
    id: 'iphone-15',
    badge: 'AEROSPACE GRADE TITANIUM',
    title: 'iPhone 15 Pro Max',
    highlight: 'TITANIUM BUILT, APEX PERFORMANCE',
    desc: 'Professional grade cameras with 5x telephoto optical zoom and the elite A17 Pro custom gaming silicon chipset.',
    price: 'GH₵18,500',
    image: '/src/assets/images/iphone_15_pro_max_1784632884061.jpg',
    bgTheme: 'bg-radial from-neutral-900/35 via-transparent to-transparent'
  },
  {
    id: 'samsung-s25',
    badge: 'NEXT-GENERATION Flagship',
    title: 'Samsung Galaxy S25 Ultra',
    highlight: 'THE ERA OF ULTRA IS HERE',
    desc: 'Uncompromising performance with integrated S Pen stylus, titanium armor casing, and 200MP Quad-Telephoto system.',
    price: 'GH₵19,200',
    image: '/src/assets/images/samsung_s25_ultra_1784632898721.jpg',
    bgTheme: 'bg-radial from-blue-900/10 via-transparent to-transparent'
  }
];

export default function Hero({ onBookRepairClick, onShopNowClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 md:py-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content Block */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
            
            {/* Slide Indicators & Badge */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-black tracking-widest rounded-full uppercase">
                <Sparkles className="w-3.5 h-3.5" /> {slide.badge}
              </span>
              <div className="flex gap-1.5">
                {HERO_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-5 h-1.5 rounded-full transition-all ${
                      currentSlide === idx ? 'bg-blue-600' : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Main Headlines */}
            <div className="space-y-3.5">
              <h1 id="hero-main-title" className="text-3xl sm:text-5xl lg:text-6xl font-display font-black text-gray-900 tracking-tight leading-[1.08]">
                {slide.title}
              </h1>
              <p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
                {slide.highlight}
              </p>
              <h2 className="text-base sm:text-lg text-gray-500 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {slide.desc}
              </h2>
            </div>

            {/* Quick Pricing Badge */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs text-gray-400 font-semibold uppercase">Pricing from</span>
              <span className="text-2xl font-display font-black text-charcoal bg-gray-50 border border-gray-100 px-4 py-1.5 rounded-xl">
                {slide.price}
              </span>
            </div>

            {/* CTA Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                id="hero-shop-now-btn"
                onClick={onShopNowClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-blue-100 hover:shadow-blue-200 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                SHOP NOW <ArrowRight className="w-4.5 h-4.5" />
              </button>
              <button
                id="hero-book-repair-btn"
                onClick={onBookRepairClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-charcoal hover:bg-black text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-gray-200 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                BOOK A REPAIR <Calendar className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Rating Stars Badge */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-semibold text-gray-500">
                ★★★★★ <strong className="text-gray-900 font-bold">Trusted</strong> by 5,000+ Customers Across Ghana
              </span>
            </div>
          </div>

          {/* Slide Interactive Image Area */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            {/* Glow backing */}
            <div className={`absolute w-72 h-72 rounded-full filter blur-3xl opacity-20 pointer-events-none transition-all duration-700 ${slide.bgTheme}`} />
            
            <div className="relative w-full max-w-[340px] md:max-w-[400px] aspect-square flex items-center justify-center p-6 bg-radial from-gray-50 to-white/0 rounded-full border border-gray-100/50">
              <img
                src={slide.image}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className="max-h-[320px] md:max-h-[380px] object-contain transition-all duration-700 transform hover:scale-105 filter drop-shadow-2xl animate-fadeIn"
              />
            </div>
          </div>

        </div>

        {/* TRUST SECTION GRID */}
        <div id="trust-banner" className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 md:mt-24">
          {[
            {
              icon: <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />,
              title: 'Warranty Available',
              desc: 'Official store backup on products'
            },
            {
              icon: <Zap className="w-6 h-6 text-emerald-500 shrink-0" />,
              title: 'Fast Same Day Repair',
              desc: 'Quick diagnostic & fixing'
            },
            {
              icon: <CreditCard className="w-6 h-6 text-emerald-500 shrink-0" />,
              title: 'Secure Payment',
              desc: '100% safe Cash/MoMo pay'
            },
            {
              icon: <Truck className="w-6 h-6 text-emerald-500 shrink-0" />,
              title: 'Delivery Nationwide',
              desc: 'Safe shipping from Accra'
            }
          ].map((item, idx) => (
            <div 
              key={idx}
              className="bg-gray-50 border border-gray-100 p-4 rounded-2xl flex items-start gap-3.5 hover:shadow-md hover:border-gray-200 hover:-translate-y-0.5 transition-all"
            >
              <div className="p-2 bg-white rounded-xl shadow-xs border border-gray-100">
                {item.icon}
              </div>
              <div className="space-y-0.5">
                <h3 className="text-xs font-black text-gray-900 uppercase tracking-tight">{item.title}</h3>
                <p className="text-[11px] text-gray-400 font-medium leading-tight">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
