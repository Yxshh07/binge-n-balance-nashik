import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Check,
  CircleDot,
  Clock,
  Copy,
  Gamepad2,
  MapPin,
  Navigation,
  Sparkles,
  Sun,
  Users,
  Utensils,
} from 'lucide-react';
import {
  BRANCHES,
  type BranchId,
  FLOOR_SEATS,
  MENU_ITEMS,
  TIME_SLOTS,
  type ZoneType,
} from '../data/bnbData';
import { ReserveFloor3D } from './ReserveFloor3D';

interface ReservationStudioProps {
  cart: Record<string, number>;
}

interface ConfirmedBooking {
  code: string;
  branchId: BranchId;
  seatLabel: string;
  zoneName: string;
  date: string;
  slot: string;
  guests: number;
  guestName: string;
  phone: string;
  gamingHours: number;
  preOrderTotal: number;
  gamingTotal: number;
}

const ZONE_FILTERS: Array<{ id: 'all' | ZoneType; label: string }> = [
  { id: 'all', label: 'All Spaces' },
  { id: 'bistro', label: 'Bistro Dining' },
  { id: 'peach', label: 'Peach Nooks' },
  { id: 'snooker', label: 'Snooker Arena' },
  { id: 'playstation', label: 'PS5 Pods' },
  { id: 'community', label: 'Group Tables' },
];

function ZoneIcon({ zone }: { zone: ZoneType }) {
  if (zone === 'snooker') return <CircleDot className="w-4 h-4 text-[#2fa07c]" />;
  if (zone === 'playstation') return <Gamepad2 className="w-4 h-4 text-[#c8a25a]" />;
  if (zone === 'peach') return <Sun className="w-4 h-4 text-[#e88d67]" />;
  if (zone === 'community') return <Users className="w-4 h-4 text-[#c8a25a]" />;
  return <Utensils className="w-4 h-4 text-[#d95d39]" />;
}

export function ReservationStudio({ cart }: ReservationStudioProps) {
  const [branchId, setBranchId] = useState<BranchId>('makhmalabad');
  const [activeZone, setActiveZone] = useState<'all' | ZoneType>('all');

  const branchSeats = useMemo(
    () => FLOOR_SEATS.filter((s) => s.branchId === branchId),
    [branchId]
  );

  const visibleSeats = useMemo(
    () =>
      activeZone === 'all'
        ? branchSeats
        : branchSeats.filter((s) => s.zone === activeZone),
    [branchSeats, activeZone]
  );

  const [selectedSeatId, setSelectedSeatId] = useState<string>('M-S1');
  const activeSeat = useMemo(
    () => branchSeats.find((s) => s.id === selectedSeatId) || branchSeats[0],
    [branchSeats, selectedSeatId]
  );

  const [date, setDate] = useState<string>(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  });
  const [slot, setSlot] = useState<string>('05:30 PM (Peach Hour)');
  const [guests, setGuests] = useState<number>(4);
  const [gamingHours, setGamingHours] = useState<number>(1);
  const [guestName, setGuestName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const [copied, setCopied] = useState(false);

  const handleBranchSwitch = (id: BranchId) => {
    setBranchId(id);
    setActiveZone('all');
    const firstSeat = FLOOR_SEATS.find((s) => s.branchId === id);
    if (firstSeat) setSelectedSeatId(firstSeat.id);
    setConfirmed(null);
  };

  const handleZoneChange = (zone: 'all' | ZoneType) => {
    setActiveZone(zone);
    if (zone !== 'all') {
      const match = branchSeats.find((s) => s.zone === zone);
      if (match) setSelectedSeatId(match.id);
    }
  };

  const preOrderLines = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        return item ? { item, qty } : null;
      })
      .filter(Boolean) as Array<{ item: (typeof MENU_ITEMS)[number]; qty: number }>;
  }, [cart]);

  const preOrderTotal = preOrderLines.reduce((acc, l) => acc + l.item.price * l.qty, 0);
  const gamingTotal = activeSeat.addOnPrice ? activeSeat.addOnPrice * gamingHours : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !phone.trim()) return;
    const rand = Math.floor(1000 + Math.random() * 9000);
    setConfirmed({
      code: `BNB-${branchId === 'makhmalabad' ? 'MK' : 'TN'}-${rand}`,
      branchId,
      seatLabel: activeSeat.label,
      zoneName: activeSeat.zoneName,
      date,
      slot,
      guests,
      guestName: guestName.trim(),
      phone: phone.trim(),
      gamingHours: activeSeat.addOnPrice ? gamingHours : 0,
      preOrderTotal,
      gamingTotal,
    });
  };

  const copyCode = () => {
    if (!confirmed) return;
    navigator.clipboard?.writeText(confirmed.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const branch = BRANCHES[branchId];

  const availableZoneFilters = useMemo(() => {
    const zonesPresent = new Set(branchSeats.map((s) => s.zone));
    return ZONE_FILTERS.filter((f) => f.id === 'all' || zonesPresent.has(f.id));
  }, [branchSeats]);

  return (
    <section
      id="reserve"
      className="relative py-24 px-4 sm:px-8 bg-[#121417] text-[#f4efe6] overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#d95d39]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#1a4d3e]/25 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading + Branch Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c8a25a]/15 border border-[#c8a25a]/30 font-mono-code text-[11px] uppercase tracking-widest text-[#c8a25a] mb-4">
              <Gamepad2 className="w-3.5 h-3.5" />
              BNB Spatial Lounge Twin
            </div>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.06]">
              Choose Your <span className="italic text-[#e88d67]">Table, Nook, or Cue Bay</span>
            </h2>
            <p className="mt-3 text-[#f4efe6]/70 max-w-2xl text-sm sm:text-base">
              Walk the interactive 3D floor of Makhmalabad &amp; Thatte Nagar before you arrive.
              Filter by zone, switch camera viewpoints, and lock your exact spot directly.
            </p>
          </div>

          <div className="inline-flex p-1.5 rounded-2xl bg-[#1c1f24] border border-white/10 self-start">
            {(Object.keys(BRANCHES) as BranchId[]).map((id) => {
              const active = branchId === id;
              return (
                <button
                  key={id}
                  onClick={() => handleBranchSwitch(id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#d95d39] text-[#f4efe6] shadow-md'
                      : 'text-[#f4efe6]/65 hover:text-[#f4efe6]'
                  }`}
                >
                  {BRANCHES[id].shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Branch Address + Zone Filter Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-white/[0.04] border border-white/10 mb-8 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-2.5 text-[#f4efe6]/85">
            <MapPin className="w-4 h-4 text-[#d95d39] shrink-0" />
            <span>
              <strong>{branch.name}:</strong> {branch.address} ({branch.landmark})
            </span>
            <a
              href={branch.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#d95d39] text-[11px] font-mono-code text-[#f4efe6] transition"
            >
              <Navigation className="w-3 h-3" />
              Google Maps
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {availableZoneFilters.map((zf) => (
              <button
                key={zf.id}
                type="button"
                onClick={() => handleZoneChange(zf.id)}
                className={`px-3 py-1.5 rounded-full font-mono-code text-[11px] transition cursor-pointer border ${
                  activeZone === zf.id
                    ? 'bg-[#c8a25a] text-[#141210] border-[#c8a25a] font-semibold'
                    : 'bg-black/25 text-[#f4efe6]/70 border-white/10 hover:text-[#f4efe6]'
                }`}
              >
                {zf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main 3D Floor + Booking Console Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Refined 3D Lounge Explorer + Seat Roster */}
          <div className="lg:col-span-7 space-y-5">
            <ReserveFloor3D
              branchId={branchId}
              seats={branchSeats}
              selectedSeatId={activeSeat.id}
              activeZone={activeZone}
              onSelectSeat={(sid) => {
                setSelectedSeatId(sid);
                setConfirmed(null);
              }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {visibleSeats.map((s) => {
                const isSel = s.id === activeSeat.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSelectedSeatId(s.id);
                      setConfirmed(null);
                    }}
                    className={`text-left p-4 rounded-2xl border transition cursor-pointer ${
                      isSel
                        ? 'bg-[#d95d39]/18 border-[#d95d39] shadow-lg ring-1 ring-[#d95d39]/40'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-[#f4efe6] flex items-center gap-2 min-w-0">
                        <ZoneIcon zone={s.zone} />
                        <span className="truncate">{s.label}</span>
                      </span>
                      <span className="font-mono-code text-[11px] text-[#c8a25a] whitespace-nowrap shrink-0">
                        {s.capacity}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-2">
                      <span className="text-xs text-[#f4efe6]/60">
                        {s.zoneName} • {s.availableSlots.length} slots open
                      </span>
                      {s.addOnLabel && (
                        <span className="font-mono-code text-[10px] px-2 py-0.5 rounded-full bg-[#1a4d3e] text-[#9de2cb]">
                          {s.addOnLabel}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 cols: Reservation Form or Digital Boarding Pass */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {!confirmed ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  onSubmit={handleSubmit}
                  className="p-6 sm:p-7 rounded-3xl bg-[#1a1d21] border border-white/12 shadow-2xl space-y-5"
                >
                  <div className="pb-4 border-b border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#e88d67]">
                        Selected Lounge Spot
                      </span>
                      <span className="font-mono-code text-[11px] text-[#c8a25a]">
                        {activeSeat.id}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-2xl font-semibold mt-1">
                      {activeSeat.label}
                    </h3>
                    <p className="text-xs text-[#f4efe6]/65 mt-1">{activeSeat.vibeNote}</p>
                  </div>

                  {/* Date & Guest Count */}
                  <div className="grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="flex items-center gap-1.5 text-xs font-mono-code text-[#f4efe6]/70 mb-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#c8a25a]" /> Date
                      </span>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#121417] border border-white/15 text-sm text-[#f4efe6] focus:outline-none focus:border-[#d95d39]"
                      />
                    </label>

                    <label className="block">
                      <span className="flex items-center gap-1.5 text-xs font-mono-code text-[#f4efe6]/70 mb-1.5">
                        <Users className="w-3.5 h-3.5 text-[#c8a25a]" /> Party Size
                      </span>
                      <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#121417] border border-white/15">
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-sm cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-mono-code text-sm">{guests} Guests</span>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(10, g + 1))}
                          className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-sm cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </label>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-mono-code text-[#f4efe6]/70 mb-2">
                      <Clock className="w-3.5 h-3.5 text-[#c8a25a]" /> Select Time Slot
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {TIME_SLOTS.map((t) => {
                        const isAvail = activeSeat.availableSlots.includes(t);
                        const active = slot === t;
                        const mobileLabel = t.includes('Peach Hour') ? '05:30 PM • Peach' : t;
                        return (
                          <button
                            key={t}
                            type="button"
                            disabled={!isAvail}
                            onClick={() => setSlot(t)}
                            className={`px-2.5 sm:px-3 py-2 rounded-xl text-[11px] sm:text-xs font-mono-code text-left border transition whitespace-nowrap truncate ${
                              !isAvail
                                ? 'opacity-35 cursor-not-allowed border-white/5 bg-white/[0.02] line-through'
                                : active
                                ? 'bg-[#d95d39] border-[#d95d39] text-[#f4efe6] cursor-pointer'
                                : 'bg-[#121417] border-white/12 text-[#f4efe6]/80 hover:border-[#c8a25a] cursor-pointer'
                            }`}
                          >
                            <span className="sm:hidden">{mobileLabel}</span>
                            <span className="hidden sm:inline">{t}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional Gaming Duration */}
                  {activeSeat.addOnPrice && (
                    <div className="p-3.5 rounded-2xl bg-[#1a4d3e]/30 border border-[#2a7b62]/50">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono-code text-[#9de2cb]">
                          {activeSeat.addOnLabel}
                        </span>
                        <div className="flex items-center gap-2">
                          {[1, 2, 3].map((hr) => (
                            <button
                              key={hr}
                              type="button"
                              onClick={() => setGamingHours(hr)}
                              className={`px-2.5 py-1 rounded-lg font-mono-code text-xs cursor-pointer ${
                                gamingHours === hr
                                  ? 'bg-[#c8a25a] text-[#141210] font-semibold'
                                  : 'bg-black/30 text-[#f4efe6]/80'
                              }`}
                            >
                              {hr}h
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Attached Pre-order summary */}
                  {preOrderLines.length > 0 && (
                    <div className="p-3.5 rounded-2xl bg-[#d95d39]/12 border border-[#d95d39]/35 text-xs">
                      <div className="flex items-center justify-between font-mono-code text-[#e88d67]">
                        <span className="flex items-center gap-1.5">
                          <Utensils className="w-3.5 h-3.5" /> Pre-Order Attached (
                          {preOrderLines.reduce((a, b) => a + b.qty, 0)} items)
                        </span>
                        <span>₹{preOrderTotal}</span>
                      </div>
                      <p className="text-[#f4efe6]/70 mt-1 truncate">
                        {preOrderLines.map((l) => `${l.qty}× ${l.item.name}`).join(', ')}
                      </p>
                    </div>
                  )}

                  {/* Guest Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Your Name"
                      className="px-3.5 py-2.5 rounded-xl bg-[#121417] border border-white/15 text-sm text-[#f4efe6] placeholder:text-[#f4efe6]/40 focus:outline-none focus:border-[#d95d39]"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="WhatsApp / Mobile"
                      className="px-3.5 py-2.5 rounded-xl bg-[#121417] border border-white/15 text-sm text-[#f4efe6] placeholder:text-[#f4efe6]/40 focus:outline-none focus:border-[#d95d39]"
                    />
                  </div>

                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Note (e.g. Birthday, FIFA, Peach Hour)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#121417] border border-white/15 text-sm text-[#f4efe6] placeholder:text-[#f4efe6]/40 focus:outline-none focus:border-[#d95d39]"
                  />

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-[#d95d39] hover:bg-[#e86e4a] text-[#f4efe6] font-display font-bold tracking-wide text-sm uppercase transition shadow-lg shadow-[#d95d39]/25 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Confirm Direct Reservation
                    {gamingTotal + preOrderTotal > 0
                      ? ` • Est. ₹${gamingTotal + preOrderTotal}`
                      : ''}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="boarding-pass"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 sm:p-8 rounded-3xl bg-[#f4efe6] text-[#141210] shadow-2xl border-2 border-[#c8a25a] relative overflow-hidden"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-dashed border-[#141210]/25">
                    <div>
                      <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#d95d39]">
                        BNB Direct Lounge Pass
                      </span>
                      <h3 className="font-serif-editorial text-2xl font-bold mt-0.5">
                        Spot Locked, {confirmed.guestName}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#1a4d3e] text-[#f4efe6] flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="my-5 p-4 rounded-2xl bg-[#141210] text-[#f4efe6] flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono-code uppercase text-[#c8a25a]">
                        Reservation Code
                      </div>
                      <div className="font-mono-code text-2xl font-bold tracking-wider mt-0.5">
                        {confirmed.code}
                      </div>
                    </div>
                    <button
                      onClick={copyCode}
                      className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono-code flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <dl className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <dt className="font-mono-code uppercase text-[#5a5248]">Nashik Outlet</dt>
                      <dd className="font-semibold mt-0.5">
                        {BRANCHES[confirmed.branchId].shortName}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono-code uppercase text-[#5a5248]">Spot</dt>
                      <dd className="font-semibold mt-0.5">{confirmed.seatLabel}</dd>
                    </div>
                    <div>
                      <dt className="font-mono-code uppercase text-[#5a5248]">Date &amp; Time</dt>
                      <dd className="font-semibold mt-0.5">
                        {confirmed.date} • {confirmed.slot}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono-code uppercase text-[#5a5248]">Party</dt>
                      <dd className="font-semibold mt-0.5">{confirmed.guests} Guests</dd>
                    </div>
                  </dl>

                  {(confirmed.gamingTotal > 0 || confirmed.preOrderTotal > 0) && (
                    <div className="mt-5 pt-4 border-t border-dashed border-[#141210]/20 text-xs space-y-1 font-mono-code">
                      {confirmed.gamingTotal > 0 && (
                        <div className="flex justify-between">
                          <span>Gaming Bay ({confirmed.gamingHours}h)</span>
                          <span>₹{confirmed.gamingTotal}</span>
                        </div>
                      )}
                      {confirmed.preOrderTotal > 0 && (
                        <div className="flex justify-between">
                          <span>Kitchen Pre-Order</span>
                          <span>₹{confirmed.preOrderTotal}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-bold text-sm pt-1 text-[#d95d39]">
                        <span>Pay at Bistro</span>
                        <span>₹{confirmed.gamingTotal + confirmed.preOrderTotal}</span>
                      </div>
                    </div>
                  )}

                  <p className="mt-5 text-[11px] text-[#5a5248]">
                    Present code <strong>{confirmed.code}</strong> at arrival or DM{' '}
                    <strong>@binge_n_balance</strong> to tweak your setup. Demo reservation state is
                    active in your session.
                  </p>

                  <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={BRANCHES[confirmed.branchId].directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#1a4d3e] hover:bg-[#236551] text-[#f4efe6] font-mono-code text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Google Maps Directions
                    </a>
                    <button
                      onClick={() => setConfirmed(null)}
                      className="flex-1 py-2.5 px-4 rounded-xl border border-[#141210]/25 hover:bg-[#141210] hover:text-[#f4efe6] font-mono-code text-xs uppercase tracking-wider transition cursor-pointer"
                    >
                      Modify Slot
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
