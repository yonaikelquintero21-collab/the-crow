import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Instagram, ExternalLink, MapPin } from 'lucide-react';
import { THE_CROWN_INFO } from '../data/menuData';

function TikTokIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export const StorefrontGallery: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const galleryPhotos = [
    {
      src: '/images/royal-gourmet.jpg',
      alt: 'Royal Gourmet de The Crown',
      label: 'Royal Gourmet',
    },
    {
      src: '/images/doble-carne.jpg',
      alt: 'Doble Carne Royal',
      label: 'Doble Carne Royal',
    },
    {
      src: '/images/triple-peruano.jpg',
      alt: 'Triple Peruano Clásico',
      label: 'Triple Peruano',
    },
    {
      src: '/images/pollo-crocante.jpg',
      alt: 'Pollo Crocante con Papas Doradas',
      label: 'Pollo Crocante',
    },
    {
      src: '/images/batido-cremoso.jpg',
      alt: 'Jugos y Batidos Naturales',
      label: 'Jugos & Batidos',
    },
    {
      src: '/images/hero-royal.jpg',
      alt: 'Combo Real de The Crown',
      label: 'Combo Real',
    },
    {
      src: '/images/sabor-peruano.jpg',
      alt: 'Sánguches y papas recién hechos',
      label: 'Sazón al Instante',
    },
  ];

  // Duplicate list for seamless infinite marquee loop
  const marqueeItems = [...galleryPhotos, ...galleryPhotos];

  return (
    <section id="local" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 overflow-hidden">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Nocturnal Video Showcase with dark shading */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-2xl border border-[#2A241E] bg-[#070606] shadow-2xl">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden">
              <video
                ref={videoRef}
                src="/videos/crown-night-2.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                disablePictureInPicture
                disableRemotePlayback
                controlsList="nodownload nofullscreen noremoteplayback"
                aria-hidden="true"
                className="pointer-events-none select-none h-full w-full object-cover object-center brightness-[0.64] contrast-[1.12] saturate-[0.88]"
              />
              {/* Deep night shading vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(7,6,6,0.12) 25%, rgba(7,6,6,0.88) 100%), linear-gradient(180deg, rgba(7,6,6,0.55) 0%, rgba(7,6,6,0.15) 45%, rgba(7,6,6,0.9) 100%)',
                }}
              />
            </div>
            <div className="border-t border-[#2A241E] bg-[#100E0C] px-5 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm text-[#FAF6EE]">
                <MapPin className="h-4 w-4 shrink-0 text-[#D4A843]" />
                <span>{THE_CROWN_INFO.address}</span>
              </div>
              <a
                href={THE_CROWN_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#D4A843] hover:underline"
              >
                <span>Ver mapa</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Brand Story & Socials */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#FAF6EE] sm:text-5xl">
            Sabor Peruano <span className="text-[#D4A843]">en Ica</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#D6CEC2]">
            En <strong className="text-[#FAF6EE]">The Crown</strong> preparamos cada pedido al
            instante: frutas seleccionadas para nuestros jugos y carnes jugosas a la plancha en
            Av. J.J. Elías 430. Pide para comer aquí, llevar o por delivery.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={THE_CROWN_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#2A241E] bg-[#141210] px-4 py-2.5 text-sm font-medium text-[#FAF6EE] transition-colors hover:border-[#D4A843] hover:text-[#D4A843]"
            >
              <Instagram className="h-4 w-4 text-[#D4A843]" />
              <span>{THE_CROWN_INFO.instagramHandle}</span>
            </a>

            <a
              href={THE_CROWN_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#2A241E] bg-[#141210] px-4 py-2.5 text-sm font-medium text-[#FAF6EE] transition-colors hover:border-[#D4A843] hover:text-[#D4A843]"
            >
              <TikTokIcon className="h-4 w-4 text-[#D4A843]" />
              <span>{THE_CROWN_INFO.tiktokHandle}</span>
            </a>

            <a
              href={THE_CROWN_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#2A241E] bg-[#141210] px-4 py-2.5 text-sm font-medium text-[#FAF6EE] transition-colors hover:border-[#D4A843] hover:text-[#D4A843]"
            >
              <span>Facebook Oficial</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#D4A843]" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Animated Continuous Food Carousel Strip */}
      <div className="mt-14 relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0B0A09] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0B0A09] to-transparent" />

        <div className="overflow-hidden pointer-events-none select-none">
          <div className="animate-marquee gap-4">
            {marqueeItems.map((photo, index) => (
              <div
                key={`${photo.label}-${index}`}
                className="group relative w-56 shrink-0 overflow-hidden rounded-xl border border-[#2A241E] bg-[#141210] sm:w-64"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0A09]/95 via-[#0B0A09]/45 to-transparent p-3">
                  <span className="text-xs font-semibold text-[#FAF6EE]">{photo.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
