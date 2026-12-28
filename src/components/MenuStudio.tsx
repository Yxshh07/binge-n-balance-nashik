import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Leaf, Plus, Minus, Search, Sparkles, Clock } from 'lucide-react';
import { CAFE_EXTRA_STAPLES, MENU_ITEMS, type MenuItem } from '../data/bnbData';

interface MenuStudioProps {
  cart: Record<string, number>;
  onUpdateCart: (id: string, delta: number) => void;
  onOpenTray: () => void;
}

const CATEGORIES: Array<'All' | MenuItem['category']> = [
  'All',
  'Awadhi & Kebabs',
  'Continental & Bistro',
  'Brews & Shakes',
  'Desserts',
];

export function MenuStudio({ cart, onUpdateCart, onOpenTray }: MenuStudioProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | MenuItem['category']>('All');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'binge' | 'balance'>('all');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (dietFilter === 'veg' && !item.isVeg) return false;
      if (dietFilter === 'binge' && item.polarity !== 'binge') return false;
      if (dietFilter === 'balance' && item.polarity !== 'balance') return false;
      if (
        query.trim() &&
        !`${item.name} ${item.description} ${item.category}`
          .toLowerCase()
          .includes(query.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, dietFilter, query]);

  const totalItemsInCart = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <section id="menu" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141210]/5 border border-[#141210]/15 font-mono-code text-[11px] uppercase tracking-widest text-[#d95d39] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Awadhi Fire × Continental Craft
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#141210] leading-[1.04]">
            The Binge &amp; Balance <span className="italic text-[#d95d39]">Kitchen</span>
          </h2>
          <p className="mt-4 max-w-2xl text-[#5a5248] text-base sm:text-lg">
            Signature plates and chilled pours photographed in our golden-hour travertine aesthetic—add
            dishes to your table tray and attach them directly to your 3D lounge reservation.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#5a5248] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search kebabs, burger, coffee..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#ebe3d5]/70 border border-[#141210]/15 text-sm text-[#141210] placeholder:text-[#5a5248]/70 focus:outline-none focus:border-[#d95d39] transition"
            />
          </div>
          {totalItemsInCart > 0 && (
            <button
              onClick={onOpenTray}
              className="px-5 py-2.5 rounded-full bg-[#141210] text-[#f4efe6] font-mono-code text-xs uppercase tracking-wider hover:bg-[#d95d39] transition cursor-pointer shadow-lg self-start sm:self-auto whitespace-nowrap"
            >
              Table Tray ({totalItemsInCart})
            </button>
          )}
        </div>
      </div>

      {/* Category & Polarity Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#141210]/12">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                  active
                    ? 'text-[#f4efe6]'
                    : 'text-[#141210]/75 hover:text-[#141210] bg-[#ebe3d5]/60'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menuCatPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#141210]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: 'All Plates' },
              { id: 'veg', label: 'Pure Veg' },
              { id: 'binge', label: 'Binge Mood' },
              { id: 'balance', label: 'Balance Mood' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              onClick={() => setDietFilter(f.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono-code transition cursor-pointer border ${
                dietFilter === f.id
                  ? 'bg-[#d95d39] text-[#f4efe6] border-[#d95d39]'
                  : 'bg-transparent text-[#5a5248] border-[#141210]/15 hover:border-[#141210]/40'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid with Real AI Dish Photography */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => {
            const qty = cart[item.id] || 0;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="group relative flex flex-col sm:flex-row gap-5 p-4 sm:p-5 rounded-3xl bg-[#ebe3d5]/55 hover:bg-[#ebe3d5]/90 border border-[#141210]/10 hover:border-[#c8a25a]/70 transition-colors shadow-sm"
              >
                {/* AI-Generated Dish Image */}
                <div className="relative w-full sm:w-44 h-52 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-[#141210]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <span
                    className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono-code uppercase tracking-wider backdrop-blur-md ${
                      item.isVeg
                        ? 'bg-[#1a4d3e]/90 text-[#f4efe6]'
                        : 'bg-[#d95d39]/90 text-[#f4efe6]'
                    }`}
                  >
                    {item.isVeg ? (
                      <Leaf className="w-2.5 h-2.5" />
                    ) : (
                      <Flame className="w-2.5 h-2.5" />
                    )}
                    {item.isVeg ? 'Veg' : 'Non-Veg'}
                  </span>
                  {item.signature && (
                    <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#f4efe6]/92 text-[#141210] text-[10px] font-mono-code font-semibold uppercase tracking-wider">
                      BNB Signature
                    </span>
                  )}
                </div>

                {/* Dish Details + Actions */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#d95d39]">
                        {item.category}
                      </span>
                      <span className="font-mono-code font-bold text-lg text-[#141210] shrink-0">
                        ₹{item.price}
                      </span>
                    </div>

                    <h3 className="font-serif-editorial text-xl font-semibold text-[#141210] mt-1 group-hover:text-[#d95d39] transition-colors leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5a5248] mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3.5 border-t border-[#141210]/10">
                    <div className="flex items-center gap-3 text-[11px] text-[#5a5248] font-mono-code">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#c8a25a]" />
                        {item.prepTime}
                      </span>
                      <span className="hidden xl:inline truncate max-w-[170px]">
                        Pair: <strong className="text-[#141210]">{item.pairWith}</strong>
                      </span>
                    </div>

                    {qty === 0 ? (
                      <button
                        onClick={() => onUpdateCart(item.id, 1)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141210] text-[#f4efe6] text-xs font-mono-code uppercase tracking-wider hover:bg-[#d95d39] transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 bg-[#141210] text-[#f4efe6] rounded-full px-2 py-1">
                        <button
                          onClick={() => onUpdateCart(item.id, -1)}
                          className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                          aria-label={`Remove one ${item.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono-code text-xs px-1.5">{qty}</span>
                        <button
                          onClick={() => onUpdateCart(item.id, 1)}
                          className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                          aria-label={`Add one more ${item.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Also Fresh at the Bistro Counter */}
      <div className="mt-10 p-5 sm:p-6 rounded-3xl bg-[#ebe3d5]/45 border border-[#141210]/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#d95d39]">
            Full Cafe Counter Lineup
          </span>
          <p className="font-serif-editorial text-lg font-medium text-[#141210] mt-0.5">
            Also served daily at Makhmalabad &amp; Thatte Nagar
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {CAFE_EXTRA_STAPLES.map((staple) => (
            <span
              key={staple}
              className="px-3 py-1.5 rounded-full bg-[#f4efe6] border border-[#141210]/12 text-xs text-[#141210]/85"
            >
              {staple}
            </span>
          ))}
        </div>
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-16 rounded-3xl border border-dashed border-[#141210]/20 mt-8">
          <p className="font-serif-editorial text-2xl text-[#141210]">
            No plates matched &ldquo;{query}&rdquo;
          </p>
          <button
            onClick={() => {
              setActiveCategory('All');
              setDietFilter('all');
              setQuery('');
            }}
            className="mt-4 px-5 py-2 rounded-full bg-[#141210] text-[#f4efe6] text-xs font-mono-code uppercase cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
