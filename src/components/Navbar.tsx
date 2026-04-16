/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Cursos', href: '#cursos' },
    { name: 'Ubicación', href: '#ubicacion' },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-12 flex justify-between items-center",
        isScrolled ? "bg-brand-cream/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
      )}
    >
      <div className="flex items-center gap-2">
        <a href="#inicio" className="font-serif text-xl md:text-2xl tracking-widest font-medium text-zinc-900 group whitespace-nowrap">
          JC <span className="text-brand-gold group-hover:text-brand-gold-dark transition-colors">BEAUTY</span>
        </a>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href}
            className="text-xs uppercase tracking-widest font-medium text-zinc-700 hover:text-brand-gold transition-colors relative group"
          >
            {link.name}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-4">
        <a 
          href="https://wa.me/5491100000000" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-zinc-900 text-brand-cream px-6 py-2 text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-brand-gold transition-all duration-300"
        >
          Reservar Turno
        </a>
      </div>

      {/* Mobile Toggle */}
      <button 
        className="md:hidden text-zinc-900"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-cream border-t border-brand-gold/10 py-8 px-6 flex flex-col gap-6 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-serif tracking-widest text-zinc-800 border-b border-brand-gold/5 pb-2"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.me/5491100000000"
              className="mt-4 bg-brand-gold text-white py-4 text-center text-sm uppercase tracking-widest font-medium"
            >
              WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
