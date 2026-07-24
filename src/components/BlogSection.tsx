import React, { useState } from 'react';
import { BLOGS } from '../data';
import { BlogPost } from '../types';
import { ArrowRight, Calendar, User, Clock, X, Check } from 'lucide-react';

export default function BlogSection() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  // Expanded blog content for realistic reading experience
  const getFullPostText = (id: string) => {
    if (id === 'blog-1') {
      return (
        <div className="space-y-4 text-xs text-gray-700 leading-relaxed">
          <p>
            When shopping for a laptop in Ghana, whether you are scanning the display tables in Circle, checking authorized outlets on Spintex, or browsing online, making the right choice saves you from thermal throttling and early system failures.
          </p>
          <h4 className="font-bold text-gray-900 text-sm">1. Focus on Processor (CPU) & Thermal Paste</h4>
          <p>
            Do not just buy "Core i7" blindly. Check the generation! An 11th, 12th, or 13th Gen Intel Core i5 or Ryzen 5 processor often runs laps around older 7th Gen Core i7 machines. In Ghana's warm tropical ambient climate, high-performance gaming laptops like the HP OMEN also require robust cooling vents and clean fan layouts.
          </p>
          <h4 className="font-bold text-gray-900 text-sm">2. Solid State Drives (SSD) are Mandatory</h4>
          <p>
            Never purchase a mechanical Hard Disk Drive (HDD) as your primary boot drive in 2026. Seek NVMe PCIe SSD configurations. They boot in 6 seconds and launch demanding compiling tools (Android Studio, Visual Studio) instantly.
          </p>
          <h4 className="font-bold text-gray-900 text-sm">3. RAM (Memory) Safeguards Your Workflow</h4>
          <p>
            8GB RAM is the absolute baseline. If you run Chrome tabs alongside WhatsApp desktop, Excel sheet, and VS Code, you will bottleneck. Opt for 16GB RAM for multi-threaded durability.
          </p>
          <div className="p-4 bg-blue-50 text-blue-800 rounded-2xl font-semibold">
            💡 Pro-Tip: Immortal Electronics offers free SSD & RAM upgrade consultations with certified warranty seals. Contact our lab on WhatsApp!
          </div>
        </div>
      );
    }
    return (
      <div className="space-y-4 text-xs text-gray-700 leading-relaxed">
        <p>
          Phones are intricate, high-precision assemblies of microprocessors, power circuits, and capacitors. A minor motherboard glitch, if ignored, can progress to a permanent short circuit that incinerates your flash memory. Here are the top five diagnostics warnings.
        </p>
        <h4 className="font-bold text-gray-900 text-sm">1. Sudden, Random Restarts while Idle</h4>
        <p>
          If your iPhone or Samsung restarts on its own when lying on a table, it is rarely a simple battery issue. It indicates a kernel panic, chip de-soldering, or a power IC failing to balance voltage.
        </p>
        <h4 className="font-bold text-gray-900 text-sm">2. Overheating without Heavy Gaming</h4>
        <p>
          Is your phone blazing hot when doing light browsing, or even sitting idle in your pocket? A capacitor on the motherboard is likely leaking voltage to the ground line, causing high current draw.
        </p>
        <h4 className="font-bold text-gray-900 text-sm">3. Rapid Battery Drain after a Screen Replacement</h4>
        <p>
          If a cheap, low-grade replacement screen is installed without matching power constraints, it can overload the screen backlight IC, leading to rapid heating and battery depletion.
        </p>
        <h4 className="font-bold text-gray-900 text-sm">4. Loss of Wi-Fi, Bluetooth, or Cellular Signal</h4>
        <p>
          Baseband issues and cracked solder pads underneath the Wi-Fi chip can cause greyed-out settings menus or sudden network dropout.
        </p>
        <h4 className="font-bold text-gray-900 text-sm">5. The Infamous "Black Screen of Death"</h4>
        <p>
          The phone vibrates or makes sounds, but the display remains pitch black, even with a new screen. This signals a blown display PMIC or defective screen filters on the logic board.
        </p>
      </div>
    );
  };

  return (
    <section id="blog-section" className="w-full py-16 md:py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center space-y-2 mb-12">
          <span className="text-[11px] font-black tracking-widest text-blue-600 uppercase">Knowledge Base</span>
          <h2 id="blog-section-heading" className="text-3xl font-display font-black text-gray-900 tracking-tight">
            Latest Technology News
          </h2>
          <p className="text-xs text-gray-400 font-medium max-w-sm mx-auto">
            Expert tech advice, repairs guides, and smart purchasing tips directly from our lab technicians.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {BLOGS.map((post) => (
            <div
              key={post.id}
              onClick={() => setActivePost(post)}
              className="group bg-gray-50 border border-gray-100 rounded-3xl overflow-hidden hover:shadow-xl hover:border-gray-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Image Wrap */}
                <div className="h-56 w-full overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 left-3 bg-charcoal/80 backdrop-blur-xs text-white text-[10px] font-black px-2.5 py-1 rounded-md">
                    {post.readTime}
                  </span>
                </div>

                {/* Text Wrap */}
                <div className="p-6 md:p-8 space-y-3">
                  <div className="flex items-center gap-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" /> By {post.author}
                    </span>
                  </div>

                  <h3 id={`blog-title-${post.id}`} className="text-base md:text-lg font-display font-black text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-gray-500 font-medium leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Read More Footer trigger */}
              <div className="p-6 md:px-8 md:pb-8 pt-0 border-t border-gray-100/50 flex items-center justify-between text-xs font-black text-blue-600 uppercase tracking-wider">
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Blog Post Modal */}
        {activePost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div 
              id="blog-reader-card"
              className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]"
            >
              {/* Close reader */}
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 z-10 p-2 text-white bg-black/60 hover:bg-black/80 rounded-full transition-colors"
                aria-label="Close reader"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Feature Image */}
              <div className="h-48 sm:h-56 w-full relative">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                  <div className="space-y-1.5">
                    <span className="text-[10px] bg-blue-600 text-white font-bold px-2 py-0.5 rounded-md">
                      {activePost.readTime}
                    </span>
                    <h4 className="text-sm sm:text-lg font-display font-black text-white leading-tight">
                      {activePost.title}
                    </h4>
                  </div>
                </div>
              </div>

              {/* Reader Body */}
              <div className="p-6 overflow-y-auto space-y-4">
                {/* Meta details */}
                <div className="flex items-center gap-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider border-b border-gray-100 pb-3">
                  <span>Published: {activePost.date}</span>
                  <span>•</span>
                  <span>Author: {activePost.author}</span>
                </div>

                {/* Dynamic core copy */}
                {getFullPostText(activePost.id)}
              </div>

              {/* Reader footer */}
              <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setActivePost(null)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-6 rounded-xl transition-colors"
                >
                  Finished Reading
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
