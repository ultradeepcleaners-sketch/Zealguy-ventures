import React from 'react';
import { Phone, Mail, MapPin, Clock, Shield, HelpCircle, FileText, ChevronRight, MessageSquare } from 'lucide-react';

interface FooterProps {
  onAdminClick?: () => void;
}

export default function Footer({ onAdminClick }: FooterProps) {
  const currentYear = 2026;

  const handleScrollToSection = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer-section" className="w-full bg-charcoal text-white pt-16 pb-8 border-t border-gray-800 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-gray-800 pb-12">
          
          {/* Brand and Description */}
          <div className="space-y-4">
            <div className="flex flex-col">
              <span className="text-xl font-display font-black tracking-tighter text-white">
                IMMORTAL
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-blue-500 leading-none mt-1">
                ELECTRONICS
              </span>
            </div>
            
            <p className="text-xs text-gray-400 leading-relaxed font-medium">
              Accra’s flagship premium electronics retailer and technical device repair clinic. Experience authentic warranty policies, direct spares, and elite micro-soldering solutions.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Authorized</span>
              <span className="text-emerald-500 text-[10px] font-black bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/10">
                Ghana Registered Store
              </span>
            </div>
          </div>

          {/* Contact Details with Interactive Action triggers */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-black text-gray-300">Accra Lab Location</h4>
            
            <div className="space-y-3.5 text-xs text-gray-400 font-medium">
              <div className="flex items-start gap-3">
                <MapPin className="w-4.5 h-4.5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Accra Flagship Store</strong>
                  <span>📍 Accra, Ghana (Spintex Road / Circle Diagnostics Hub)</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                <a 
                  href="tel:+233547956875" 
                  className="hover:text-blue-400 transition-colors"
                >
                  📞 +233 54 795 6875
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                <a 
                  href="mailto:support@immortal.com" 
                  className="hover:text-blue-400 transition-colors"
                >
                  ✉ support@immortal.com
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-emerald-400 block mb-0.5">Operating Hours</strong>
                  <span>Mon - Sat: 8:00 AM - 8:00 PM<br />Sun: 12:00 PM - 6:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Service Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-black text-gray-300">Customer Support</h4>
            
            <ul className="space-y-2 text-xs text-gray-400 font-semibold">
              <li>
                <button 
                  onClick={() => handleScrollToSection('#why-us-section')}
                  className="hover:text-blue-400 transition-colors flex items-center gap-1 text-left"
                >
                  <ChevronRight className="w-3 h-3 text-gray-600" /> About Immortal Electronics
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert('Warranty terms: 1-Year Local Store backup covers electronic defects, screen lines, and motherboard IC failures.')}
                  className="hover:text-blue-400 transition-colors flex items-center gap-1 text-left"
                >
                  <ChevronRight className="w-3 h-3 text-gray-600" /> Warranty Policy Terms
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert('Returns: Original device returns are accepted within 7 calendar days if seals remain unbroken.')}
                  className="hover:text-blue-400 transition-colors flex items-center gap-1 text-left"
                >
                  <ChevronRight className="w-3 h-3 text-gray-600" /> Returns & Exchanges
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollToSection('#repair-section')}
                  className="hover:text-blue-400 transition-colors flex items-center gap-1 text-left"
                >
                  <ChevronRight className="w-3 h-3 text-gray-600" /> Device Diagnostics & Repairs
                </button>
              </li>
              {onAdminClick && (
                <li>
                  <button 
                    onClick={onAdminClick}
                    className="text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1 text-left font-bold"
                  >
                    <ChevronRight className="w-3 h-3 text-amber-600" /> Admin Terminal Portal
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Quick Legal & Information Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-black text-gray-300">Policy Registry</h4>
            
            <ul className="space-y-2 text-xs text-gray-400 font-semibold">
              <li>
                <button 
                  onClick={() => alert('Privacy: Customer phone records, email addresses, and repair history files are strictly confidential.')}
                  className="hover:text-blue-400 transition-colors flex items-center gap-1 text-left"
                >
                  <ChevronRight className="w-3 h-3 text-gray-600" /> Privacy Policy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert('Terms of Service: By registering a repair booking or product order, you agree to delivery confirmations and diagnostic estimates.')}
                  className="hover:text-blue-400 transition-colors flex items-center gap-1 text-left"
                >
                  <ChevronRight className="w-3 h-3 text-gray-600" /> Terms & Conditions
                </button>
              </li>
              <li>
                <div className="bg-[#1a1a1a] p-3.5 rounded-2xl border border-gray-800 space-y-2 mt-2">
                  <span className="text-[10px] font-bold text-gray-400 block uppercase">Instant Support Dial</span>
                  <a 
                    href="https://wa.me/233547956875" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 rounded-xl transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current" /> WhatsApp Chat
                  </a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Sub-row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 font-semibold">
          <div>
            © {currentYear} Immortal Electronics. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Accra, Ghana Store Registry</span>
            <span>•</span>
            <span className="text-emerald-500">Secured SSL Platform</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
