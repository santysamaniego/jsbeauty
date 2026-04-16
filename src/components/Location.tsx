/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Navigation, Clock, Phone } from 'lucide-react';

export default function Location() {
  return (
    <section id="ubicacion" className="py-24 md:py-32 bg-brand-cream border-t border-brand-gold/10 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2">
            <span className="text-xs uppercase tracking-[0.4em] font-medium text-brand-gold mb-8 inline-block">
              VISITANOS EN LINIERS
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-zinc-900 mb-12">Nuestra Ubicación</h2>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-gold shadow-sm shrink-0 border border-brand-gold/10">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-sm uppercase tracking-widest font-bold text-zinc-900 mb-2">Dirección</h3>
                  <p className="text-lg text-zinc-600 font-light">Av. Lisandro de la Torre 950, <br />Liniers, Buenos Aires.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-gold shadow-sm shrink-0 border border-brand-gold/10">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-sm uppercase tracking-widest font-bold text-zinc-900 mb-2">Horarios</h3>
                  <p className="text-lg text-zinc-600 font-light">Lunes a Sábados: 09:00 - 20:00 <br />Domingos: Cerrado</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-gold shadow-sm shrink-0 border border-brand-gold/10">
                  <Navigation size={24} />
                </div>
                <div>
                  <h3 className="text-sm uppercase tracking-widest font-bold text-zinc-900 mb-2">Cómo llegar</h3>
                  <p className="text-lg text-zinc-600 font-light">A metros de la Estación Liniers y múltiples líneas de colectivos.</p>
                </div>
              </div>
            </div>

            <a 
              href="https://maps.google.com?q=Av.+Lisandro+de+la+Torre+950,+Liniers" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-16 inline-flex items-center gap-4 bg-zinc-900 text-brand-cream px-10 py-5 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-brand-gold transition-all duration-500 shadow-xl"
            >
              Cómo llegar con Google Maps
            </a>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="w-full aspect-square md:aspect-video rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl relative grayscale-[30%] hover:grayscale-0 transition-all duration-1000">
               {/* Embed simple google maps iframe or placeholder */}
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.0475354181816!2d-58.52445162425895!3d-34.62947117294483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcc83f6c8d7e01%3A0x673c6837077e600!2sAv.%20Lisandro%20de%20la%20Torre%20950%2C%20C1408ABW%20Cdad.%20Aut%C3%B3noma%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1713295000000!5m2!1ses-419!2sar" 
                className="w-full h-full border-none"
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
