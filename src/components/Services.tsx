/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Eye, Scissors, Waves, Footprints, Thermometer, User } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    image: "https://picsum.photos/seed/manicure-spa/800/600",
    title: "Uñas",
    description: "Manicura y pedicura premium con acabados de alta durabilidad y diseños personalizados.",
    category: "Estética de Manos"
  },
  {
    image: "https://picsum.photos/seed/lashes-beauty/800/600",
    title: "Pestañas y Cejas",
    description: "Diseño de mirada integral, perfilado y tintura para un look natural e impactante.",
    category: "Mirada"
  },
  {
    image: "https://picsum.photos/seed/lash-lifting/800/600",
    title: "Lifting de Pestañas",
    description: "Curvatura y nutrición completa para tus pestañas naturales desde la raíz.",
    category: "Tratamiento"
  },
  {
    image: "https://picsum.photos/seed/vol-lashes/800/600",
    title: "Extensiones de Pestañas",
    description: "Técnicas clásicas y volumen ruso aplicadas con precisión milimétrica.",
    category: "Mirada"
  },
  {
    image: "https://picsum.photos/seed/facial-care/800/600",
    title: "Cosmetología",
    description: "Limpiezas faciales profundas y tratamientos de hidratación para cada tipo de piel.",
    category: "Cuidado Facial"
  },
  {
    image: "https://picsum.photos/seed/tech-beauty/800/600",
    title: "Pestañas Tecnológicas",
    description: "Lo último en innovación para una mirada perfecta con tecnología de vanguardia.",
    category: "Innovación"
  },
  {
    image: "https://picsum.photos/seed/massage-ritual/800/600",
    title: "Masajes Unisex",
    description: "Rituales de relajación y descontracturantes para liberar tensiones y recobrar energía.",
    category: "Bienestar"
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%", // Trigger earlier
          toggleActions: "play reverse play reverse"
        },
        y: 30,
        opacity: 0.1, // Don't start from 0 if it's "degradado"
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="servicios" ref={sectionRef} className="py-20 md:py-32 px-6 bg-white overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-medium text-brand-gold mb-4 inline-block">
            NUESTROS SERVICIOS
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-zinc-900 mb-6 font-light">Especialidades Beauty</h2>
          <div className="w-12 h-[1px] bg-brand-gold mx-auto" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 md:gap-x-10 gap-y-12 md:gap-y-24">
          {services.map((service, index) => (
            <div 
              key={index}
              className="service-card group relative flex flex-col items-center text-center"
            >
              <div className="w-full aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-[1.5rem] md:rounded-[3.5rem] mb-4 md:mb-8 relative shadow-lg">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-gold/5 group-hover:bg-transparent transition-colors" />
              </div>

              <span className="text-[7px] md:text-[9px] uppercase tracking-[0.2em] font-bold text-brand-gold/60 mb-1 md:mb-3">
                {service.category}
              </span>
              <h3 className="text-xs md:text-2xl font-serif text-zinc-900 mb-2 md:mb-4 tracking-tight leading-tight">{service.title}</h3>
              <p className="text-[9px] md:text-sm text-zinc-500 leading-relaxed font-light max-w-[280px]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
