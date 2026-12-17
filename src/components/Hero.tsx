import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, MapPin, Clock, MessageCircle, Utensils } from 'lucide-react';
import { THE_CROWN_INFO } from '../data/menuData';

interface HeroProps {
  onQuickAddCombo: () => void;
}

const HERO_SLIDES = [
  {
    src: '/images/hero-royal.jpg',
    alt: 'Royal Gourmet con papas doradas y jugo natural de The Crown en Ica',
  },
  {
    src: '/images/hero-slide-2.jpg',
    alt: 'Hamburguesa artesanal con aros crocantes y salsa especial',
  },
  {
    src: '/images/hero-slide-3.jpg',
    alt: 'Jugos y batidos de frutas tropicales recién preparados',
  },
  {
    src: '/images/hero-slide-4.jpg',
    alt: 'Pollo crocante con papas doradas y cremas de la casa',
  },
];

export const Hero: React.FC<HeroProps> = ({ onQuickAddCombo }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    // First slide stays slightly longer so the initial zoom-in from afar is felt,
    // then cycles smoothly every 4.8 seconds.
    const delay = currentSlide === 0 ? 5200 : 4800;
    const timer = window.setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [currentSlide]);

  return (
    <section className="relative bg-[#0B0A09]">
      {/* Background Hero Slideshow strictly clipped inside overflow-hidden */}
      <div className="relative min-h-[82vh] flex items-center overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[currentSlide].src}
            src={HERO_SLIDES[currentSlide].src}
            alt={HERO_SLIDES[currentSlide].alt}
            initial={{ opacity: currentSlide === 0 ? 1 : 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1.09 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: 'easeInOut' },
              scale: { duration: 5.2, ease: [0.22, 1, 0.36, 1] },
            }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Animated warm golden ambient background orbs */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.2, 0.34, 0.2], scale: [1, 1.14, 1] }}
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
              'linear-gradient(90deg, rgba(11,10,9,0.96) 0%, rgba(11,10,9,0.82) 50%, rgba(11,10,9,0.34) 100%), linear-gradient(180deg, rgba(11,10,9,0.28) 0%, rgba(11,10,9,0.96) 100%)',
          }}
        />

        {/* Side-sliding Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, x: -56 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-6xl font-extrabold uppercase tracking-tight text-[#FAF6EE] sm:text-7xl lg:text-8xl leading-[0.95]"
            >
              THE <span className="text-[#D4A843]">CROWN</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -48 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="font-display mt-2 text-2xl font-bold uppercase tracking-wide text-[#E9C46A] sm:text-3xl lg:text-4xl"
            >
              Juguería y Sanguchería Peruana
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#E3DDD3] sm:text-lg"
            >
              Sabor peruano al instante en{' '}
              <strong className="text-[#FAF6EE]">Av. J.J. Elías 430, Ica</strong>. Sánguches a la
              plancha, Royal gourmet, pollo crocante y{' '}
              <strong className="text-[#D4A843]">jugos 100% fruta natural</strong>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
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

        {/* Subtle Slideshow Indicators */}
        <div
          className="absolute bottom-5 right-5 z-10 flex items-center gap-2 sm:bottom-6 sm:right-8"
          aria-label="Indicadores de galería inicial"
        >
          {HERO_SLIDES.map((slide, index) => {
            const active = index === currentSlide;
            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Ver imagen ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active ? 'w-7 bg-[#D4A843]' : 'w-2 bg-[#FAF6EE]/35 hover:bg-[#FAF6EE]/65'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Grounded Info Strip with solid background & higher z-index */}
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
