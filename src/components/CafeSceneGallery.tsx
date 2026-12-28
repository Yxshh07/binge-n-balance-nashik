import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Sparkles } from 'lucide-react';
import { CAFE_SCENES } from '../data/bnbData';

export function CafeSceneGallery() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CAFE_SCENES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = CAFE_SCENES[activeIdx];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative rounded-[1.8rem] sm:rounded-[2.2rem] bg-[#141210] border border-[#c8a25a]/35 shadow-2xl overflow-hidden"
    >
      {/* Main Interactive Cafe Scene Frame */}
      <div className="relative h-[340px] sm:h-[460px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/30 to-black/25" />
          </motion.div>
        </AnimatePresence>

        {/* Top Scene Telemetry Pill (clean single-line on mobile) */}
        <div className="absolute top-3.5 left-3.5 right-3.5 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2 z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141210]/85 backdrop-blur-md border border-white/15 text-[10px] sm:text-[11px] font-mono-code uppercase tracking-wider text-[#f4efe6] whitespace-nowrap truncate max-w-full">
            <MapPin className="w-3 h-3 text-[#d95d39] shrink-0" />
            <span className="truncate">{current.eyebrow}</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f4efe6]/92 backdrop-blur-md text-[11px] font-mono-code font-semibold text-[#141210] whitespace-nowrap shrink-0">
            <Sparkles className="w-3 h-3 text-[#d95d39]" />
            {current.tag}
          </span>
        </div>

        {/* Bottom Editorial Caption */}
        <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5 z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + '-text'}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
            >
              <h2 className="font-serif-editorial text-xl sm:text-3xl font-semibold text-[#f4efe6] leading-tight">
                {current.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#f4efe6]/80 mt-1.5 max-w-lg leading-relaxed line-clamp-2 sm:line-clamp-none">
                {current.caption}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Scene Switcher Tabs (crisp non-truncating mobile labels) */}
      <div className="grid grid-cols-3 border-t border-white/10 bg-[#181512]">
        {CAFE_SCENES.map((scene, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative px-2 sm:px-3 py-3 sm:py-3.5 text-center sm:text-left transition cursor-pointer border-r last:border-r-0 border-white/10 ${
                active ? 'bg-[#d95d39]/15 text-[#f4efe6]' : 'text-[#f4efe6]/60 hover:text-[#f4efe6]/90'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="cafeSceneBar"
                  className="absolute top-0 left-0 right-0 h-0.5 bg-[#d95d39]"
                />
              )}
              <span className="sm:hidden block font-mono-code text-[10px] uppercase tracking-wider whitespace-nowrap">
                {scene.mobileTabLabel}
              </span>
              <span className="hidden sm:block font-mono-code text-[11px] uppercase tracking-wider truncate">
                {scene.tabLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
