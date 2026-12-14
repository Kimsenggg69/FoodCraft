import React, { useState, useEffect } from 'react';
import { useDelivery } from '../context/DeliveryContext';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Tag,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  HeartHandshake,
  Truck,
} from 'lucide-react';
import { formatCurrency } from '../utils/geoUtils';
import { PROMO_CODES } from '../data/mockData';
import { SafeImage } from './SafeImage';
import { getLocalizedDish } from '../utils/localizedMenu';

export const CartDrawer: React.FC = () => {
  const {
    t,
    language,
    isCartOpen,
    setIsCartOpen,
    cart,
    cartCount,
    addToCart,
    updateCartQuantity,
    clearCart,
    cartCalculation,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    tipAmount,
    setTipAmount,
    setIsCheckoutOpen,
    restaurants,
  } = useDelivery();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [isCustomTip, setIsCustomTip] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const { subtotal, tax, deliveryFee, serviceFee, discount, tip, total } = cartCalculation;
  const freeDeliveryPromo = PROMO_CODES.find(p => p.discountType === 'free_delivery');
  const freeDeliveryThreshold = freeDeliveryPromo?.minOrderValue || 15;
  const amountToFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
  const freeDeliveryProgress = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

  // Find frequently bought together items
  const currentRestaurantId = cart[0]?.menuItem.restaurantId;
  const currentRestaurant = restaurants.find(r => r.id === currentRestaurantId) || restaurants[0];
  
  const cartDishIds = new Set(cart.map(c => c.menuItem.id));
  const suggestedItems = (currentRestaurant?.menu || [])
    .filter(dish => !cartDishIds.has(dish.id))
    .slice(0, 3);

  const handleApplyPromo = (code: string) => {
    const res = applyPromoCode(code);
    if (res.success) {
      setPromoMessage({ text: res.message, isError: false });
      setPromoInput('');
    } else {
      setPromoMessage({ text: res.message, isError: true });
    }
  };

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const tipOptions = [
    { label: '$2.00', value: 2.0 },
    { label: '$3.00', value: 3.0 },
    { label: '$5.00', value: 5.0 },
    { label: '15%', value: Number((subtotal * 0.15).toFixed(2)) },
    { label: '20%', value: Number((subtotal * 0.2).toFixed(2)) },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-stone-200 animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50/70">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 font-display text-lg">{t.yourBag}</h3>
                <p className="text-xs text-stone-500 tabular-nums">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {cart.length > 0 && (
                <button
                  type="button"
                  id="btn-clear-cart"
                  onClick={clearCart}
                  title="Empty Cart"
                  aria-label="Empty Cart"
                  className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                id="btn-close-cart-drawer"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close Bag"
                className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-xl transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-stone-400 space-y-3">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-300">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-stone-700 text-base">{t.bagEmpty}</h4>
                <p className="text-xs max-w-xs">
                  {t.bagEmptyDesc}
                </p>
              </div>
            ) : (
              <>
                {/* Free Delivery Progress Tracker */}
                {freeDeliveryPromo && deliveryFee > 0 && (
                  <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex items-center gap-1.5 font-bold text-stone-800">
                        <Truck className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        {amountToFreeDelivery > 0 ? (
                          <span className="tabular-nums">
                            Add <span className="text-amber-700 font-black">{formatCurrency(amountToFreeDelivery)}</span> for Free Delivery
                          </span>
                        ) : (
                          <span className="text-emerald-700 font-extrabold">Free Delivery unlocked!</span>
                        )}
                      </span>
                      {amountToFreeDelivery === 0 && (
                        <button
                          type="button"
                          onClick={() => handleApplyPromo(freeDeliveryPromo.code)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-black transition-colors cursor-pointer shrink-0"
                        >
                          Apply
                        </button>
                      )}
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-amber-200/70 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          amountToFreeDelivery === 0 ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                        style={{ width: `${freeDeliveryProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* List of dishes */}
                <div className="space-y-3">
                  {cart.map(item => {
                    const locDish = getLocalizedDish(item.menuItem, language);
                    return (
                      <div
                        key={item.cartItemId}
                        className="p-3.5 rounded-2xl border border-stone-200 bg-white hover:border-amber-300 transition-all space-y-2.5 shadow-2xs"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 overflow-hidden">
                            <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-stone-100">
                              <SafeImage
                                src={item.menuItem.image}
                                alt={locDish.name}
                                fallbackType="default"
                                wrapperClassName="w-full h-full"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="overflow-hidden">
                              <h5 className="font-bold text-stone-900 text-xs truncate">
                                {locDish.name}
                              </h5>
                              <p className="text-xs font-extrabold text-amber-700 mt-0.5 font-mono tabular-nums">
                                {formatCurrency(item.itemTotalPrice)}
                              </p>
                            </div>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 bg-stone-100 px-2.5 py-1 rounded-xl shrink-0">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateCartQuantity(item.cartItemId, -1)}
                              className="p-0.5 text-stone-600 hover:text-stone-900 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold text-stone-900 min-w-3 text-center tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateCartQuantity(item.cartItemId, 1)}
                              className="p-0.5 text-stone-600 hover:text-stone-900 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Selected Options Badges */}
                        {item.selectedOptions.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1 border-t border-stone-100">
                            {item.selectedOptions.map(opt => (
                              <span
                                key={opt.choiceId}
                                className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 text-[10px] font-medium"
                              >
                                {opt.choiceName} {opt.price > 0 ? `(+$${opt.price.toFixed(2)})` : ''}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Special instructions note */}
                        {item.specialInstructions && (
                          <p className="text-[11px] text-stone-500 italic bg-stone-50 p-1.5 rounded-lg border border-stone-100">
                            Note: "{item.specialInstructions}"
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Frequently Bought Together */}
                {suggestedItems.length > 0 && (
                  <div className="pt-3 border-t border-stone-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-stone-900 flex items-center gap-1.5 uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        Frequently Bought Together
                      </span>
                      <span className="text-[10px] text-stone-400 font-bold">Chef Paired</span>
                    </div>

                    <div className="space-y-2">
                      {suggestedItems.map(item => {
                        const locSuggested = getLocalizedDish(item, language);
                        return (
                          <div
                            key={item.id}
                            className="p-2.5 rounded-xl border border-stone-200 bg-stone-50/60 hover:bg-stone-50 flex items-center justify-between gap-3 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 overflow-hidden">
                              <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-stone-200">
                                <SafeImage
                                  src={item.image}
                                  alt={locSuggested.name}
                                  fallbackType="default"
                                  wrapperClassName="w-full h-full"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="overflow-hidden">
                                <p className="text-xs font-bold text-stone-800 truncate">{locSuggested.name}</p>
                                <p className="text-[11px] font-mono font-black text-amber-600 tabular-nums">
                                  {formatCurrency(item.price)}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => addToCart(item, 1, [], '')}
                              className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black shrink-0 transition-transform active:scale-95 cursor-pointer shadow-2xs"
                            >
                              + Add
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Promo Code Section */}
                <div className="pt-2 border-t border-stone-200 space-y-2">
                  <span className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-amber-600" />
                    {t.promoCode}
                  </span>

                  {appliedPromo ? (
                    <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <div>
                          <span className="font-extrabold uppercase">{appliedPromo.code}</span>
                          <p className="text-[11px] text-emerald-700">{appliedPromo.description}</p>
                        </div>
                      </div>
                      <button
                        onClick={removePromoCode}
                        className="text-stone-400 hover:text-red-600 p-1 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={e => setPromoInput(e.target.value.toUpperCase())}
                          onKeyDown={e => {
                            if (e.key === 'Enter' && promoInput.trim()) {
                              e.preventDefault();
                              handleApplyPromo(promoInput);
                            }
                          }}
                          placeholder={t.promoPlaceholder}
                          className="flex-1 px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs font-mono font-bold uppercase focus:bg-white focus:outline-hidden focus:border-amber-500"
                        />
                        <button
                          type="button"
                          id="btn-apply-promo-code"
                          onClick={() => handleApplyPromo(promoInput)}
                          className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
                        >
                          {t.apply}
                        </button>
                      </div>

                      {/* Quick Code Suggestions */}
                      <div className="flex flex-wrap gap-1.5">
                        {PROMO_CODES.map(p => (
                          <button
                            key={p.code}
                            onClick={() => handleApplyPromo(p.code)}
                            className="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[10px] font-bold tracking-wide transition-all cursor-pointer"
                          >
                            + {p.code}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {promoMessage && (
                    <p
                      className={`text-xs ${
                        promoMessage.isError ? 'text-red-600' : 'text-emerald-700'
                      }`}
                    >
                      {promoMessage.text}
                    </p>
                  )}
                </div>

                {/* Courier Tip Selector */}
                <div className="pt-2 border-t border-stone-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                      <HeartHandshake className="w-3.5 h-3.5 text-amber-600" />
                      {t.courierTip}
                    </span>
                    <span className="text-xs font-bold text-amber-700">
                      {formatCurrency(tipAmount)}
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-1.5">
                    {tipOptions.map((opt, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setTipAmount(opt.value);
                          setIsCustomTip(false);
                        }}
                        className={`py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          !isCustomTip && tipAmount === opt.value
                            ? 'bg-amber-500 text-stone-900 shadow-2xs'
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Bottom Total & Checkout Action */}
          {cart.length > 0 && (
            <div className="p-5 bg-stone-50 border-t border-stone-200 space-y-3">
              {/* Financial Calculation Breakdown */}
              <div className="space-y-1.5 text-xs text-stone-600 tabular-nums">
                <div className="flex justify-between">
                  <span>{t.subtotal}</span>
                  <span className="font-semibold text-stone-900 font-mono">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Local VAT (5%)</span>
                  <span className="font-semibold text-stone-900 font-mono">{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.deliveryFee}</span>
                  <span className="font-semibold text-stone-900 font-mono">
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-600 font-bold">{t.freeDelivery}</span>
                    ) : (
                      formatCurrency(deliveryFee)
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t.platformFee}</span>
                  <span className="font-semibold text-stone-900 font-mono">{formatCurrency(serviceFee)}</span>
                </div>
                {tip > 0 && (
                  <div className="flex justify-between text-amber-700 font-medium">
                    <span>{t.courierTip}</span>
                    <span className="font-semibold font-mono">+{formatCurrency(tip)}</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>{t.promoDiscount} ({appliedPromo?.code})</span>
                    <span className="font-mono">-{formatCurrency(discount)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-stone-200 flex justify-between text-base font-extrabold text-stone-950">
                  <span>{t.total}</span>
                  <span className="text-amber-600 font-display font-mono text-lg">{formatCurrency(total)}</span>
                </div>
              </div>

              {/* Checkout Trigger */}
              <button
                type="button"
                id="btn-proceed-to-checkout"
                onClick={handleCheckoutClick}
                className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-stone-950 font-black text-sm shadow-lg shadow-amber-500/25 flex items-center justify-between transition-all cursor-pointer active:scale-98"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-stone-950" />
                  <span>{t.checkout}</span>
                </div>
                <div className="flex items-center gap-1 font-mono tabular-nums">
                  <span className="font-black text-base">{formatCurrency(total)}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t.securePayment}</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
