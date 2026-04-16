/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const courseItems = [
  {
    title: "Lifting de Pestañas",
    subtitle: "PRÓXIMAMENTE EN JC BEAUTY✨",
    image: "https://picsum.photos/seed/lifting-course/800/1000",
    description: "Aprendé una de las técnicas más solicitadas en estética de la mirada y comenzá a ofrecer este servicio profesional.",
    details: ["Técnica profesional", "Práctica en modelo", "Manual profesional", "Certificado", "Acompañamiento a alumnas", "Consejos para emprender"],
    status: "Inscripciones Abiertas"
  }
];

export default function Courses() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".course-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          toggleActions: "play reverse play reverse"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power2.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="cursos" ref={sectionRef} className="py-24 md:py-32 bg-[#FAF9F6] px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 md:mb-24 gap-8">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-brand-gold mb-4 inline-block">
              CAPACITACIONES EXCLUSIVAS
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-zinc-900 font-light">
              Elevá tu <span className="italic">carrera profesional</span>
            </h2>
          </div>
          <p className="text-zinc-500 font-light text-sm max-w-xs md:text-right leading-relaxed">
            Nuestros cursos están diseñados para brindarte herramientas reales y acompañamiento constante en tu camino emprendedor.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-16">
          {courseItems.map((course, i) => (
            <div 
              key={i} 
              className="course-card bg-white rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-xl shadow-zinc-200/50 flex flex-col lg:flex-row border border-zinc-100 group"
            >
              {/* Image Side */}
              <div className="w-full lg:w-[45%] aspect-video lg:aspect-auto relative overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 md:top-8 md:left-8">
                  <span className="bg-white/90 backdrop-blur-md text-brand-gold text-[8px] md:text-[9px] font-bold uppercase tracking-widest px-3 py-1 md:px-5 md:py-2 rounded-full shadow-lg">
                    {course.status}
                  </span>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-[55%] p-8 md:p-16 lg:p-20 flex flex-col justify-center">
                <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-8">
                  <div className="w-8 md:w-10 h-[1px] bg-brand-gold" />
                  <span className="text-brand-gold text-[8px] md:text-[10px] uppercase tracking-[0.3em] font-bold">
                    {course.subtitle}
                  </span>
                </div>

                <h3 className="text-2xl md:text-5xl font-serif text-zinc-900 mb-4 md:mb-8 leading-tight">
                  Curso Profesional de <br />
                  <span className="italic text-brand-gold">Lifting de Pestañas</span>
                </h3>

                <p className="text-zinc-600 text-xs md:text-lg font-light leading-relaxed mb-6 md:mb-10 max-w-xl">
                  {course.description}
                </p>

                <div className="mb-8 md:mb-12">
                   <p className="text-zinc-900 font-medium text-[10px] md:text-sm mb-4 md:mb-6 uppercase tracking-widest">Lo que vas a aprender:</p>
                   <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
                    {course.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-zinc-500 text-[10px] md:text-sm font-light">
                        <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-brand-gold/5 flex items-center justify-center text-brand-gold shrink-0">
                          <Check className="w-2 h-2 md:w-3 md:h-3" strokeWidth={2.5} />
                        </div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                  <a 
                    href="https://wa.me/5491100000000"
                    className="bg-zinc-900 text-white px-6 md:px-10 py-4 md:py-5 rounded-full text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-gold transition-all duration-500 text-center shadow-lg"
                  >
                    Inscribirme ahora
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
