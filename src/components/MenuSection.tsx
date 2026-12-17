import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { MENU_ITEMS, MenuCategory, MenuItem } from '../data/menuData';

interface MenuSectionProps {
  onAddItem: (item: MenuItem, variant?: string) => void;
}

const CATEGORIES: ('Todo' | MenuCategory)[] = [
  'Todo',
  'Sánguches & Burgers',
  'Combos & Platos',
  'Jugos & Batidos',
];

const INITIAL_VISIBLE_COUNT = 6;

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddItem }) => {
  const [activeCategory, setActiveCategory] = useState<'Todo' | MenuCategory>('Todo');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [addedId, setAddedId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'Todo' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const isSearching = searchQuery.trim().length > 0;
  const visibleItems =
    showAll || isSearching || filteredItems.length <= INITIAL_VISIBLE_COUNT
      ? filteredItems
      : filteredItems.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMore = !showAll && !isSearching && filteredItems.length > INITIAL_VISIBLE_COUNT;

  const handleAdd = (item: MenuItem) => {
    const variant = selectedVariants[item.id] ?? item.variants?.[0];
    onAddItem(item, variant);
    setAddedId(item.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === item.id ? null : prev));
    }, 1100);
  };

  return (
    <section
      id="carta"
      className="perf-section border-t border-[#2A241E] bg-[#0F0D0B] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#FAF6EE] sm:text-5xl">
              Nuestra <span className="text-[#D4A843]">Carta</span>
            </h2>
            <p className="mt-2 max-w-xl text-base text-[#B8AFA3]">
              Elige tus sánguches, burgers y jugos favoritos. Todo preparado al momento y listo para
              pedir por WhatsApp.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B8AFA3]" />
            <input
              id="menu-search"
              name="menu-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar sánguche, jugo, pollo..."
              aria-label="Buscar en la carta"
              className="w-full rounded-xl border border-[#2A241E] bg-[#161310] py-2.5 pl-10 pr-4 text-sm text-[#FAF6EE] placeholder:text-[#8E8579] focus:border-[#D4A843] focus:outline-none"
            />
          </div>
        </motion.div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Categorías del menú">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setShowAll(false);
                }}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#D4A843] text-[#0B0A09]'
                    : 'border border-[#2A241E] bg-[#161310] text-[#D6CEC2] hover:border-[#D4A843]/50 hover:text-[#FAF6EE]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Grid with Left-to-Right Slide Animation */}
        {visibleItems.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#2A241E] bg-[#141210] p-10 text-center">
            <p className="text-base font-medium text-[#FAF6EE]">
              No encontramos productos para &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('Todo');
              }}
              className="mt-4 text-sm font-semibold text-[#D4A843] hover:underline"
            >
              Ver toda la carta
            </button>
          </div>
        ) : (
          <>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item, idx) => {
                const activeVariant = selectedVariants[item.id] ?? item.variants?.[0];
                const isJustAdded = addedId === item.id;

                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, x: -28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.8,
                      delay: Math.min((idx % 3) * 0.12, 0.24),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#2A241E] bg-[#141210] transition-colors hover:border-[#D4A843]/40"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#1C1916]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {item.badge && (
                        <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0B0A09]/85 px-3 py-1 text-xs font-semibold text-[#D4A843] border border-[#D4A843]/30">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B8AFA3]">
                          {item.category}
                        </span>
                        <h3 className="font-display mt-1 text-2xl font-bold uppercase tracking-tight text-[#FAF6EE]">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#B8AFA3]">
                          {item.description}
                        </p>

                        {/* Variant Selector */}
                        {item.variants && item.variants.length > 0 && (
                          <div className="mt-4">
                            <span className="block text-[11px] font-medium text-[#8E8579] mb-1.5">
                              Elige tu opción:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {item.variants.map((variant) => {
                                const selected = activeVariant === variant;
                                return (
                                  <button
                                    key={variant}
                                    type="button"
                                    onClick={() =>
                                      setSelectedVariants((prev) => ({
                                        ...prev,
                                        [item.id]: variant,
                                      }))
                                    }
                                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                                      selected
                                        ? 'bg-[#D4A843]/20 text-[#E9C46A] border border-[#D4A843]'
                                        : 'bg-[#1C1916] text-[#B8AFA3] border border-[#2A241E] hover:text-[#FAF6EE]'
                                    }`}
                                  >
                                    {variant}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#241F1A] pt-4">
                        <span className="text-xs font-medium text-[#B8AFA3]">
                          Consultar precio al pedir
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAdd(item)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                            isJustAdded
                              ? 'bg-[#2E7D32] text-[#FAF6EE]'
                              : 'bg-[#D4A843] text-[#0B0A09] hover:bg-[#E9C46A]'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Agregado</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              <span>Agregar</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Ver más / Ver menos Toggle */}
            {(hasMore || (showAll && filteredItems.length > INITIAL_VISIBLE_COUNT)) && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D4A843] bg-[#161310] px-7 py-3.5 text-sm font-bold text-[#D4A843] transition-colors hover:bg-[#D4A843] hover:text-[#0B0A09]"
                >
                  {showAll ? (
                    <>
                      <span>Ver menos</span>
                      <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <span>Ver más ({filteredItems.length - INITIAL_VISIBLE_COUNT} opciones más)</span>
                      <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
