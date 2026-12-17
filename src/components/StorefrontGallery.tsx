import React from 'react';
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
  const galleryPhotos = [
    {
      src: '/images/royal-gourmet.jpg',
      alt: 'Royal Gourmet de The Crown',
      label: 'Royal Gourmet',
    },
    {
      src: '/images/doble-carne.jpg',
      alt: 'Doble Carne Royal',
      label: 'Doble Carne',
    },
    {
      src: '/images/triple-peruano.jpg',
      alt: 'Triple Peruano Clásico',
      label: 'Triple Peruano',
    },
    {
      src: '/images/batido-cremoso.jpg',
      alt: 'Jugos y Batidos Naturales',
      label: 'Jugos & Batidos',
    },
  ];

  return (
    <section id="local" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Real Storefront Photo */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#2A241E] bg-[#141210]">
            <img
              src="/images/crown-cover.jpg"
              alt="Fachada de The Crown Juguería y Sanguchería Peruana en Av. J.J. Elías 430, Ica"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="border-t border-[#2A241E] bg-[#141210] px-5 py-4 flex items-center justify-between gap-4">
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
        </div>

        {/* Brand Story & Socials */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#FAF6EE] sm:text-4xl">
            Sabor Peruano en el Corazón de Ica
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#D6CEC2]">
            En <strong className="text-[#FAF6EE]">The Crown</strong> combinamos la tradición de la
            juguería peruana de frutas frescas con sánguches y hamburguesas artesanales hechos al
            instante. Ya sea para empezar la mañana o disfrutar una cena con amigos, te esperamos
            en nuestra esquina de la Av. J.J. Elías.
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
        </div>
      </div>

      {/* Photo Strip */}
      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {galleryPhotos.map((photo) => (
          <div
            key={photo.label}
            className="group relative overflow-hidden rounded-xl border border-[#2A241E] bg-[#141210]"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0A09]/90 via-[#0B0A09]/40 to-transparent p-3">
              <span className="text-xs font-semibold text-[#FAF6EE]">{photo.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
