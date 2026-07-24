import React, { useState, useEffect, useRef } from 'react';
import { Award, CheckSquare, Smile, ShieldCheck } from 'lucide-react';

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

function AnimatedCounter({ end, suffix = '', duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let start = 0;
    const increment = end / (duration / 16); // ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [started, end, duration]);

  return (
    <div ref={elementRef} className="text-3xl md:text-5xl font-display font-black text-blue-600 tracking-tight">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section id="why-us-section" className="w-full py-16 md:py-24 bg-gray-50 border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header block */}
        <div className="text-center space-y-2 mb-16">
          <span className="text-[11px] font-black tracking-widest text-blue-600 uppercase">Trusted Service Quality</span>
          <h2 id="why-us-heading" className="text-3xl font-display font-black text-gray-900 tracking-tight">
            Why Choose Immortal Electronics?
          </h2>
          <p className="text-xs text-gray-400 font-medium max-w-sm mx-auto">
            Accra’s highly-rated electronics store and device clinic, backed by robust standards.
          </p>
        </div>

        {/* Counter Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Award className="w-6 h-6 text-blue-600" />,
              end: 10,
              suffix: '+ Years',
              label: 'Experience',
              desc: 'Pioneering electronic and motherboard diagnostic standards since 2016.'
            },
            {
              icon: <CheckSquare className="w-6 h-6 text-blue-600" />,
              end: 5000,
              suffix: '+',
              label: 'Devices Repaired',
              desc: 'Successfully fixed, upgraded, and certified with full customer reports.'
            },
            {
              icon: <Smile className="w-6 h-6 text-blue-600" />,
              end: 1000,
              suffix: '+',
              label: 'Happy Customers',
              desc: 'Across Greater Accra, KNUST, Kumasi, Takoradi, and other areas.'
            },
            {
              icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
              end: 100,
              suffix: '%',
              label: 'Genuine Products',
              desc: 'Guaranteed original batteries, screens, laptops, and chargers.'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 hover:shadow-xl hover:border-gray-200/80 transition-all duration-300 text-center flex flex-col items-center justify-between min-h-[220px]"
            >
              {/* Icon wrap */}
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl mb-4">
                {item.icon}
              </div>

              {/* Number and Label */}
              <div>
                <AnimatedCounter end={item.end} suffix={item.suffix} />
                <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight mt-1">
                  {item.label}
                </h3>
                <p className="text-[11px] text-gray-400 font-medium mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
