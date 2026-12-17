import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Sparkles } from 'lucide-react';
import { MENU_ITEMS, MenuItem } from '../data/menuData';

interface FeaturedCombosProps {
  onAddItem: (item: MenuItem, variant?: string) => void;
}

export const FeaturedCombos: React.FC<FeaturedCombosProps> = ({ onAddItem }) => {
  const comboReal = MENU_ITEMS.find((i) => i.id === 'combo-real')!;
  const royalGourmet = MENU_ITEMS.find((i) => i.id === 'royal-gourmet')!;
  const polloCrocante = MENU_ITEMS.find((i) => i.id === 'pollo-crocante')!;

  return (
    <section id="especialidades" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 max-w-2xl"
      >
        <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#FAF6EE] sm:text-5xl">
          Especialidades <span className="text-[#D4A843]">de la Casa</span>
        </h2>
        <p className="mt-3 text-base text-[#B8AFA3]">
          Sánguches cargados, pollo extra crocante y jugos naturales bien fríos para cualquier hora
          del día.
        </p>
      </motion.div>

      {/* Asymmetric editorial layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Large Feature Panel */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="group relative overflow-hidden rounded-2xl border border-[#2A241E] bg-[#141210] lg:col-span-7 flex flex-col justify-between"
        >
          <div className="relative h-72 sm:h-80 overflow-hidden">
            <img
              src={comboReal.image}
              alt={comboReal.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/20 to-transparent" />
            <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-[#D4A843] px-3 py-1 text-xs font-bold text-[#0B0A09]">
              <Sparkles className="h-3.5 w-3.5" />
              Más Pedido
            </span>
          </div>

          <div className="p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-[#FAF6EE] sm:text-3xl">
              {comboReal.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#D6CEC2] sm:text-base">
              {comboReal.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D4A843]">
                Ideal para desayuno o cena
              </span>
              <button
                type="button"
                onClick={() => onAddItem(comboReal, 'Con Royal Gourmet')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4A843] px-5 py-2.5 text-sm font-bold text-[#0B0A09] transition-colors hover:bg-[#E9C46A]"
              >
                <Plus className="h-4 w-4" />
                <span>Agregar Combo</span>
              </button>
            </div>
          </div>
        </motion.article>

        {/* Right Stack of Two Secondary Features */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {[royalGourmet, polloCrocante].map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, delay: idx * 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#2A241E] bg-[#141210] sm:flex-row lg:flex-row"
            >
              <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-auto sm:w-44">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#FAF6EE]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8AFA3] line-clamp-3">
                    {item.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#D4A843]">
                    {item.badge ?? 'De la Plancha'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddItem(item, item.variants?.[0])}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A843]/50 px-3.5 py-1.5 text-xs font-semibold text-[#D4A843] transition-colors hover:bg-[#D4A843] hover:text-[#0B0A09]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Agregar</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
