import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Flame, ArrowDown, Pause, Play, MessageCircle } from 'lucide-react';
import { THE_CROWN_INFO } from '../data/menuData';

export const NightExperienceSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section
      id="noches"
      className="relative overflow-hidden border-y border-[#1F1A15] bg-[#070606]"
    >
      <div className="relative flex min-h-[460px] items-center sm:min-h-[520px] lg:min-h-[580px]">
        {/* Background Nocturnal Video */}
        <video
          ref={videoRef}
          src="/videos/crown-night.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label="Ambiente nocturno y preparación en The Crown"
          className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.65] contrast-[1.12] saturate-[0.9]"
        />

        {/* Deep Night Shadow Vignette (top, bottom, and side shading) */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,6,6,0.94) 0%, rgba(7,6,6,0.38) 28%, rgba(7,6,6,0.45) 72%, rgba(7,6,6,0.96) 100%), linear-gradient(90deg, rgba(7,6,6,0.92) 0%, rgba(7,6,6,0.68) 48%, rgba(7,6,6,0.32) 100%)',
          }}
        />

        {/* Subtle Moonlight / Warm Ember Glow */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.16, 0.28, 0.16], scale: [1, 1.12, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-[#D4A843]/20 blur-[110px]"
        />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A843]/40 bg-[#0B0A09]/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#E9C46A] shadow-md"
            >
              <Moon className="h-3.5 w-3.5 text-[#D4A843]" />
              <span>Turno Noche · 5:30 p.m. – 10:30 p.m.</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display mt-4 text-4xl font-extrabold uppercase tracking-tight text-[#FAF6EE] sm:text-5xl lg:text-6xl leading-[0.98]"
            >
              Noches de Plancha en{' '}
              <span className="text-[#D4A843]">The Crown</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#E3DDD3] sm:text-base lg:text-lg"
            >
              Cuando cae la noche en Ica, la plancha se enciende al máximo. Disfruta nuestras
              Royal gourmet, doble carne con queso fundido, pollo crocante y jugos recién hechos
              directo en nuestro local o por delivery.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#carta"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4A843] px-5 py-3 text-sm font-bold text-[#0B0A09] shadow-lg transition-all hover:bg-[#E9C46A] active:scale-[0.98]"
              >
                <Flame className="h-4 w-4" />
                <span>Ver Carta Nocturna</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href={THE_CROWN_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4A843]/45 bg-[#0B0A09]/80 px-5 py-3 text-sm font-semibold text-[#FAF6EE] transition-colors hover:border-[#D4A843] hover:text-[#D4A843]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4A843]" />
                <span>Pedir por WhatsApp</span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Subtle Play/Pause Video Control */}
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPaused ? 'Reproducir video de fondo' : 'Pausar video de fondo'}
          title={isPaused ? 'Reproducir' : 'Pausar'}
          className="absolute bottom-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2A241E] bg-[#0B0A09]/80 text-[#D6CEC2] transition-colors hover:border-[#D4A843] hover:text-[#D4A843] sm:bottom-6 sm:right-6"
        >
          {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
      </div>
    </section>
  );
};
