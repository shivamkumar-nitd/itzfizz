'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContentSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll('.card');

    cards.forEach((card, index) => {
      gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          end: 'top 50%',
          scrub: false,
          markers: false,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={sectionRef} className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center">
          Our Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="card bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-cyan-400 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-white font-bold text-xl">{item}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Feature {item}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Experience smooth and performant animations that enhance your user interface without compromising on speed or responsiveness.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
