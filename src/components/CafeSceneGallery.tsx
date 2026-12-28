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
      className="relative rounded-[2.2rem] bg-[#141210] border border-[#c8a25a]/35 shadow-2xl overflow-hidden"
    >
      {/* Main Interactive Cafe Scene Frame */}
      <div className="relative h-[380px] sm:h-[460px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/25 to-black/20" />
          </motion.div>
        </AnimatePresence>

        {/* Top Scene Telemetry Pill */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#141210]/80 backdrop-blur-md border border-white/15 text-[11px] font-mono-code uppercase tracking-wider text-[#f4efe6]">
            <MapPin className="w-3.5 h-3.5 text-[#d95d39]" />
            {current.eyebrow}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f4efe6]/90 backdrop-blur-md text-[11px] font-mono-code font-semibold text-[#141210]">
            <Sparkles className="w-3 h-3 text-[#d95d39]" />
            {current.tag}
          </span>
        </div>

        {/* Bottom Editorial Caption */}
        <div className="absolute bottom-4 left-5 right-5 z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + '-text'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#f4efe6] leading-tight">
                {current.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#f4efe6]/80 mt-1.5 max-w-lg leading-relaxed">
                {current.caption}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Scene Switcher Tabs */}
      <div className="grid grid-cols-3 border-t border-white/10 bg-[#181512]">
        {CAFE_SCENES.map((scene, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative px-3 py-3.5 text-left transition cursor-pointer border-r last:border-r-0 border-white/10 ${
                active ? 'bg-[#d95d39]/15 text-[#f4efe6]' : 'text-[#f4efe6]/55 hover:text-[#f4efe6]/90'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="cafeSceneBar"
                  className="absolute top-0 left-0 right-0 h-0.5 bg-[#d95d39]"
                />
              )}
              <span className="block font-mono-code text-[10px] sm:text-[11px] uppercase tracking-wider truncate">
                {scene.tabLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
