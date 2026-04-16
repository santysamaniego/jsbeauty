/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Instagram, Music2, MessageCircle, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-brand-cream pt-24 pb-12 px-6 overflow-hidden relative">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <a href="#" className="font-serif text-3xl tracking-widest font-medium text-white mb-8 block">
              JC <span className="text-brand-gold">BEAUTY</span>
            </a>
            <p className="text-brand-cream/60 font-light leading-relaxed mb-8 max-w-xs">
              Tu refugio de belleza boutique en Liniers. Creando rituales de bienestar y cuidado personalizados.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-brand-cream/10 flex items-center justify-center text-brand-cream hover:bg-brand-gold hover:border-brand-gold transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-cream/10 flex items-center justify-center text-brand-cream hover:bg-brand-gold hover:border-brand-gold transition-all">
                <Music2 size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-cream/10 flex items-center justify-center text-brand-cream hover:bg-brand-gold hover:border-brand-gold transition-all">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.2em] font-bold text-white mb-8">Navegación</h3>
            <ul className="space-y-4 text-brand-cream/60 font-light">
              <li><a href="#inicio" className="hover:text-brand-gold transition-colors">Inicio</a></li>
              <li><a href="#servicios" className="hover:text-brand-gold transition-colors">Servicios</a></li>
              <li><a href="#nosotros" className="hover:text-brand-gold transition-colors">Nosotros</a></li>
              <li><a href="#cursos" className="hover:text-brand-gold transition-colors">Cursos</a></li>
              <li><a href="#ubicacion" className="hover:text-brand-gold transition-colors">Ubicación</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.2em] font-bold text-white mb-8">Servicios Top</h3>
            <ul className="space-y-4 text-brand-cream/60 font-light">
              <li>Lifting de Pestañas</li>
              <li>Extensiones de Pestañas</li>
              <li>Manicura & Pedicura</li>
              <li>Limpieza Facial Profunda</li>
              <li>Masajes Relajantes</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.2em] font-bold text-white mb-8">Contacto</h3>
            <ul className="space-y-4 text-brand-cream/60 font-light">
              <li>Liniers, Buenos Aires</li>
              <li>Av. Lisandro de la Torre 950</li>
              <li>+54 9 11 0000 0000</li>
              <li>hola@jcbeauty.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-cream/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-brand-cream/40 text-[10px] uppercase tracking-widest">
            © {new Date().getFullYear()} JC Beauty Boutique. Todos los derechos reservados.
          </p>
          <p className="text-brand-cream/40 text-[10px] uppercase tracking-widest flex items-center gap-2">
            Diseñado con <Heart size={10} className="text-brand-gold fill-brand-gold" /> en Buenos Aires
          </p>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand-gold/5 blur-[100px] rounded-full" />
    </footer>
  );
}
