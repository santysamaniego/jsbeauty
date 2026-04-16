/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-image", {
        scrollTrigger: {
          trigger: ".about-image",
          start: "top 85%",
          toggleActions: "play reverse play reverse"
        },
        scale: 1.05,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out"
      });

      gsap.from(".about-content", {
        scrollTrigger: {
          trigger: ".about-content",
          start: "top 85%",
          toggleActions: "play reverse play reverse"
        },
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="nosotros" ref={containerRef} className="py-20 md:py-32 bg-brand-cream overflow-hidden px-6">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-24">
          <div className="w-full lg:w-1/2 relative">
             {/* Offset background block for high-end look */}
            <div className="absolute -top-6 -left-6 md:-top-10 md:-left-10 w-full h-full border border-brand-gold/20 -z-10 rounded-[2.5rem] md:rounded-[4rem]" />
            <div className="about-image overflow-hidden rounded-[2.5rem] md:rounded-[4rem] aspect-[4/5] shadow-2xl">
              <img 
                src="https://picsum.photos/seed/beauty-boutique-space/800/1000" 
                alt="JC Beauty Space" 
                className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          <div className="about-content w-full lg:w-1/2 flex flex-col items-start">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-medium text-brand-gold mb-6 md:mb-8">
              NUESTRA ESENCIA
            </span>
            <h2 className="text-3xl md:text-6xl font-serif text-zinc-900 mb-6 md:mb-8 leading-[1.2] font-light">
              Un refugio de <br />
              <span className="italic font-normal">bienestar & amor propio.</span>
            </h2>
            <div className="space-y-6 max-w-xl">
              <p className="text-zinc-700 text-sm md:text-lg leading-relaxed font-light">
                En JC Beauty creemos que la belleza va más allá de lo superficial: es un ritual consciente que invita a conectar con vos misma.
              </p>
              <p className="text-zinc-700 text-sm md:text-lg leading-relaxed font-light">
                Creamos un espacio boutique donde la elegancia, la calma y el cuidado se encuentran, para que cada detalle te haga sentir especial.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
