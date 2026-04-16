/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    q: "¿Cómo puedo sacar turno?",
    a: "Podés agendar tu sesión enviándonos un mensaje por WhatsApp al botón de Reserva. Te responderemos a la brevedad para coordinar día y horario."
  },
  {
    q: "¿Trabajan con turno previo?",
    a: "Sí, trabajamos exclusivamente con turnos previos para garantizar una experiencia personalizada, tranquila y sin esperas dentro de nuestro espacio boutique."
  },
  {
    q: "¿Qué medios de pago aceptan?",
    a: "Aceptamos efectivo (con descuento exclusivo), transferencias bancarias y Mercado Pago. Consultanos por promociones vigentes al momento de tu reserva."
  },
  {
    q: "¿Cuánto duran los servicios de pestañas?",
    a: "La duración depende del servicio elegido: el lifting demora aproximadamente 60 minutos, mientras que las extensiones pueden llevar entre 90 y 120 minutos dependiendo del volumen deseado."
  },
  {
    q: "¿Necesito experiencia previa para los cursos?",
    a: "No, nuestros cursos están diseñados tanto para principiantes que desean emprender como para profesionales que buscan perfeccionar su técnica."
  },
  {
    q: "¿Dónde están ubicados?",
    a: "Nuestro estudio se encuentra en Liniers, Buenos Aires, sobre la calle Av. Lisandro de la Torre 950. Un punto de fácil acceso con varios medios de transporte cercanos."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 bg-white px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-20">
          <span className="text-xs uppercase tracking-[0.4em] font-medium text-brand-gold mb-4 inline-block">
            RESOLVEMOS TUS DUDAS
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-zinc-900 mb-6">Preguntas frecuentes</h2>
          <div className="w-20 h-[1px] bg-brand-gold mx-auto" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border-b border-brand-gold/10 overflow-hidden"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-8 flex justify-between items-center text-left hover:text-brand-gold transition-colors group"
              >
                <span className="text-lg md:text-xl font-serif text-zinc-800 group-hover:text-brand-gold transition-all">
                  {faq.q}
                </span>
                <span className="text-brand-gold ml-4">
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    <div className="pb-8 text-zinc-500 font-light leading-relaxed max-w-3xl">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
