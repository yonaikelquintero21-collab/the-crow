import React, { useState } from 'react';
import { ShoppingBag, Phone, Menu, X, Instagram } from 'lucide-react';
import { THE_CROWN_INFO } from '../data/menuData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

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

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Especialidades', href: '#especialidades' },
    { label: 'La Carta', href: '#carta' },
    { label: 'El Local', href: '#local' },
    { label: 'Horarios y Contacto', href: '#ubicacion' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#2A241E] bg-[#0B0A09]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="flex items-center gap-3 group">
          <img
            src="/images/crown-logo.jpg"
            alt="Logo The Crown Juguería y Sanguchería Peruana"
            className="h-11 w-11 rounded-full border border-[#D4A843]/60 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div>
            <span className="font-display block text-2xl font-extrabold uppercase tracking-tight leading-none text-[#FAF6EE]">
              THE <span className="text-[#D4A843]">CROWN</span>
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#B8AFA3] mt-0.5">
              Juguería y Sanguchería · Ica
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#D6CEC2] transition-colors hover:text-[#D4A843]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={THE_CROWN_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @thecrownica"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#2A241E] text-[#D6CEC2] transition-colors hover:border-[#D4A843] hover:text-[#D4A843] sm:inline-flex"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <a
            href={THE_CROWN_INFO.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok @the.crown.ica"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#2A241E] text-[#D6CEC2] transition-colors hover:border-[#D4A843] hover:text-[#D4A843] sm:inline-flex"
          >
            <TikTokIcon className="h-4 w-4" />
          </a>

          <a
            href={THE_CROWN_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-[#D4A843]/40 px-3.5 py-2 text-xs font-semibold text-[#D4A843] transition-colors hover:bg-[#D4A843]/10 md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4A843] px-4 py-2 text-sm font-semibold text-[#0B0A09] shadow-md transition-all hover:bg-[#E9C46A] active:scale-[0.98]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Pedido</span>
            {cartCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0B0A09] px-1.5 text-xs font-bold text-[#D4A843] tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2A241E] text-[#FAF6EE] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#2A241E] bg-[#110F0D] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#FAF6EE] hover:bg-[#1C1916] hover:text-[#D4A843]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t border-[#2A241E] pt-3">
              <a
                href={THE_CROWN_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D6CEC2] hover:text-[#D4A843]"
              >
                <Instagram className="h-4 w-4" />
                {THE_CROWN_INFO.instagramHandle}
              </a>
              <a
                href={THE_CROWN_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D6CEC2] hover:text-[#D4A843]"
              >
                <TikTokIcon className="h-4 w-4" />
                {THE_CROWN_INFO.tiktokHandle}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
