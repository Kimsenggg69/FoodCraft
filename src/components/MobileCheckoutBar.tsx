import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useDelivery } from '../context/DeliveryContext';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../utils/geoUtils';
import { soundFx } from '../utils/audioFx';

export const MobileCheckoutBar: React.FC = () => {
  const {
    cartCount,
    cartCalculation,
    isCartOpen,
    isCheckoutOpen,
    isTrackingModalOpen,
    selectedDishModal,
    selectedRestaurantModal,
    isAiModalOpen,
    isFavoritesModalOpen,
    isHistoryModalOpen,
    isAddressModalOpen,
    setIsCartOpen,
    t,
  } = useDelivery();

  if (
    cartCount === 0 ||
    isCartOpen ||
    isCheckoutOpen ||
    isTrackingModalOpen ||
    Boolean(selectedDishModal) ||
    Boolean(selectedRestaurantModal) ||
    isAiModalOpen ||
    isFavoritesModalOpen ||
    isHistoryModalOpen ||
    isAddressModalOpen
  ) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        className="sm:hidden fixed bottom-3 left-3 right-3 z-35"
      >
        <button
          type="button"
          onClick={() => {
            soundFx.playTap();
            setIsCartOpen(true);
          }}
          className="w-full min-h-[52px] py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-stone-950 font-black text-sm shadow-xl shadow-amber-500/30 flex items-center justify-between border border-amber-400/40 cursor-pointer transition-transform"
          aria-label={`View Bag with ${cartCount} items totaling ${formatCurrency(cartCalculation.total)}`}
        >
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-xl bg-stone-950 text-amber-400 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: [1, 1.3, 1] }}
                className="absolute -top-1.5 -right-1.5 px-1 py-0.2 min-w-[18px] text-[10px] rounded-full bg-red-600 text-white font-black"
              >
                {cartCount}
              </motion.span>
            </div>
            <span className="font-extrabold text-sm">{t.bag}</span>
          </div>

          <div className="flex items-center gap-2 font-mono">
            <span className="font-black text-base">{formatCurrency(cartCalculation.total)}</span>
            <div className="w-6 h-6 rounded-full bg-stone-950 text-white flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </button>
      </motion.div>
    </AnimatePresence>
  );
};
