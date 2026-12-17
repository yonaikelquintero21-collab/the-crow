import React from 'react';
import { ArrowRight, MapPin, Clock, Phone, Utensils } from 'lucide-react';
import { THE_CROWN_INFO } from '../data/menuData';

interface HeroProps {
  onQuickAddCombo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onQuickAddCombo }) => {
  return (
    <section className="relative overflow-hidden bg-[#0B0A09]">
      {/* Background Hero Photo */}
      <div className="relative min-h-[78vh] flex items-center">
        <img
          src="/images/hero-royal.jpg"
          alt="Royal Gourmet con papas doradas y jugo natural de The Crown en Ica"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* High-contrast editorial vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(11,10,9,0.95) 0%, rgba(11,10,9,0.82) 48%, rgba(11,10,9,0.38) 100%), linear-gradient(180deg, rgba(11,10,9,0.35) 0%, rgba(11,10,9,0.92) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#FAF6EE] sm:text-5xl lg:text-6xl leading-[1.06]">
              The Crown
              <span className="mt-2 block text-2xl font-medium text-[#D4A843] sm:text-3xl lg:text-4xl">
                Juguería y Sanguchería Peruana
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E3DDD3] sm:text-lg">
              Sánguches artesanales a la plancha, hamburguesas Royal gourmet, pollo crocante y
              jugos de fruta natural preparados al instante en el corazón de Ica.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#carta"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4A843] px-6 py-3.5 text-sm font-bold text-[#0B0A09] shadow-lg transition-all hover:bg-[#E9C46A] active:scale-[0.98]"
              >
                <span>Ver la Carta</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={THE_CROWN_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF6EE]/30 bg-[#141210]/80 px-6 py-3.5 text-sm font-semibold text-[#FAF6EE] transition-colors hover:border-[#D4A843] hover:text-[#D4A843]"
              >
                <Phone className="h-4 w-4 text-[#D4A843]" />
                <span>Pedir por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onQuickAddCombo}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4A843]/40 px-5 py-3.5 text-sm font-semibold text-[#E9C46A] transition-colors hover:bg-[#D4A843]/10"
              >
                <span>+ Agregar Combo Real</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grounded Info Strip */}
      <div className="border-y border-[#2A241E] bg-[#12100E]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#2A241E] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="flex items-start gap-3.5 px-5 py-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A843]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B8AFA3]">
                Dirección en Ica
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#FAF6EE]">
                {THE_CROWN_INFO.address}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 px-5 py-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A843]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B8AFA3]">
                Lun – Sáb (Doble Turno)
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#FAF6EE]">
                7:30–1:00 / 5:30–10:30
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 px-5 py-4">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A843]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B8AFA3]">
                Delivery Directo
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#FAF6EE] tabular-nums">
                {THE_CROWN_INFO.phoneFull}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 px-5 py-4">
            <Utensils className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A843]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B8AFA3]">
                Modalidades
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#FAF6EE]">
                Local · Para llevar · Delivery
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
