import { motion } from 'framer-motion';
import { Compass, Quote, Star, TrendingUp } from 'lucide-react';
import { GUEST_VOICES, SOURCE_AUDIT } from '../data/bnbData';

export function SourceIntelligence() {
  return (
    <section id="intel" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Multi-source Nashik Research Dossier */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1a4d3e]/12 border border-[#1a4d3e]/25 font-mono-code text-[11px] uppercase tracking-widest text-[#1a4d3e] mb-4">
            <Compass className="w-3.5 h-3.5" />
            All-Source Brand Intelligence • Nashik
          </div>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#141210]">
            Why This Flagship <span className="italic text-[#1a4d3e]">Exists</span>
          </h2>
          <p className="mt-3 max-w-2xl text-[#5a5248] text-base">
            Synthesized from Swiggy Dineout, EazyDiner, District/Zomato, Restaurant Guru,
            AllEvents, <span className="font-mono-code text-xs">r/nashik</span>, and{' '}
            <span className="font-mono-code text-xs">@binge_n_balance</span>.
          </p>
        </div>

        <div className="flex items-center gap-6 px-5 py-3.5 rounded-2xl bg-[#ebe3d5]/80 border border-[#141210]/10">
          <div>
            <div className="font-mono-code text-[10px] uppercase text-[#5a5248]">
              Blended Score
            </div>
            <div className="font-serif-editorial text-2xl font-bold text-[#141210] flex items-center gap-1">
              4.6 <Star className="w-4 h-4 fill-[#d95d39] text-[#d95d39]" />
            </div>
          </div>
          <div className="h-8 w-px bg-[#141210]/15" />
          <div>
            <div className="font-mono-code text-[10px] uppercase text-[#5a5248]">
              Cost for Two
            </div>
            <div className="font-mono-code text-lg font-semibold text-[#141210]">₹700–₹1,000</div>
          </div>
        </div>
      </div>

      {/* Audit Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
        {SOURCE_AUDIT.map((entry, idx) => (
          <motion.div
            key={entry.platform}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: idx * 0.08 }}
            className="p-6 rounded-3xl bg-[#ebe3d5]/55 border border-[#141210]/12 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="font-display font-bold text-base text-[#141210]">
                  {entry.platform}
                </span>
                <span className="font-mono-code text-[11px] px-2.5 py-1 rounded-full bg-[#141210] text-[#f4efe6]">
                  {entry.ratingOrSignal}
                </span>
              </div>
              <p className="text-xs font-mono-code uppercase tracking-wider text-[#d95d39] mt-2">
                {entry.status}
              </p>
              <p className="text-sm text-[#5a5248] mt-3 leading-relaxed">{entry.findings}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#141210]/10 flex items-start gap-2.5 text-xs text-[#1a4d3e]">
              <TrendingUp className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong>Web Solution:</strong> {entry.opportunity}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Nashik Guest Voices */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {GUEST_VOICES.map((voice, idx) => (
          <motion.blockquote
            key={idx}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: idx * 0.09 }}
            className="p-6 rounded-3xl bg-[#141210] text-[#f4efe6] flex flex-col justify-between relative overflow-hidden"
          >
            <Quote className="w-8 h-8 text-[#c8a25a]/25 mb-3" />
            <p className="font-serif-editorial text-lg leading-snug text-[#f4efe6]/92">
              &ldquo;{voice.quote}&rdquo;
            </p>
            <footer className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <div>
                <div className="font-semibold text-[#f4efe6]">{voice.author}</div>
                <div className="font-mono-code text-[#f4efe6]/55 text-[11px]">{voice.source}</div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#d95d39]/25 text-[#f1a988] font-mono-code text-[11px]">
                {voice.tag}
              </span>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
