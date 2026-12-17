import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ScrollNavBar } from './components/ScrollNavBar';
import { Hero } from './components/Hero';
import { FeaturedCombos } from './components/FeaturedCombos';
import { NightExperienceSection } from './components/NightExperienceSection';
import { MenuSection } from './components/MenuSection';
import { StorefrontGallery } from './components/StorefrontGallery';
import { LocationFooter } from './components/LocationFooter';
import { OrderDrawer, CartEntry } from './components/OrderDrawer';
import { MENU_ITEMS, MenuItem, THE_CROWN_INFO } from './data/menuData';

export function App() {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  const handleAddItem = (item: MenuItem, variant?: string) => {
    const key = `${item.id}::${variant ?? 'default'}`;
    setCart((prev) => {
      const existing = prev.find((e) => e.key === key);
      if (existing) {
        return prev.map((e) =>
          e.key === key ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { key, item, variant, quantity: 1 }];
    });
    setDrawerOpen(true);
  };

  const handleQuickAddCombo = () => {
    const combo = MENU_ITEMS.find((i) => i.id === 'combo-real');
    if (combo) {
      handleAddItem(combo, 'Con Royal Gourmet');
      setDrawerOpen(true);
    }
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.key === key ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0)
    );
  };

  const handleRemove = (key: string) => {
    setCart((prev) => prev.filter((e) => e.key !== key));
  };

  const totalCount = cart.reduce((sum, e) => sum + e.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0A09] text-[#FAF6EE]">
        <Navbar cartCount={totalCount} onOpenCart={() => setDrawerOpen(true)} />
        <ScrollNavBar />

      <main>
        <Hero onQuickAddCombo={handleQuickAddCombo} />
        <FeaturedCombos onAddItem={handleAddItem} />
        <NightExperienceSection />
        <MenuSection onAddItem={handleAddItem} />
        <StorefrontGallery />
      </main>

      <LocationFooter />

      <OrderDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        entries={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCart([])}
      />

      {/* Floating WhatsApp CTA */}
      <a
        href={THE_CROWN_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a The Crown"
        title="WhatsApp The Crown"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#E9C46A]/40 bg-[#D4A843] px-4 py-3 text-sm font-bold text-[#0B0A09] shadow-xl transition-transform hover:scale-105 hover:bg-[#E9C46A]"
      >
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </div>
    </MotionConfig>
  );
}

export default App;
