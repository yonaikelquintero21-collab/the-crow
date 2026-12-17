import React from 'react';
import { MapPin, Clock, Phone, Mail, Instagram, ExternalLink } from 'lucide-react';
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

export const LocationFooter: React.FC = () => {
  return (
    <footer
      id="ubicacion"
      className="border-t border-[#2A241E] bg-[#0F0D0B] pt-16 pb-10 text-[#D6CEC2]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/crown-logo.jpg"
                alt="The Crown Logo"
                className="h-12 w-12 rounded-full border border-[#D4A843]/60 object-cover"
              />
              <div>
                <h2 className="font-display text-xl font-bold text-[#FAF6EE]">
                  {THE_CROWN_INFO.brand}
                </h2>
                <p className="text-xs font-medium text-[#D4A843]">
                  {THE_CROWN_INFO.subtitle}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#B8AFA3]">
              Jugos naturales, sánguches artesanales, pollo crocante y hamburguesas Royal preparados
              al momento en Ica.
            </p>
          </div>

          {/* Hours Column */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#FAF6EE]">
              <Clock className="h-4 w-4 text-[#D4A843]" />
              <span>Horarios de Atención</span>
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              {THE_CROWN_INFO.hours.map((h) => (
                <div key={h.days}>
                  <p className="font-semibold text-[#FAF6EE]">{h.days}</p>
                  <p className="text-[#B8AFA3]">Mañana: {h.morning}</p>
                  <p className="text-[#B8AFA3]">Noche: {h.evening}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#FAF6EE]">
              <Phone className="h-4 w-4 text-[#D4A843]" />
              <span>Contacto &amp; Delivery</span>
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A843]" />
                <a
                  href={THE_CROWN_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4A843] transition-colors"
                >
                  {THE_CROWN_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4A843]" />
                <a
                  href={THE_CROWN_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#FAF6EE] hover:text-[#D4A843] tabular-nums transition-colors"
                >
                  {THE_CROWN_INFO.phoneFull}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4A843]" />
                <a
                  href={`mailto:${THE_CROWN_INFO.email}`}
                  className="break-all hover:text-[#D4A843] transition-colors"
                >
                  {THE_CROWN_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Socials Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#FAF6EE]">
              Síguenos en Redes
            </h3>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <a
                href={THE_CROWN_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#D4A843] transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#D4A843]" />
                <span>Instagram: {THE_CROWN_INFO.instagramHandle}</span>
              </a>
              <a
                href={THE_CROWN_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#D4A843] transition-colors"
              >
                <TikTokIcon className="h-4 w-4 text-[#D4A843]" />
                <span>TikTok: {THE_CROWN_INFO.tiktokHandle}</span>
              </a>
              <a
                href={THE_CROWN_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#D4A843] transition-colors"
              >
                <ExternalLink className="h-4 w-4 text-[#D4A843]" />
                <span>Facebook: /icathecrown</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#2A241E] pt-6 text-xs text-[#8E8579] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {THE_CROWN_INFO.brand} — {THE_CROWN_INFO.subtitle}. Todos
            los derechos reservados.
          </p>
          <p>Av. J.J. Elías 430, Ica, Perú</p>
        </div>
      </div>
    </footer>
  );
};
