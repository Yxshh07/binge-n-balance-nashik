import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Clock,
  Coffee,
  Gamepad2,
  MapPin,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { FLAGSHIP_VENUE } from './data/bnbData';
import { CafeSceneGallery } from './components/CafeSceneGallery';
import { MenuStudio } from './components/MenuStudio';
import { ReservationStudio } from './components/ReservationStudio';
import { OrderTrayDrawer } from './components/OrderTrayDrawer';
import { SourceIntelligence } from './components/SourceIntelligence';
import { LocationMapSection } from './components/LocationMapSection';

export function App() {
  const [cart, setCart] = useState<Record<string, number>>({
    'galauti-kebab': 1,
    'peach-hour-cooler': 2,
  });
  const [trayOpen, setTrayOpen] = useState(false);
  const [nashikTime, setNashikTime] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateClock = () => {
      try {
        const str = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setNashikTime(str);
      } catch {
        setNashikTime('Open Daily');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleUpdateCart = (id: string, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const totalCartItems = Object.values(cart).reduce((a, b) => a + b, 0);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#f4efe6] text-[#141210] selection:bg-[#d95d39] selection:text-[#f4efe6]">
      {/* Subtle Paper Grain Overlay (desktop only to prevent mobile scroll jitter) */}
      <div className="grain-overlay hidden md:block fixed inset-0 z-40 pointer-events-none" />

      {/* Top Equilibrium Scroll Bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#d95d39] via-[#c8a25a] to-[#1a4d3e] origin-left z-50"
      />

      {/* Floating Pill Navigation */}
      <header className="sticky top-2.5 sm:top-3 z-40 px-3 sm:px-8 max-w-7xl mx-auto">
        <nav className="w-full px-3 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#f4efe6]/90 backdrop-blur-xl border border-[#141210]/12 shadow-lg flex items-center justify-between gap-2 sm:gap-4 overflow-hidden">
          <a href="#" className="flex items-center gap-2 sm:gap-3 group min-w-0">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#141210] text-[#f4efe6] flex items-center justify-center font-display font-extrabold text-[11px] sm:text-xs tracking-tighter group-hover:bg-[#d95d39] transition-colors shrink-0">
              BNB
            </span>
            <div className="leading-tight min-w-0">
              <span className="font-display font-bold text-[13px] sm:text-base tracking-tight block truncate">
                Binge N Balance
              </span>
              <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#5a5248] hidden sm:block">
                Nashik • {nashikTime || '09:00–23:30'}
              </span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-6 text-xs font-mono-code uppercase tracking-wider text-[#5a5248] whitespace-nowrap">
            <button onClick={() => scrollToSection('duality')} className="hover:text-[#141210] cursor-pointer whitespace-nowrap">
              The Cafe
            </button>
            <button onClick={() => scrollToSection('menu')} className="hover:text-[#141210] cursor-pointer whitespace-nowrap">
              Menu
            </button>
            <button onClick={() => scrollToSection('reserve')} className="hover:text-[#141210] cursor-pointer whitespace-nowrap">
              Lounge Map 3D
            </button>
            <button onClick={() => scrollToSection('locations')} className="hover:text-[#141210] cursor-pointer whitespace-nowrap">
              Google Map
            </button>
            <button onClick={() => scrollToSection('intel')} className="hover:text-[#141210] cursor-pointer whitespace-nowrap">
              Nashik Audit
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              onClick={() => setTrayOpen(true)}
              className="relative px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-[#ebe3d5] hover:bg-[#e1d6c2] border border-[#141210]/12 text-[11px] sm:text-xs font-mono-code flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
              aria-label="Open pre-order tray"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#d95d39]" />
              <span className="hidden sm:inline">Tray</span>
              <span className="px-1.5 py-0.2 rounded-full bg-[#141210] text-[#f4efe6] text-[10px]">
                {totalCartItems}
              </span>
            </button>

            <button
              onClick={() => scrollToSection('reserve')}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#141210] hover:bg-[#d95d39] text-[#f4efe6] text-[11px] sm:text-xs font-mono-code uppercase tracking-wider transition cursor-pointer whitespace-nowrap"
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Seat</span>
            </button>
          </div>
        </nav>
      </header>

      {/* HERO — Editorial Typography + Real AI Cafe Scenes Showcase */}
      <section className="relative pt-10 pb-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Typography Column */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#ebe3d5] border border-[#141210]/12 text-[11px] font-mono-code uppercase tracking-widest text-[#141210]"
            >
              <span className="w-2 h-2 rounded-full bg-[#d95d39] animate-pulse" />
              Makhmalabad Road • Nashik
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif-editorial text-5xl sm:text-6xl font-semibold tracking-tight leading-[0.98] text-[#141210]"
            >
              Feast in <span className="italic text-[#d95d39]">Fire</span>.<br />
              Unwind in <span className="italic text-[#1a4d3e]">Play</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="text-base sm:text-lg text-[#5a5248] max-w-xl leading-relaxed"
            >
              Nashik’s dual-identity sanctuary. Indulge in charcoal-smoked Awadhi Galauti kebabs,
              Mutton Kheema Pav, and cold coffees—then step through the archway to emerald-baize
              snooker tables, PlayStation 5 pods, or sunset meetups at{' '}
              <strong>The Peach Hour</strong>.
            </motion.p>

            {/* Quick Cafe Highlights Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="grid grid-cols-3 gap-2 sm:gap-3 pt-1"
            >
              <div className="p-2.5 sm:p-3 rounded-2xl bg-[#ebe3d5]/65 border border-[#141210]/10">
                <div className="font-mono-code text-[10px] uppercase text-[#5a5248]">Rating</div>
                <div className="font-serif-editorial text-base sm:text-lg font-bold text-[#141210]">4.6 ★</div>
              </div>
              <div className="p-2.5 sm:p-3 rounded-2xl bg-[#ebe3d5]/65 border border-[#141210]/10">
                <div className="font-mono-code text-[10px] uppercase text-[#5a5248]">For Two</div>
                <div className="font-mono-code text-xs sm:text-sm font-bold text-[#141210] mt-0.5">₹800</div>
              </div>
              <div className="p-2.5 sm:p-3 rounded-2xl bg-[#ebe3d5]/65 border border-[#141210]/10">
                <div className="font-mono-code text-[10px] uppercase text-[#5a5248]">Gaming</div>
                <div className="font-mono-code text-[11px] sm:text-xs font-bold text-[#1a4d3e] mt-1 whitespace-nowrap">
                  Snooker + PS5
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <button
                onClick={() => scrollToSection('reserve')}
                className="px-7 py-4 rounded-full bg-[#d95d39] hover:bg-[#c14d2b] text-[#f4efe6] font-display font-bold text-xs uppercase tracking-wider shadow-xl shadow-[#d95d39]/25 flex items-center gap-2 transition cursor-pointer"
              >
                Explore 3D Lounge &amp; Book
                <ArrowDownRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="px-7 py-4 rounded-full bg-transparent hover:bg-[#141210] hover:text-[#f4efe6] border border-[#141210]/25 text-[#141210] font-display font-bold text-xs uppercase tracking-wider transition cursor-pointer"
              >
                Explore Menu
              </button>
            </motion.div>
          </div>

          {/* Right Cafe Scenes Interactive Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="lg:col-span-7"
          >
            <CafeSceneGallery />
          </motion.div>
        </div>
      </section>

      {/* Kinetic Ticker Strip */}
      <div className="border-y border-[#141210]/12 bg-[#ebe3d5]/65 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 font-mono-code text-xs uppercase tracking-widest text-[#141210]/80">
          {[
            'Awadhi Galauti Kebabs',
            '•',
            'Emerald Tournament Snooker',
            '•',
            'Mutton Kheema & Buttered Pav',
            '•',
            'PlayStation 5 Lounge Pods',
            '•',
            'The Peach Hour @ 5:30 PM',
            '•',
            'Signature Cold Coffee',
            '•',
            'Belgian 70% Dark Chocolate Shake',
            '•',
            'Awadhi Galauti Kebabs',
            '•',
            'Emerald Tournament Snooker',
            '•',
            'Mutton Kheema & Buttered Pav',
            '•',
            'PlayStation 5 Lounge Pods',
            '•',
            'The Peach Hour @ 5:30 PM',
            '•',
          ].map((word, i) => (
            <span key={i} className={word === '•' ? 'text-[#d95d39]' : ''}>
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* DUALITY EDITORIAL SHOWCASE — Cafe & Culinary Scenes */}
      <section id="duality" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono-code text-[11px] uppercase tracking-widest text-[#d95d39]">
              Spatial Architecture × Culinary Duality
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-semibold tracking-tight mt-2">
              Two Worlds Under <span className="italic">One Roof</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5a5248]">
            Most cafes pick either food or games. Binge N Balance pairs slow-cooked bistro comfort
            with Nashik’s finest casual snooker and PlayStation hangout.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(
            [
              {
                image: './images/binge_n_balance_interior_golden_hour_1798480046760.jpg',
                tag: '01 / Main Bistro & Snooker',
                title: 'Sunlit Terracotta Arches & Cue Lounge',
                desc: 'Warm limestone plaster, fluted walnut booths, and an arched passage opening straight onto tournament-grade emerald snooker tables.',
                badge: '09:00 AM — 11:30 PM',
              },
              {
                image: './images/mutton_kheema_pav_v2_1798480099279.jpg',
                tag: '02 / The Binge',
                title: 'Awadhi Smoke Meets Continental Craft',
                desc: 'Slow-simmered Mutton Kheema Pav, Galauti Chicken Kebabs, and double-crust smash burgers served fresh to your table or gaming pod.',
                badge: '₹700–₹1,000 for two',
              },
              {
                image: './images/peach_hour_cooler_1798480124341.jpg',
                tag: '03 / Espresso & Craft Coolers',
                title: 'Peach Hour Coolers & Cold Coffees',
                desc: 'Signature hibiscus-peach rosemary fizzes, whipped Chikmagalur cold coffees, and 70% Belgian dark chocolate thick shakes.',
                badge: 'All-Day Brew Bar',
              },
              {
                image: './images/peach_hour_window_alcove_1798480082024.jpg',
                tag: '04 / The Balance',
                title: 'The Peach Hour & Window Nooks',
                desc: 'Golden-hour community meetups, date booths by arched windows, and private group tables at our Makhmalabad Road sanctuary.',
                badge: 'Ganga Wadi, Makhmalabad',
              },
            ] as const
          ).map((card, idx) => (
            <motion.article
              key={card.tag}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08 }}
              className="group rounded-[2rem] overflow-hidden bg-[#ebe3d5]/60 border border-[#141210]/12 hover:border-[#c8a25a] transition-all shadow-sm"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#141210]">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#141210]/85 backdrop-blur-md text-[#f4efe6] font-mono-code text-[10px] uppercase tracking-wider">
                  {card.tag}
                </div>
                <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-[#f4efe6]/92 backdrop-blur-md text-[#141210] font-mono-code text-[10px] font-semibold">
                  {card.badge}
                </div>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="font-serif-editorial text-2xl font-semibold text-[#141210]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-[#5a5248] leading-relaxed">{card.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* MENU STUDIO */}
      <MenuStudio
        cart={cart}
        onUpdateCart={handleUpdateCart}
        onOpenTray={() => setTrayOpen(true)}
      />

      {/* REFINED 3D SPATIAL LOUNGE RESERVATION */}
      <ReservationStudio cart={cart} />

      {/* GOOGLE MAPS LOCATION INTEGRATION & BIG SQUARE VIEWPORT */}
      <LocationMapSection onJumpToReserve={() => scrollToSection('reserve')} />

      {/* ALL-SOURCE INTELLIGENCE & NASHIK VOICES */}
      <SourceIntelligence />

      {/* NASHIK OUTLETS FOOTER */}
      <footer className="bg-[#141210] text-[#f4efe6] pt-20 pb-12 px-4 sm:px-8 border-t border-[#c8a25a]/25">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d95d39]/20 text-[#f1a988] font-mono-code text-[11px] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Binge N Balance • Nashik
              </div>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold">
                Come hungry. Leave balanced.
              </h2>
              <p className="text-sm text-[#f4efe6]/65 max-w-md leading-relaxed">
                Follow live Peach Hour event drops, weekend snooker challenges, and new seasonal
                bistro pours on Instagram.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://www.instagram.com/binge_n_balance/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-[#d95d39] text-xs font-mono-code transition"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  @binge_n_balance
                </a>
                <button
                  onClick={() => scrollToSection('reserve')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#c8a25a] text-[#141210] font-semibold text-xs font-mono-code cursor-pointer"
                >
                  <Gamepad2 className="w-4 h-4" />
                  Reserve Now
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.04] border border-white/10 space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#c8a25a]">
                    {FLAGSHIP_VENUE.badge}
                  </span>
                  <span className="font-mono-code text-xs text-[#e88d67]">
                    {FLAGSHIP_VENUE.rating} • {FLAGSHIP_VENUE.costForTwo} for two
                  </span>
                </div>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold">
                  {FLAGSHIP_VENUE.name}
                </h3>
                <p className="text-sm text-[#f4efe6]/75 flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#d95d39] shrink-0 mt-0.5" />
                  <span>
                    {FLAGSHIP_VENUE.address} — <em>{FLAGSHIP_VENUE.landmark}</em>
                  </span>
                </p>
                <div className="text-xs text-[#f4efe6]/70 flex items-center justify-between gap-3 flex-wrap font-mono-code">
                  <span className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#c8a25a]" />
                    {FLAGSHIP_VENUE.hours}
                  </span>
                  <a
                    href={FLAGSHIP_VENUE.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#e88d67] hover:underline"
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
                <div className="pt-2 flex flex-wrap gap-2">
                  {FLAGSHIP_VENUE.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1.5 rounded-full bg-black/35 text-[11px] font-mono-code text-[#f4efe6]/80"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-[#f4efe6]/50">
            <span className="flex items-center gap-2">
              <Coffee className="w-3.5 h-3.5 text-[#c8a25a]" />
              Binge N Balance (BNB) Nashik — Flagship Interactive Web Demo
            </span>
            <span>Ganga Wadi, Makhmalabad Rd • Open 09:00 AM – 11:30 PM</span>
          </div>
        </div>
      </footer>

      {/* Pre-Order Table Tray Slide-Over */}
      <OrderTrayDrawer
        isOpen={trayOpen}
        onClose={() => setTrayOpen(false)}
        cart={cart}
        onUpdateCart={handleUpdateCart}
        onProceedToReserve={() => scrollToSection('reserve')}
      />
    </div>
  );
}

export default App;
