'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !headlineRef.current || !statsRef.current || !visualRef.current) {
      return;
    }

    // Initial load animations using GSAP
    const tl = gsap.timeline();

    // Headline staggered reveal
    const headline = headlineRef.current;
    const letters = headline.querySelectorAll('span');

    tl.from(letters, {
      duration: 0.8,
      opacity: 0,
      y: 20,
      stagger: 0.05,
      ease: 'power2.out',
    }, 0);

    // Stats animation
    const stats = statsRef.current.querySelectorAll('.stat-item');
    tl.from(
      stats,
      {
        duration: 0.6,
        opacity: 0,
        y: 15,
        stagger: 0.1,
        ease: 'power2.out',
      },
      0.3
    );

    // Scroll-based animation for the visual element
    gsap.to(visualRef.current, {
      y: -100,
      opacity: 0.8,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom center',
        scrub: 1,
        markers: false,
      },
    });

    // Parallax effect for the hero section
    gsap.to(headlineRef.current, {
      y: 80,
      opacity: 0.5,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom center',
        scrub: 0.5,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Split headline text into individual characters for animation
  const headlineText = 'W E L C O M E   I T Z F I Z Z';

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-6">
        {/* Visual element - carousel/image area */}
        <div
          ref={visualRef}
          className="absolute top-0 left-0 w-full h-96 flex items-center justify-center opacity-20 pointer-events-none"
        >
          <div className="w-64 h-64 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 blur-3xl"></div>
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="text-6xl md:text-7xl lg:text-8xl font-bold text-white text-center tracking-widest mb-12 leading-tight"
        >
          {headlineText.split('').map((char, index) => (
            <span key={index} className="inline-block">
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        {/* Statistics */}
        <div
          ref={statsRef}
          className="flex flex-col md:flex-row gap-8 md:gap-16 mt-12"
        >
          <div className="stat-item flex flex-col items-center">
            <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">98%</div>
            <p className="text-gray-300 text-center text-sm md:text-base">Customer Satisfaction</p>
          </div>
          <div className="stat-item flex flex-col items-center">
            <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">2.5K+</div>
            <p className="text-gray-300 text-center text-sm md:text-base">Active Users</p>
          </div>
          <div className="stat-item flex flex-col items-center">
            <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">99.9%</div>
            <p className="text-gray-300 text-center text-sm md:text-base">Uptime Guaranteed</p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-cyan-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
