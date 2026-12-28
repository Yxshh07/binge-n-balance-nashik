import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, ShoppingBag, X, ArrowRight } from 'lucide-react';
import { MENU_ITEMS } from '../data/bnbData';

interface OrderTrayDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Record<string, number>;
  onUpdateCart: (id: string, delta: number) => void;
  onProceedToReserve: () => void;
}

export function OrderTrayDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateCart,
  onProceedToReserve,
}: OrderTrayDrawerProps) {
  const lines = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      return item ? { item, qty } : null;
    })
    .filter(Boolean) as Array<{ item: (typeof MENU_ITEMS)[number]; qty: number }>;

  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="fixed inset-y-0 right-0 w-full max-w-[min(26rem,100%)] box-border bg-[#f4efe6] text-[#141210] z-50 shadow-2xl flex flex-col border-l border-[#141210]/15 overflow-hidden"
          >
            <div className="p-6 border-b border-[#141210]/12 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#d95d39]" />
                <h3 className="font-serif-editorial text-2xl font-semibold">Table Pre-Order Tray</h3>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-[#141210]/8 hover:bg-[#141210] hover:text-[#f4efe6] flex items-center justify-center transition cursor-pointer"
                aria-label="Close tray"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {lines.length === 0 ? (
                <div className="text-center py-20 text-[#5a5248]">
                  <p className="font-serif-editorial text-xl text-[#141210]">Your tray is empty</p>
                  <p className="text-sm mt-2">
                    Add Awadhi kebabs, cold coffees, or late-night bites from the menu to pre-stage
                    your table order.
                  </p>
                </div>
              ) : (
                lines.map(({ item, qty }) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-[#ebe3d5]/65 border border-[#141210]/10 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <h4 className="font-medium text-sm text-[#141210] truncate">{item.name}</h4>
                      <span className="font-mono-code text-xs text-[#5a5248]">
                        ₹{item.price} each
                      </span>
                    </div>
                    <div className="flex items-center gap-2 bg-[#141210] text-[#f4efe6] rounded-full px-2 py-1 shrink-0">
                      <button
                        onClick={() => onUpdateCart(item.id, -1)}
                        className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono-code text-xs px-1">{qty}</span>
                      <button
                        onClick={() => onUpdateCart(item.id, 1)}
                        className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {lines.length > 0 && (
              <div className="p-6 border-t border-[#141210]/12 bg-[#ebe3d5]/50 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5a5248]">Estimated Bistro Subtotal</span>
                  <span className="font-mono-code text-xl font-bold">₹{subtotal}</span>
                </div>
                <p className="text-xs text-[#1a4d3e] font-mono-code">
                  Zero aggregator markup — attach directly to your 3D seat reservation.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onProceedToReserve();
                  }}
                  className="w-full py-3.5 rounded-2xl bg-[#141210] hover:bg-[#d95d39] text-[#f4efe6] font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  Attach to Seat Reservation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
