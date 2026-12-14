import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useDelivery } from '../context/DeliveryContext';
import {
  X,
  CreditCard,
  ShieldCheck,
  Lock,
  MapPin,
  Clock,
  Smartphone,
  Wallet,
  Coins,
  Loader2,
  KeyRound,
  ArrowRight,
  QrCode,
  Calendar,
  Phone,
  AlertCircle,
  ShoppingBag,
} from 'lucide-react';
import { PaymentMethodType } from '../types';
import { formatCurrency } from '../utils/geoUtils';
import { soundFx } from '../utils/audioFx';
import { getLocalizedDish } from '../utils/localizedMenu';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    selectedAddress,
    setIsAddressModalOpen,
    deliveryNotes,
    setDeliveryNotes,
    cart,
    cartCount,
    cartCalculation,
    appliedPromo,
    tipAmount,
    setTipAmount,
    createOrder,
    language,
  } = useDelivery();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('card');
  const [dropoffOption, setDropoffOption] = useState<'door' | 'meet' | 'lobby'>('door');
  const [deliveryTiming, setDeliveryTiming] = useState<'asap' | 'scheduled'>('asap');
  const [scheduledTime, setScheduledTime] = useState('Today, 1:15 PM');

  // Customer Contact Info & Validation
  const [phoneNumber, setPhoneNumber] = useState('+855 12 889 900');
  const [phoneError, setPhoneError] = useState<string | null>(null);

  // Credit Card Form fields
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('883');
  const [cardName] = useState('Alex Sterling');

  // 3D Secure / OTP Simulation state
  const [isProcessing, setIsProcessing] = useState(false);
  const [show3DSecureModal, setShow3DSecureModal] = useState(false);
  const [otpCode, setOtpCode] = useState('849201');
  const [otpVerifying, setOtpVerifying] = useState(false);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isProcessing && !otpVerifying) {
        if (show3DSecureModal) {
          setShow3DSecureModal(false);
        } else {
          setIsCheckoutOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isCheckoutOpen, isProcessing, otpVerifying, show3DSecureModal, setIsCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const { subtotal, tax, deliveryFee, serviceFee, discount, tip, total } = cartCalculation;

  const validatePhone = (num: string): boolean => {
    const clean = num.replace(/\D/g, '');
    if (clean.length < 8) {
      setPhoneError('Please enter a valid phone number (at least 8 digits) for the courier');
      return false;
    }
    setPhoneError(null);
    return true;
  };

  const handleStartPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (isProcessing) return; // Prevent duplicate submissions / double-click

    if (!validatePhone(phoneNumber)) {
      soundFx.playTap();
      return;
    }

    soundFx.playTap();
    setIsProcessing(true);

    if (paymentMethod === 'card') {
      setTimeout(() => {
        setIsProcessing(false);
        setShow3DSecureModal(true);
      }, 700);
    } else if (paymentMethod === 'khqr') {
      // Simulate quick KHQR confirmation
      setTimeout(async () => {
        setIsProcessing(false);
        soundFx.playSuccess();
        await createOrder('khqr');
      }, 1500);
    } else {
      // Direct express checkout (Apple Pay / Google Pay / Cash)
      setTimeout(async () => {
        setIsProcessing(false);
        soundFx.playSuccess();
        await createOrder(paymentMethod);
      }, 1000);
    }
  };

  const handleVerify3DSecure = async () => {
    if (otpVerifying) return;
    soundFx.playTap();
    setOtpVerifying(true);
    setTimeout(async () => {
      setOtpVerifying(false);
      setShow3DSecureModal(false);
      soundFx.playSuccess();
      await createOrder('card', cardNumber.slice(-4) || '4242', 'visa');
    }, 1100);
  };

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-2 sm:p-4 bg-stone-950/80 backdrop-blur-md overflow-y-auto">
      
      {/* 3D Secure / OTP Simulation Sub-Modal */}
      {show3DSecureModal ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 text-stone-800"
        >
          <div className="flex items-center justify-between pb-4 border-b border-stone-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black text-xs shadow-xs">
                VISA
              </div>
              <div>
                <h4 className="font-extrabold text-stone-900 text-sm">Verified by Visa 3D Secure</h4>
                <p className="text-[11px] text-stone-500 font-medium">Bank Authentication Gateway</p>
              </div>
            </div>
            <Lock className="w-4 h-4 text-emerald-600" />
          </div>

          <div className="py-6 space-y-4 text-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto shadow-inner">
              <KeyRound className="w-7 h-7" />
            </div>

            <div>
              <h5 className="font-black text-stone-900 text-base">Enter Authentication OTP Code</h5>
              <p className="text-xs text-stone-500 mt-1 max-w-xs mx-auto">
                A 6-digit security code was sent to your registered mobile number ending in **42.
              </p>
            </div>

            <div className="flex justify-center">
              <input
                type="text"
                value={otpCode}
                onChange={e => setOtpCode(e.target.value)}
                maxLength={6}
                className="w-48 text-center tracking-[0.4em] font-mono text-xl font-black py-2.5 px-4 rounded-2xl bg-stone-100 border border-stone-300 focus:bg-white focus:outline-hidden focus:border-amber-500 shadow-inner"
              />
            </div>

            <div className="text-xs text-stone-500 flex items-center justify-center gap-2">
              <span>Amount: <strong className="text-stone-900 font-mono">{formatCurrency(total)}</strong></span>
              <span>•</span>
              <span>Merchant: <strong>FoodCraft Express</strong></span>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-stone-100">
            <motion.button
              id="btn-confirm-3ds-otp"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleVerify3DSecure}
              disabled={otpVerifying || otpCode.length < 4}
              className="w-full py-3.5 px-4 rounded-2xl bg-stone-950 hover:bg-stone-800 text-white font-black text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-colors"
            >
              {otpVerifying ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authorizing with Bank...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Confirm & Complete Payment</span>
                </>
              )}
            </motion.button>

            <button
              onClick={() => {
                soundFx.playTap();
                setShow3DSecureModal(false);
              }}
              className="w-full py-2 text-xs font-bold text-stone-500 hover:text-stone-800 cursor-pointer"
            >
              Cancel Payment
            </button>
          </div>
        </motion.div>
      ) : (
        /* Main Checkout View */
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] shadow-2xl border border-stone-200 overflow-hidden flex flex-col my-auto"
        >
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-700 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-stone-900 font-display">
                  Secure Checkout
                </h3>
                <p className="text-[11px] sm:text-xs text-stone-500 flex items-center gap-1 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Encrypted Payment Protection
                </p>
              </div>
            </div>

            <button
              type="button"
              id="btn-close-checkout-modal"
              aria-label="Close checkout"
              onClick={() => {
                soundFx.playTap();
                setIsCheckoutOpen(false);
              }}
              className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleStartPayment} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            
            {/* Step 1: Delivery Location & Phone Verification */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-stone-400 uppercase tracking-wider block">
                  1. Delivery Drop-Off Pinpoint
                </span>
                <button
                  type="button"
                  onClick={() => setIsAddressModalOpen(true)}
                  className="text-xs font-bold text-amber-600 hover:underline cursor-pointer"
                >
                  Change Address
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center shrink-0 shadow-xs">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-stone-900 text-sm">
                      {selectedAddress.name}
                    </span>
                    <span className="text-[10px] uppercase font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                      Verified
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 mt-0.5">{selectedAddress.address}</p>
                </div>
              </div>

              {/* Courier Phone Contact Input */}
              <div>
                <label className="text-[11px] font-bold text-stone-700 block mb-1 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-stone-500" />
                  <span>Courier Contact Phone Number *</span>
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={e => {
                    setPhoneNumber(e.target.value);
                    if (phoneError) validatePhone(e.target.value);
                  }}
                  onBlur={() => validatePhone(phoneNumber)}
                  placeholder="+855 12 345 678"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-stone-900 font-mono font-bold focus:outline-hidden ${
                    phoneError ? 'border-rose-500 bg-rose-50/50' : 'border-stone-200 bg-white focus:border-amber-500'
                  }`}
                />
                {phoneError && (
                  <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {phoneError}
                  </p>
                )}
              </div>

              {/* Delivery Timing Options: ASAP or Scheduled */}
              <div>
                <label className="text-[11px] font-bold text-stone-700 block mb-1 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-stone-500" />
                  <span>Delivery Timing</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playTap();
                      setDeliveryTiming('asap');
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      deliveryTiming === 'asap'
                        ? 'bg-amber-500 text-stone-950 border-amber-500 font-black shadow-xs'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    <span>⚡ ASAP (25-35 mins)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playTap();
                      setDeliveryTiming('scheduled');
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      deliveryTiming === 'scheduled'
                        ? 'bg-amber-500 text-stone-950 border-amber-500 font-black shadow-xs'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Schedule for Later</span>
                  </button>
                </div>

                {deliveryTiming === 'scheduled' && (
                  <div className="mt-2 flex gap-2">
                    {['Today, 1:15 PM', 'Today, 6:30 PM', 'Tomorrow, 12:00 PM'].map((slot, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setScheduledTime(slot)}
                        className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          scheduledTime === slot
                            ? 'bg-stone-950 text-white border-stone-950'
                            : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Drop-off options */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[
                  { id: 'door', label: 'Leave at Door', desc: 'Contactless' },
                  { id: 'meet', label: 'Meet Courier', desc: 'Hand off' },
                  { id: 'lobby', label: 'Building Lobby', desc: 'Front desk' },
                ].map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      soundFx.playTap();
                      setDropoffOption(opt.id as any);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      dropoffOption === opt.id
                        ? 'border-amber-500 bg-amber-500/10 text-amber-950 font-bold shadow-2xs'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <p className="text-xs font-black">{opt.label}</p>
                    <p className="text-[10px] text-stone-500 font-medium">{opt.desc}</p>
                  </button>
                ))}
              </div>

              {/* Delivery notes input */}
              <input
                type="text"
                value={deliveryNotes}
                onChange={e => setDeliveryNotes(e.target.value)}
                placeholder="Gate code, door number, special drop-off notes..."
                className="w-full px-4 py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-xs text-stone-800 focus:bg-white focus:outline-hidden focus:border-amber-500 font-medium"
              />
            </div>

            {/* Step 2: Tip Selector */}
            <div className="space-y-2 pt-2 border-t border-stone-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-stone-400 uppercase tracking-wider block">
                  2. Courier Appreciation Tip
                </span>
                <span className="text-xs font-bold text-amber-600">100% goes directly to your driver</span>
              </div>
              <div className="flex gap-2">
                {[0, 1, 2, 3, 5].map(amt => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      soundFx.playTap();
                      setTipAmount(amt);
                    }}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      tipAmount === amt
                        ? 'bg-amber-500 text-stone-950 border-amber-500 font-black shadow-xs'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    {amt === 0 ? 'No Tip' : `$${amt}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Payment Method Selector */}
            <div className="space-y-3 pt-2 border-t border-stone-200">
              <span className="text-xs font-black text-stone-400 uppercase tracking-wider block">
                3. Select Secure Payment Gateway
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {[
                  { id: 'card', label: 'Credit Card', icon: CreditCard },
                  { id: 'khqr', label: 'KHQR Bakong', icon: QrCode },
                  { id: 'apple_pay', label: 'Apple Pay', icon: Smartphone },
                  { id: 'google_pay', label: 'Google Pay', icon: Wallet },
                  { id: 'cash', label: 'Cash on Hand', icon: Coins },
                ].map(method => {
                  const isSelected = paymentMethod === method.id;
                  const Icon = method.icon;
                  return (
                    <motion.button
                      key={method.id}
                      type="button"
                      id={`pay-method-${method.id}`}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        soundFx.playTap();
                        setPaymentMethod(method.id as any);
                      }}
                      className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1 text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'border-stone-950 bg-stone-950 text-white shadow-md'
                          : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-amber-400' : 'text-stone-500'}`} />
                      <span className="text-[11px] font-black">{method.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              {/* KHQR Bakong Interactive QR Code Display */}
              {paymentMethod === 'khqr' && (
                <div className="p-4 rounded-3xl bg-red-50 border border-red-200 text-stone-900 text-center space-y-3">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-red-600 text-white font-black text-xs flex items-center justify-center">
                      KH
                    </div>
                    <span className="text-xs font-extrabold text-red-950 uppercase tracking-wider">
                      National Bakong KHQR Payment
                    </span>
                  </div>

                  {/* Mock SVG QR Code */}
                  <div className="w-36 h-36 mx-auto bg-white p-2.5 rounded-2xl border-2 border-red-500/40 shadow-inner flex flex-col items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-stone-950">
                      <rect width="100" height="100" fill="#fff" />
                      {/* Standard QR pattern approximation */}
                      <rect x="5" y="5" width="25" height="25" fill="#000" />
                      <rect x="9" y="9" width="17" height="17" fill="#fff" />
                      <rect x="13" y="13" width="9" height="9" fill="#000" />

                      <rect x="70" y="5" width="25" height="25" fill="#000" />
                      <rect x="74" y="9" width="17" height="17" fill="#fff" />
                      <rect x="78" y="13" width="9" height="9" fill="#000" />

                      <rect x="5" y="70" width="25" height="25" fill="#000" />
                      <rect x="9" y="74" width="17" height="17" fill="#fff" />
                      <rect x="13" y="78" width="9" height="9" fill="#000" />

                      {/* Random pixel data dots */}
                      <rect x="40" y="10" width="6" height="6" fill="#000" />
                      <rect x="50" y="15" width="6" height="6" fill="#000" />
                      <rect x="45" y="30" width="10" height="10" fill="#dc2626" />
                      <rect x="40" y="50" width="6" height="6" fill="#000" />
                      <rect x="55" y="50" width="6" height="6" fill="#000" />
                      <rect x="70" y="45" width="6" height="6" fill="#000" />
                      <rect x="80" y="60" width="6" height="6" fill="#000" />
                      <rect x="40" y="75" width="8" height="8" fill="#000" />
                      <rect x="60" y="80" width="8" height="8" fill="#000" />
                      <rect x="75" y="80" width="15" height="6" fill="#000" />
                    </svg>
                  </div>

                  <div className="text-xs">
                    <p className="font-extrabold text-stone-900">Scan with ABA, ACLEDA, Wing, or any Bakong App</p>
                    <p className="text-[11px] text-stone-500 font-mono mt-0.5">Amount: {formatCurrency(total)}</p>
                  </div>
                </div>
              )}

              {/* Credit Card Input Form */}
              {paymentMethod === 'card' && (
                <div className="mt-3 p-4 rounded-3xl bg-stone-50 border border-stone-200 space-y-3.5">
                  <div className="h-32 rounded-3xl bg-gradient-to-tr from-stone-950 via-stone-900 to-amber-950 text-white p-4 flex flex-col justify-between shadow-xl relative overflow-hidden border border-white/10">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono font-black tracking-widest text-amber-400">
                        FOODCRAFT BLACK CARD
                      </span>
                      <span className="text-xs font-black italic tracking-widest">VISA</span>
                    </div>
                    <div className="font-mono text-sm tracking-[0.25em] font-black text-amber-100 drop-shadow-sm">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </div>
                    <div className="flex justify-between text-[10px] font-mono font-bold text-stone-400">
                      <span>{cardName.toUpperCase() || 'CARDHOLDER'}</span>
                      <span>EXP: {cardExpiry || 'MM/YY'}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <label className="text-[11px] font-bold text-stone-600 block mb-0.5">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={e => setCardNumber(e.target.value)}
                        placeholder="4242 4242 4242 4242"
                        required
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-xs font-mono font-bold text-stone-900 focus:outline-hidden focus:border-amber-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] font-bold text-stone-600 block mb-0.5">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={e => setCardExpiry(e.target.value)}
                          placeholder="12/28"
                          required
                          className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-xs font-mono font-bold text-stone-900 focus:outline-hidden focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-stone-600 block mb-0.5">Security CVV</label>
                        <input
                          type="password"
                          value={cardCvv}
                          onChange={e => setCardCvv(e.target.value)}
                          placeholder="•••"
                          maxLength={4}
                          required
                          className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-xs font-mono font-bold text-stone-900 focus:outline-hidden focus:border-amber-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'apple_pay' && (
                <div className="p-4 rounded-3xl bg-stone-950 text-white text-center space-y-2">
                  <Smartphone className="w-7 h-7 text-amber-400 mx-auto" />
                  <p className="text-xs font-black">Apple Pay Express Checkout</p>
                  <p className="text-[11px] text-stone-400 font-medium">
                    Authenticate using Touch ID or Face ID upon placing order.
                  </p>
                </div>
              )}

              {paymentMethod === 'google_pay' && (
                <div className="p-4 rounded-3xl bg-blue-50 border border-blue-200 text-blue-900 text-center space-y-2">
                  <Wallet className="w-7 h-7 text-blue-600 mx-auto" />
                  <p className="text-xs font-black">Google Pay One-Tap Checkout</p>
                  <p className="text-[11px] text-blue-700 font-medium">
                    Authorize payment securely via your linked Google wallet.
                  </p>
                </div>
              )}

              {paymentMethod === 'cash' && (
                <div className="p-4 rounded-3xl bg-amber-50 border border-amber-200 text-amber-900 text-center space-y-2">
                  <Coins className="w-7 h-7 text-amber-600 mx-auto" />
                  <p className="text-xs font-black">Cash On Delivery</p>
                  <p className="text-[11px] text-amber-700 font-medium">
                    Hand exact cash ($ or Cambodian Riel) to your courier at the door.
                  </p>
                </div>
              )}
            </div>

            {/* Order Items Summary & Accurate Financial Breakdown */}
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3 text-xs">
              <div className="space-y-1.5 pb-2.5 border-b border-stone-200">
                <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-stone-500">
                  <span className="flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5 text-amber-600" />
                    Order Summary ({cartCount} {cartCount === 1 ? 'item' : 'items'})
                  </span>
                </div>
                <div className="space-y-1 max-h-28 overflow-y-auto pr-1">
                  {cart.map(item => {
                    const locDish = getLocalizedDish(item.menuItem, language);
                    return (
                      <div key={item.cartItemId} className="flex items-center justify-between gap-2 text-stone-700">
                        <span className="truncate">
                          <span className="font-bold text-stone-900 tabular-nums">{item.quantity}×</span> {locDish.name}
                        </span>
                        <span className="font-mono tabular-nums font-semibold text-stone-900 shrink-0">
                          {formatCurrency(item.itemTotalPrice)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5 tabular-nums">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})</span>
                  <span className="font-mono">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Local VAT (5%)</span>
                  <span className="font-mono">{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Delivery Fee</span>
                  <span className="font-mono">{deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Service Fee & Eco-Packaging</span>
                  <span className="font-mono">{formatCurrency(serviceFee)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Promo Discount ({appliedPromo?.code})</span>
                    <span className="font-mono">-{formatCurrency(discount)}</span>
                  </div>
                )}
                {tip > 0 && (
                  <div className="flex justify-between text-amber-700 font-bold">
                    <span>Courier Tip</span>
                    <span className="font-mono">+{formatCurrency(tip)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-stone-200 flex justify-between font-black text-sm text-stone-900">
                  <span>Grand Total</span>
                  <span className="font-mono text-base">{formatCurrency(total)}</span>
                </div>
              </div>
            </div>

            {/* Bottom Checkout CTA */}
            <div className="pt-2">
              <motion.button
                type="submit"
                id="btn-authorize-and-track-order"
                whileHover={{ scale: isProcessing ? 1 : 1.01 }}
                whileTap={{ scale: isProcessing ? 1 : 0.98 }}
                disabled={isProcessing}
                className="w-full py-4 px-5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-sm shadow-xl shadow-amber-500/25 flex items-center justify-between transition-all cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-2 w-full">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing Payment & Launching Courier...</span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-stone-950" />
                      <span>Place Order & Launch Live GPS</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono">
                      <span className="font-black text-base">{formatCurrency(total)}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </>
                )}
              </motion.button>
            </div>
          </form>

        </motion.div>
      )}
    </div>
  );
};
