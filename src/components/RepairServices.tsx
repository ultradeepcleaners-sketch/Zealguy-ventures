import React from 'react';
import { REPAIR_SERVICES } from '../data';
import { CheckCircle, ArrowRight, Sparkles, Shield, Clock } from 'lucide-react';

interface RepairServicesProps {
  onBookRepairClick: (serviceId?: string) => void;
}

export default function RepairServices({ onBookRepairClick }: RepairServicesProps) {
  return (
    <section id="repair-section" className="w-full py-16 md:py-24 bg-charcoal text-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text and image Column (Left on desktop) */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-black tracking-widest rounded-full uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Hardware & Software Fixing
            </span>
            <h2 id="repairs-heading" className="text-3xl sm:text-4xl font-display font-black tracking-tight leading-tight">
              Professional Device Repair Center
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Don’t throw away your expensive smartphones or laptops. Our experienced senior hardware engineers in Accra troubleshoot motherboards, replace hinges, format OS platforms, and rescue data with professional laboratory equipment.
            </p>

            {/* Quick trust metrics */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs font-bold text-gray-300">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                <span>Diagnostics are 100% FREE upon any authorized fix</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold text-gray-300">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                <span>Over 10 years experience in micro-soldering & repairs</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-bold text-gray-300">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                <span>Same-day turnaround for screen & battery replacements</span>
              </div>
            </div>

            {/* Premium Generated Repair Image */}
            <div className="relative rounded-3xl overflow-hidden border border-gray-800 shadow-xl max-w-md">
              <img 
                src="/src/assets/images/repair_service_banner_1784632915731.jpg" 
                alt="Immortal professional repair bench" 
                referrerPolicy="no-referrer"
                className="w-full object-cover aspect-video hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <div className="text-left">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Repair Lab</span>
                  <p className="text-xs font-semibold text-white">Equipped with microscopes & precision thermal cameras.</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                id="book-general-repair-btn"
                onClick={() => onBookRepairClick()}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                Book Device Repair Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* List of Services (Right on desktop) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {REPAIR_SERVICES.map((srv) => (
              <div
                key={srv.id}
                onClick={() => onBookRepairClick(srv.id)}
                className="group bg-[#1a1a1a] border border-gray-800/85 hover:border-blue-500 rounded-3xl p-6 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Badge & Name */}
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-white group-hover:text-blue-400 transition-colors">
                      {srv.name}
                    </h3>
                    <span className="text-emerald-500 text-[10px] bg-emerald-500/10 font-extrabold px-2 py-0.5 rounded-md">
                      Verified Fix
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-gray-400 leading-relaxed font-medium">
                    {srv.description}
                  </p>
                </div>

                {/* Micro Action Button */}
                <div className="mt-4 pt-3 border-t border-gray-800 flex items-center justify-between text-[11px] font-bold text-blue-400 uppercase tracking-wider">
                  <span>Schedule Diagnostic</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
