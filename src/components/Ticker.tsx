/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

const messages = [
  "DESCUENTOS ABONANDO EN EFECTIVO",
  "TURNOS DISPONIBLES ESTA SEMANA",
  "CONSULTANOS POR WHATSAPP",
  "ESTÉTICA BOUTIQUE EN LINIERS",
  "CERTIFICACIÓN PROFESIONAL",
  "BIENVENIDA A TU REFUGIO DE BELLEZA"
];

export default function Ticker() {
  return (
    <div className="w-full bg-brand-cream text-brand-gold-dark py-1.5 overflow-hidden whitespace-nowrap border-y border-brand-gold/20 z-20">
      <div className="animate-ticker inline-flex">
        {[...messages, ...messages].map((msg, i) => (
          <span key={i} className="mx-12 text-[9px] uppercase tracking-[0.3em] font-bold flex items-center italic">
             {msg}
          </span>
        ))}
      </div>
    </div>
  );
}

