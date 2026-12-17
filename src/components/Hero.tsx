import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, MapPin, Clock, MessageCircle, Utensils, ChevronDown } from 'lucide-react';
import { THE_CROWN_INFO } from '../data/menuData';

interface HeroProps {
  onQuickAddCombo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onQuickAddCombo }) => {
  return (
    <section className="relative bg-[#0B0A09]">
      {/* Background Hero Photo strictly clipped inside overflow-hidden */}
      <div className="relative min-h-[82vh] flex items-center overflow-hidden">
        <motion.img
          src="/images/hero-royal.jpg"
          alt="Royal Gourmet con papas doradas y jugo natural de The Crown en Ica"
          initial={{ scale: 1.02 }}
          animate={{ scale: [1.02, 1.08, 1.02] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Animated warm golden ambient background orbs */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.22, 0.36, 0.22], scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#D4A843]/25 blur-[110px]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.14, 0.28, 0.14], x: [0, 30, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-10 bottom-16 h-80 w-80 rounded-full bg-[#E9C46A]/20 blur-[120px]"
        />

        {/* High-contrast editorial vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(11,10,9,0.96) 0%, rgba(11,10,9,0.82) 50%, rgba(11,10,9,0.35) 100%), linear-gradient(180deg, rgba(11,10,9,0.28) 0%, rgba(11,10,9,0.96) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-6xl font-extrabold uppercase tracking-tight text-[#FAF6EE] sm:text-7xl lg:text-8xl leading-[0.95]"
            >
              THE <span className="text-[#D4A843]">CROWN</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-display mt-2 text-2xl font-bold uppercase tracking-wide text-[#E9C46A] sm:text-3xl lg:text-4xl"
            >
              Juguería y Sanguchería Peruana
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#E3DDD3] sm:text-lg"
            >
              Sabor peruano al instante en <strong className="text-[#FAF6EE]">Av. J.J. Elías 430, Ica</strong>.
              Sánguches a la plancha, Royal gourmet, pollo crocante y{' '}
              <strong className="text-[#D4A843]">jugos 100% fruta natural</strong>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#carta"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4A843] px-6 py-3.5 text-sm font-bold text-[#0B0A09] shadow-lg transition-all hover:bg-[#E9C46A] active:scale-[0.98]"
              >
                <span>Ver Menú y Armar Pedido</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href={THE_CROWN_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4A843]/50 bg-[#141210]/85 px-6 py-3.5 text-sm font-semibold text-[#FAF6EE] transition-colors hover:border-[#D4A843] hover:text-[#D4A843]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4A843]" />
                <span>Pedir por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onQuickAddCombo}
                className="inline-flex items-center gap-2 rounded-xl border border-[#2A241E] bg-[#141210]/70 px-5 py-3.5 text-sm font-semibold text-[#E9C46A] transition-colors hover:border-[#D4A843]/50 hover:bg-[#1C1814]"
              >
                <span>+ Combo Real</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Animated Scroll Prompt cleanly inside hero */}
        <motion.a
          href="#especialidades"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-[#D6CEC2] transition-colors hover:text-[#D4A843]"
        >
          <span>Desliza para ver más</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4 text-[#D4A843]" />
          </motion.span>
        </motion.a>
      </div>

      {/* Grounded Info Strip with solid background & higher z-index so nothing bleeds through */}
      <div className="relative z-20 border-y border-[#2A241E] bg-[#12100E]">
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

          <a
            href={THE_CROWN_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3.5 px-5 py-4 transition-colors hover:bg-[#191512]"
          >
            <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A843]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B8AFA3]">
                Pedidos y Delivery
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#D4A843]">
                Pedir por WhatsApp
              </p>
            </div>
          </a>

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
