import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { useDelivery } from '../context/DeliveryContext';
import { LiveMap } from './LiveMap';
import { DriverChatModal } from './DriverChatModal';
import { DriverCallModal } from './DriverCallModal';
import { ReceiptModal } from './ReceiptModal';
import { OrderRatingModal } from './OrderRatingModal';
import {
  X,
  Navigation,
  Clock,
  Bike,
  ShieldCheck,
  Phone,
  MessageSquare,
  FileText,
  Star,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Zap,
  Gauge,
  BatteryCharging,
  Compass,
  ArrowRight,
  Flame,
  ChefHat,
  Radio,
} from 'lucide-react';
import { calculateDistanceKm, formatCurrency, getTurnInstruction } from '../utils/geoUtils';
import { soundFx } from '../utils/audioFx';
import { getLocalizedRestaurant } from '../utils/localizedMenu';

export const LiveTrackingView: React.FC = () => {
  const {
    isTrackingModalOpen,
    setIsTrackingModalOpen,
    activeOrder,
    setOrderSimulationSpeed,
    jumpOrderToDelivered,
    cancelOrder,
    language,
    t,
  } = useDelivery();

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCallOpen, setIsCallOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [isRatingOpen, setIsRatingOpen] = useState(false);

  // Trigger celebration confetti when delivered
  useEffect(() => {
    if (activeOrder?.status === 'delivered') {
      soundFx.playSuccess();
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#10b981', '#ffffff', '#fbbf24'],
        });
      } catch {
        // ignore
      }
    }
  }, [activeOrder?.status]);

  if (!isTrackingModalOpen || !activeOrder) return null;

  const order = activeOrder;
  const driver = order.driver;
  const isDelivered = order.status === 'delivered';
  const isCancelled = order.status === 'cancelled';

  const currentIdx = Math.min(order.currentWaypointIndex, order.routeWaypoints.length - 1);
  const currentPos = order.routeWaypoints[currentIdx] || order.restaurant.coordinates;
  const remainingKm = calculateDistanceKm(currentPos, order.customerLocation);
  const progressRatio = order.routeWaypoints.length > 0 ? currentIdx / (order.routeWaypoints.length - 1) : 0;
  const turnInstruction = getTurnInstruction(progressRatio, remainingKm, language);
  const locRest = getLocalizedRestaurant(order.restaurant, language);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className="bg-white rounded-3xl max-w-5xl w-full max-h-[94vh] shadow-2xl border border-stone-800 overflow-hidden flex flex-col my-auto"
        >
          
          {/* Top Bar with Order Number & Simulation Speeds */}
          <div className="px-5 py-4 bg-stone-950 text-white flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 shrink-0">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-black shadow-lg shadow-amber-500/25">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-base font-display tracking-tight text-white">{t.liveGpsTelemetry}</h3>
                  <span className="px-2 py-0.5 rounded-lg bg-stone-800 text-amber-400 font-mono text-[11px] font-bold">
                    #{order.id}
                  </span>
                </div>
                <p className="text-xs text-stone-400">
                  {locRest.name} • {new Date(order.orderCreatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>

            {/* Simulation Speed & Fast-Forward Controls */}
            <div className="flex items-center gap-2">
              {!isDelivered && !isCancelled && (
                <div className="flex items-center gap-1.5 bg-stone-900 px-3 py-1.5 rounded-2xl border border-stone-800 text-xs">
                  <span className="text-stone-400 font-extrabold text-[10px] uppercase mr-0.5">
                    {language === 'km' ? 'ល្បឿន:' : language === 'zh' ? '倍速:' : 'Speed:'}
                  </span>
                  {[1, 2, 5].map(spd => (
                    <button
                      key={spd}
                      onClick={() => {
                        soundFx.playTap();
                        setOrderSimulationSpeed(order.id, spd);
                      }}
                      className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        order.simulationSpeed === spd
                          ? 'bg-amber-500 text-stone-950 shadow-xs'
                          : 'text-stone-300 hover:text-white hover:bg-stone-800'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      soundFx.playSuccess();
                      jumpOrderToDelivered(order.id);
                    }}
                    title="Instant Delivery Demo"
                    className="ml-1 px-3 py-1 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-[11px] font-black uppercase transition-all cursor-pointer shadow-md shadow-emerald-500/20"
                  >
                    {language === 'km' ? '⚡ ដឹកភ្លាម' : language === 'zh' ? '⚡ 直接送达' : '⚡ Arrive Now'}
                  </button>
                </div>
              )}

              <button
                id="btn-close-tracking-modal"
                onClick={() => {
                  soundFx.playTap();
                  setIsTrackingModalOpen(false);
                }}
                className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Content Grid: Map (Left) + Timeline & Driver (Right) */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
            
            {/* Left Column: Interactive Live Map & Telemetry HUD */}
            <div className="lg:col-span-7 p-4 sm:p-5 flex flex-col gap-4 border-b lg:border-b-0 lg:border-r border-stone-200 bg-stone-50/70">
              
              {/* Turn-by-Turn Dynamic Banner */}
              <div className="p-3.5 rounded-2xl bg-stone-950 text-white shadow-lg flex items-center justify-between gap-3 border border-stone-800">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-9 h-9 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center shrink-0">
                    <Compass className="w-5 h-5 animate-spin-slow" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] font-black text-amber-400 uppercase tracking-wider">
                      Turn-By-Turn Navigation Active
                    </p>
                    <p className="text-xs font-bold text-stone-100 truncate">{turnInstruction}</p>
                  </div>
                </div>

                <div className="text-right shrink-0 bg-stone-900 px-3 py-1 rounded-xl border border-stone-800">
                  <span className="text-[10px] text-stone-400 block uppercase font-bold">Estimated Arrival</span>
                  <span className="text-xs font-black text-amber-400 font-mono">{order.estimatedDeliveryTime}</span>
                </div>
              </div>

              {/* Map Canvas Component */}
              <div className="flex-1 min-h-[320px] sm:min-h-[380px] relative rounded-2xl overflow-hidden shadow-inner">
                <LiveMap
                  restaurant={order.restaurant}
                  customerLocation={order.customerLocation}
                  driver={order.driver}
                  routeWaypoints={order.routeWaypoints}
                  currentWaypointIndex={order.currentWaypointIndex}
                  status={order.status}
                />
              </div>

              {/* Live Courier Telemetry Bar */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-2xl bg-white border border-stone-200 shadow-2xs flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
                    <Gauge className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 font-bold block uppercase">Live Velocity</span>
                    <span className="text-sm font-black text-stone-900 font-mono">
                      {driver?.speedKmH || 0} km/h
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-white border border-stone-200 shadow-2xs flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0">
                    <Navigation className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 font-bold block uppercase">Distance</span>
                    <span className="text-sm font-black text-stone-900 font-mono">
                      {isDelivered ? '0.0 km' : `${remainingKm} km`}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-white border border-stone-200 shadow-2xs flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-600 flex items-center justify-center shrink-0">
                    <BatteryCharging className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 font-bold block uppercase">EV Battery</span>
                    <span className="text-sm font-black text-stone-900 font-mono">
                      {driver?.batteryLevel.toFixed(0) || 94}%
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Timeline Stepper, Courier Card, Order Details */}
            <div className="lg:col-span-5 p-4 sm:p-6 flex flex-col justify-between space-y-5 overflow-y-auto">
              
              {/* Order Status Banner */}
              <div className="space-y-4">
                {isDelivered ? (
                  <motion.div
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    className="p-4 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-2 shadow-xs"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <h4 className="font-black text-base">Order Delivered Successfully!</h4>
                    </div>
                    <p className="text-xs text-emerald-800 font-medium">
                      Courier has handed off your warm meal at {order.customerAddressName}. Bon appétit!
                    </p>
                    <motion.button
                      id="btn-rate-order-delivered"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        soundFx.playTap();
                        setIsRatingOpen(true);
                      }}
                      className="mt-2 w-full py-2.5 px-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-colors"
                    >
                      <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                      <span>{order.review ? 'View Rating Submitted' : 'Rate Food & Courier'}</span>
                    </motion.button>
                  </motion.div>
                ) : isCancelled ? (
                  <div className="p-4 rounded-3xl bg-red-50 border border-red-200 text-red-950">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <h4 className="font-extrabold text-sm">Order Cancelled</h4>
                    </div>
                    <p className="text-xs text-red-700 mt-1">
                      This order has been cancelled and full payment refunded.
                    </p>
                  </div>
                ) : (
                  <div className="p-4 rounded-3xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-300/60 text-amber-950 flex items-center justify-between shadow-2xs">
                    <div>
                      <span className="text-[10px] font-black text-amber-700 uppercase tracking-wider block">
                        Estimated Delivery Arrival
                      </span>
                      <h4 className="text-2xl font-black font-display text-stone-900 mt-0.5">
                        {order.estimatedDeliveryTime}
                      </h4>
                    </div>
                    <div className="w-11 h-11 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center shadow-md">
                      <Clock className="w-6 h-6" />
                    </div>
                  </div>
                )}

                {/* Live Timeline Stepper */}
                <div className="space-y-1">
                  <span className="text-xs font-black text-stone-400 uppercase tracking-wider block mb-3">
                    Live Progress Pipeline
                  </span>

                  <div className="space-y-3.5 relative pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-200">
                    {order.timeline.map((step, idx) => (
                      <div key={idx} className="relative flex items-start justify-between gap-3 text-xs">
                        {/* Dot indicator */}
                        <div
                          className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center border-2 bg-white transition-all ${
                            step.completed
                              ? 'border-emerald-500 text-emerald-500 bg-emerald-50'
                              : step.active
                              ? 'border-amber-500 text-amber-500 ring-4 ring-amber-100'
                              : 'border-stone-300 text-stone-300'
                          }`}
                        >
                          {step.completed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          )}
                        </div>

                        <div>
                          <p
                            className={`font-black ${
                              step.completed
                                ? 'text-stone-900'
                                : step.active
                                ? 'text-amber-700'
                                : 'text-stone-400'
                            }`}
                          >
                            {step.title}
                          </p>
                          <p className="text-[11px] text-stone-500">{step.description}</p>
                        </div>

                        <span className="text-[10px] font-mono font-bold text-stone-400 shrink-0">
                          {step.timestamp}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Courier Profile Widget */}
                {driver && (
                  <div className="p-4 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={driver.photo}
                          alt={driver.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-2xl object-cover border-2 border-amber-500 shrink-0"
                        />
                        <div>
                          <h5 className="font-extrabold text-stone-900 text-sm">{driver.name}</h5>
                          <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
                            <span className="flex items-center text-amber-600 font-black">
                              <Star className="w-3 h-3 fill-amber-500 text-amber-500 mr-0.5" />
                              {driver.rating}
                            </span>
                            <span>•</span>
                            <span>{driver.totalDeliveries}+ deliveries</span>
                          </div>
                        </div>
                      </div>

                      {/* Call & Chat Buttons */}
                      <div className="flex items-center gap-2">
                        <motion.button
                          id="btn-call-driver"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => {
                            soundFx.playTap();
                            setIsCallOpen(true);
                          }}
                          className="p-2.5 rounded-2xl bg-stone-100 hover:bg-amber-100 text-stone-700 hover:text-amber-900 transition-all cursor-pointer"
                          title="Call Driver"
                        >
                          <Phone className="w-4 h-4" />
                        </motion.button>
                        <motion.button
                          id="btn-chat-driver"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => {
                            soundFx.playTap();
                            setIsChatOpen(true);
                          }}
                          className="p-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black transition-all cursor-pointer shadow-md shadow-amber-500/20"
                          title="Chat with Driver"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                      <span>Vehicle: <strong>{driver.vehicleModel}</strong></span>
                      <span className="font-mono bg-stone-100 px-2.5 py-0.5 rounded-lg font-bold text-stone-800">
                        {driver.vehiclePlate}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons Footer */}
              <div className="pt-3 border-t border-stone-200 space-y-2">
                <div className="flex items-center gap-2">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      soundFx.playTap();
                      setIsReceiptOpen(true);
                    }}
                    className="flex-1 py-2.5 px-3 rounded-2xl border border-stone-200 hover:bg-stone-100 text-stone-900 text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <FileText className="w-4 h-4 text-stone-500" />
                    <span>{t.viewReceipt}</span>
                  </motion.button>

                  {!isDelivered && !isCancelled && (
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        soundFx.playTap();
                        cancelOrder(order.id);
                      }}
                      className="py-2.5 px-3 rounded-2xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-all cursor-pointer"
                    >
                      {t.cancelOrder}
                    </motion.button>
                  )}
                </div>
              </div>

            </div>

          </div>

        </motion.div>
      </div>

      {/* Sub Modals */}
      {isChatOpen && (
        <DriverChatModal
          order={order}
          onClose={() => setIsChatOpen(false)}
          onOpenCall={() => {
            setIsChatOpen(false);
            setIsCallOpen(true);
          }}
        />
      )}

      {isCallOpen && (
        <DriverCallModal order={order} onClose={() => setIsCallOpen(false)} />
      )}

      {isReceiptOpen && (
        <ReceiptModal order={order} onClose={() => setIsReceiptOpen(false)} />
      )}

      {isRatingOpen && (
        <OrderRatingModal order={order} onClose={() => setIsRatingOpen(false)} />
      )}
    </AnimatePresence>
  );
};
