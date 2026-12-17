import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SectionLink {
  id: string;
  label: string;
}

const SECTIONS: SectionLink[] = [
  { id: 'especialidades', label: 'Especialidades' },
  { id: 'noches', label: 'Noches' },
  { id: 'carta', label: 'La Carta' },
  { id: 'local', label: 'El Local' },
  { id: 'ubicacion', label: 'Contacto' },
];

export const ScrollNavBar: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>('especialidades');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setVisible(y > 360);

      // Determine active section based on scroll position
      const offset = 180;
      let current = SECTIONS[0].id;
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = sec.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelect = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Navegación rápida por secciones"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed left-0 right-0 top-[70px] z-30 flex justify-center px-3 pointer-events-none"
        >
          <div className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-full border border-[#2A241E] bg-[#110F0D]/95 p-1.5 shadow-xl">
            {SECTIONS.map((sec) => {
              const isActive = activeId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleSelect(sec.id)}
                  className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#D4A843] text-[#0B0A09] shadow-sm'
                      : 'text-[#D6CEC2] hover:bg-[#1C1814] hover:text-[#FAF6EE]'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};
