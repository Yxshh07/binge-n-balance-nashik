import { useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Compass,
  MapPin,
  Navigation,
  Satellite,
  Map as MapIcon,
} from 'lucide-react';
import { BRANCHES, type BranchId } from '../data/bnbData';

interface LocationMapSectionProps {
  onJumpToReserve: () => void;
}

export function LocationMapSection({ onJumpToReserve }: LocationMapSectionProps) {
  const [selectedBranch, setSelectedBranch] = useState<BranchId>('makhmalabad');
  const [mapType, setMapType] = useState<'m' | 'k'>('m'); // 'm' = roadmap, 'k' = satellite

  const active = BRANCHES[selectedBranch];
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    active.mapQuery
  )}&t=${mapType}&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="locations" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left 6 cols: Nashik Outlet Details & Google Maps Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d95d39]/12 border border-[#d95d39]/25 font-mono-code text-[11px] uppercase tracking-widest text-[#d95d39] mb-4">
              <Compass className="w-3.5 h-3.5" />
              Google Maps • Nashik Locations
            </div>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#141210] leading-[1.06]">
              Find Binge N Balance <span className="italic text-[#d95d39]">On the Map</span>
            </h2>
            <p className="mt-3 text-[#5a5248] text-base leading-relaxed">
              Toggle between our Makhmalabad Road Flagship &amp; Gaming Zone (right opposite Grape
              Embassy Misal) and our Thatte Nagar College Road lounge to preview the exact Google
              Map pin and launch turn-by-turn directions.
            </p>
          </div>

          {/* Branch Selector Cards */}
          <div className="space-y-4">
            {(Object.keys(BRANCHES) as BranchId[]).map((id) => {
              const b = BRANCHES[id];
              const isSelected = selectedBranch === id;
              return (
                <div
                  key={id}
                  onClick={() => setSelectedBranch(id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedBranch(id);
                  }}
                  className={`p-5 sm:p-6 rounded-3xl border transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#141210] text-[#f4efe6] border-[#c8a25a] shadow-xl'
                      : 'bg-[#ebe3d5]/60 text-[#141210] border-[#141210]/12 hover:bg-[#ebe3d5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-code text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        isSelected
                          ? 'bg-[#d95d39] text-[#f4efe6]'
                          : 'bg-[#141210]/10 text-[#5a5248]'
                      }`}
                    >
                      {b.badge}
                    </span>
                    <span
                      className={`font-mono-code text-xs ${
                        isSelected ? 'text-[#c8a25a]' : 'text-[#5a5248]'
                      }`}
                    >
                      {b.coordinates}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial text-2xl font-semibold mt-3">{b.name}</h3>
                  <p
                    className={`text-sm mt-1.5 flex items-start gap-2 ${
                      isSelected ? 'text-[#f4efe6]/80' : 'text-[#5a5248]'
                    }`}
                  >
                    <MapPin className="w-4 h-4 text-[#d95d39] shrink-0 mt-0.5" />
                    <span>
                      {b.address} — <em>{b.landmark}</em>
                    </span>
                  </p>

                  <div className="mt-4 pt-4 border-t border-current/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-code text-xs flex items-center gap-1.5 opacity-80">
                      <Clock className="w-3.5 h-3.5 text-[#c8a25a]" />
                      {b.hours}
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={b.directionsUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono-code transition ${
                          isSelected
                            ? 'bg-[#f4efe6] text-[#141210] hover:bg-[#c8a25a]'
                            : 'bg-[#141210] text-[#f4efe6] hover:bg-[#d95d39]'
                        }`}
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        Directions
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={active.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1a4d3e] hover:bg-[#236551] text-[#f4efe6] font-display font-bold text-xs uppercase tracking-wider transition shadow-lg"
            >
              Open {active.shortName} in Google Maps
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onJumpToReserve}
              className="px-6 py-3.5 rounded-full border border-[#141210]/25 hover:bg-[#141210] hover:text-[#f4efe6] font-display font-bold text-xs uppercase tracking-wider transition cursor-pointer"
            >
              Reserve Spot Here
            </button>
          </div>
        </div>

        {/* Right 6 cols: Prominent BIG SQUARE Google Map Container */}
        <div className="lg:col-span-6">
          <div className="w-full max-w-[600px] mx-auto rounded-[2.2rem] overflow-hidden bg-[#141210] border-2 border-[#c8a25a]/45 shadow-2xl flex flex-col">
            {/* Top Bezel Header & Map/Satellite Toggle (non-overlapping) */}
            <div className="px-4 py-3 bg-[#141210] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/12 text-[11px] font-mono-code uppercase tracking-wider text-[#f4efe6] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#d95d39] animate-pulse" />
                Google Maps • {active.shortName}
              </span>

              <div className="flex items-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/12">
                <button
                  type="button"
                  onClick={() => setMapType('m')}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-mono-code transition cursor-pointer ${
                    mapType === 'm'
                      ? 'bg-[#c8a25a] text-[#141210] font-semibold'
                      : 'text-[#f4efe6]/75 hover:text-[#f4efe6]'
                  }`}
                >
                  <MapIcon className="w-3 h-3" />
                  Map
                </button>
                <button
                  type="button"
                  onClick={() => setMapType('k')}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-mono-code transition cursor-pointer ${
                    mapType === 'k'
                      ? 'bg-[#c8a25a] text-[#141210] font-semibold'
                      : 'text-[#f4efe6]/75 hover:text-[#f4efe6]'
                  }`}
                >
                  <Satellite className="w-3 h-3" />
                  Satellite
                </button>
              </div>
            </div>

            {/* 1:1 Big Square Live Google Map Viewport */}
            <div className="relative aspect-square w-full bg-[#1b1917]">
              <iframe
                key={`${selectedBranch}-${mapType}`}
                title={`Google Map location for ${active.name}`}
                src={embedSrc}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Bottom Bezel Address & Navigate Action */}
            <div className="p-3.5 sm:p-4 bg-[#141210] border-t border-white/10 text-[#f4efe6] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#c8a25a]">
                  {active.coordinates}
                </div>
                <div className="text-xs sm:text-sm font-medium truncate mt-0.5">
                  {active.address}
                </div>
              </div>
              <a
                href={active.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#d95d39] hover:bg-[#e86e4a] text-[#f4efe6] text-xs font-mono-code transition"
              >
                Navigate
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
