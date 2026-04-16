/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { Instagram, Music2, ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Socials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".social-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play reverse play reverse"
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power2.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-white px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-24">
          <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-brand-gold mb-6 inline-block">
            COMUNIDAD JC
          </span>
          <h2 className="text-3xl md:text-6xl font-serif text-zinc-900 mb-8 font-light italic">
            Nuestra estética en el mundo digital
          </h2>
          <div className="w-12 h-[1px] bg-brand-gold mx-auto" />
        </div>
        
        <div className="grid grid-cols-2 gap-4 md:gap-16 max-w-5xl mx-auto">
          {/* Instagram Post Card */}
          <div className="social-card group flex flex-col">
            <a 
              href="https://www.instagram.com/p/DW2Z9XHEXJE/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] md:rounded-[3rem] shadow-2xl border border-zinc-100 block group"
            >
              <img 
                src="https://picsum.photos/seed/jcbeauty-ig/800/1422" 
                alt="Instagram Post" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
              
              {/* Instagram Logo Overlay */}
              <div className="absolute top-4 left-4 md:top-8 md:left-8 bg-white/90 backdrop-blur-sm p-1.5 md:p-3 rounded-lg md:rounded-2xl shadow-lg border border-white/50">
                <Instagram size={14} className="text-pink-600 md:hidden" />
                <Instagram size={24} className="text-pink-600 hidden md:block" />
              </div>

              {/* Action Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/20 backdrop-blur-[2px]">
                 <div className="bg-white text-zinc-900 px-3 md:px-6 py-1.5 md:py-3 rounded-full flex items-center gap-2 md:gap-3 text-[8px] md:text-xs font-bold uppercase tracking-widest shadow-2xl">
                    <span className="hidden sm:inline">Ver en </span>IG
                    <ArrowUpRight size={10} className="md:w-3.5 md:h-3.5" />
                 </div>
              </div>
            </a>
            <div className="mt-4 md:mt-8 flex flex-col gap-1 px-1 md:px-4">
               <p className="text-zinc-400 text-[6px] md:text-[10px] uppercase tracking-[0.2em] font-bold">CONTENIDO EXCLUSIVO</p>
               <h4 className="text-xs md:text-xl font-serif text-zinc-900 italic">Instagram Feed</h4>
               <span className="text-zinc-300 text-[8px] md:text-xs font-mono">@jcbeauty_co</span>
            </div>
          </div>

          {/* TikTok Post Card */}
          <div className="social-card group flex flex-col md:mt-16">
            <a 
              href="https://www.tiktok.com/@jcbeauty_co/video/7613780375071919381" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] md:rounded-[3rem] shadow-2xl border border-zinc-900 bg-zinc-950 block group"
            >
              {/* Simulated Video with Play Status */}
              <div className="w-full h-full relative">
                <img 
                  src="https://picsum.photos/seed/jcbeauty-tiktok/800/1422?grayscale" 
                  alt="TikTok Video Thumbnail" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Simulated Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 md:w-20 md:h-20 rounded-full bg-brand-gold/20 backdrop-blur-md flex items-center justify-center text-brand-gold border border-brand-gold/40 group-hover:scale-110 transition-transform">
                     <Music2 size={16} className="md:hidden" />
                     <Music2 size={32} className="hidden md:block" />
                  </div>
                </div>
              </div>

              {/* TikTok Logo Overlay */}
              <div className="absolute top-4 left-4 md:top-8 md:left-8 bg-black/80 backdrop-blur-sm p-1.5 md:p-3 rounded-lg md:rounded-2xl shadow-lg border border-white/10">
                <Music2 size={14} className="text-cyan-400 md:hidden" />
                <Music2 size={24} className="text-cyan-400 hidden md:block" />
              </div>

              {/* Action Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40 backdrop-blur-[2px]">
                 <div className="bg-brand-gold text-zinc-900 px-3 md:px-6 py-1.5 md:py-3 rounded-full flex items-center gap-2 md:gap-3 text-[8px] md:text-xs font-bold uppercase tracking-widest shadow-2xl">
                    <span className="hidden sm:inline">Ver en </span>TT
                    <ArrowUpRight size={10} className="md:w-3.5 md:h-3.5" />
                 </div>
              </div>
            </a>
            <div className="mt-4 md:mt-8 flex flex-col gap-1 px-1 md:px-4">
               <p className="text-brand-gold text-[6px] md:text-[10px] uppercase tracking-[0.2em] font-bold">TENDENCIAS & TIPS</p>
               <h4 className="text-xs md:text-xl font-serif text-zinc-900 italic">TikTok Videos</h4>
               <span className="text-zinc-300 text-[8px] md:text-xs font-mono">@jcbeauty_co</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

