/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-content > *", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 20%",
          toggleActions: "play none none reverse"
        },
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.from(".hero-image", {
        scale: 1,
        opacity: 0,
        duration: 1.5,
        ease: "power2.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="inicio"
      ref={containerRef}
      className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-28 md:pt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="fondo_jc.png" 
          alt="Hero background" 
          className="hero-image w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
<div className="absolute inset-0 bg-brand-cream/60 md:bg-brand-cream/50 backdrop-blur-[1px]" />        
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        <div className="hero-content max-w-4xl">
          <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-brand-gold-dark mb-6 inline-block">
             EXCLUSIVIDAD & BIENESTAR
          </span>
          <h1 className="text-4xl md:text-8xl font-serif text-zinc-900 leading-[1.1] mb-8 font-light">
            Belleza y bienestar <br className="hidden md:block" /> 
            <span className="italic">en un solo lugar 🌿</span>
          </h1>
          <p className="text-zinc-600 text-sm md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-10 md:mb-12">
            Un refugio de calma en el corazón de Liniers. Descubrí rituales de cuidado personalizados diseñados para resaltar tu luz propia.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 md:gap-6 justify-center items-center">
            <a 
              href="https://wa.me/5491100000000"
              className="w-full sm:w-auto bg-zinc-900 text-brand-cream px-8 md:px-10 py-4 md:py-5 rounded-full text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium hover:bg-brand-gold transition-all duration-500 flex items-center justify-center gap-3 group shadow-xl"
            >
              Reservá tu turno
              <MessageCircle size={16} className="group-hover:rotate-12 transition-transform" />
            </a>
            <a 
              href="#servicios"
              className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium text-zinc-800 hover:text-brand-gold transition-colors py-4 px-6 relative group"
            >
              Explorar servicios
              <span className="absolute bottom-3 left-6 right-6 h-[1px] bg-zinc-800 group-hover:bg-brand-gold transition-all" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
