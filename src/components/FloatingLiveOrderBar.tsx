import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useDelivery } from '../context/DeliveryContext';
import { Radio, Bike, Clock, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/audioFx';

export const FloatingLiveOrderBar: React.FC = () => {
  const { activeOrder, setIsTrackingModalOpen, isTrackingModalOpen, language, t } = useDelivery();

  if (!activeOrder || isTrackingModalOpen) return null;

  const isCompleted = activeOrder.status === 'delivered';
  const isCancelled = activeOrder.status === 'cancelled';

  if (isCancelled) return null;

  const handleClick = () => {
    soundFx.playTap();
    setIsTrackingModalOpen(true);
  };

  const getStatusText = () => {
    if (language === 'km') {
      if (activeOrder.status === 'placed' || activeOrder.status === 'confirmed') return 'ហាងបានទទួល • កំពុងរៀបចំម្ហូប';
      if (activeOrder.status === 'cooking') return 'ចុងភៅកំពុងចម្អិន និងរៀបចំចានយ៉ាងផ្ចិតផ្ចង់';
      if (activeOrder.status === 'driver_assigned') return `អ្នកដឹកជញ្ជូន ${activeOrder.driver?.name || ''} ទទួលការដឹក`;
      if (activeOrder.status === 'picked_up' || activeOrder.status === 'on_the_way') return `អ្នកដឹក ${activeOrder.driver?.name || ''} កំពុងធ្វើដំណើរមក`;
      if (activeOrder.status === 'arriving') return 'អ្នកដឹកជញ្ជូនបានមកដល់មុខផ្ទះរបស់អ្នកហើយ!';
      if (activeOrder.status === 'delivered') return 'បានដឹកជញ្ជូនដល់ • សូមពិសាដោយរីករាយ!';
      return 'តាមដានការដឹកជញ្ជូន GPS';
    }
    if (language === 'zh') {
      if (activeOrder.status === 'placed' || activeOrder.status === 'confirmed') return '商家已接单 • 厨房备餐中';
      if (activeOrder.status === 'cooking') return '主厨正精心烹制摆盘';
      if (activeOrder.status === 'driver_assigned') return `已指派配送骑手 ${activeOrder.driver?.name || ''}`;
      if (activeOrder.status === 'picked_up' || activeOrder.status === 'on_the_way') return `骑手 ${activeOrder.driver?.name || ''} 正飞速送往`;
      if (activeOrder.status === 'arriving') return '骑手已到达您的楼下门前！';
      if (activeOrder.status === 'delivered') return '餐品已送达 • 祝您用餐愉快！';
      return '实时GPS轨迹追踪';
    }
    if (activeOrder.status === 'placed' || activeOrder.status === 'confirmed') return 'Order Accepted • Kitchen Prepping';
    if (activeOrder.status === 'cooking') return 'Chef Finishing Gourmet Plating';
    if (activeOrder.status === 'driver_assigned') return `Courier ${activeOrder.driver?.name || 'Driver'} Assigned`;
    if (activeOrder.status === 'picked_up' || activeOrder.status === 'on_the_way') return `Courier ${activeOrder.driver?.name || 'Driver'} on the way`;
    if (activeOrder.status === 'arriving') return 'Courier arriving at your door!';
    if (activeOrder.status === 'delivered') return 'Order Delivered • Enjoy your meal!';
    return 'Live GPS Tracking';
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 80, opacity: 0, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-lg cursor-pointer"
        onClick={handleClick}
        id="floating-live-order-island"
      >
        <div className="relative group overflow-hidden rounded-2xl bg-stone-950/90 hover:bg-stone-900/95 text-white backdrop-blur-xl border border-amber-500/30 p-3.5 shadow-2xl shadow-stone-950/40 transition-all hover:shadow-amber-500/10">
          
          {/* Animated Ambient Light Ray */}
          <div className="absolute -inset-x-20 top-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent animate-shimmer" />

          <div className="flex items-center justify-between gap-3">
            
            {/* Left Courier Icon with Radar Pulse */}
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-stone-950 shadow-md shrink-0">
                {isCompleted ? (
                  <CheckCircle2 className="w-6 h-6 text-stone-950" />
                ) : (
                  <Bike className="w-6 h-6 text-stone-950 animate-bounce-subtle" />
                )}
                
                {!isCompleted && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-stone-950 animate-ping" />
                )}
              </div>

              <div className="flex flex-col overflow-hidden">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1">
                    <Radio className="w-3 h-3 animate-pulse" />
                    <span>{t.liveGpsTelemetry}</span>
                  </span>
                  <span className="text-[10px] text-stone-400 font-mono">#{activeOrder.id.slice(-4)}</span>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-white truncate drop-shadow-xs">
                  {getStatusText()}
                </span>
              </div>
            </div>

            {/* Right ETA Pill & Open Chevron */}
            <div className="flex items-center gap-2 shrink-0">
              {!isCompleted ? (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="text-xs font-black font-mono">{activeOrder.estimatedDeliveryTime}</span>
                </div>
              ) : (
                <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                  {t.orderStatusDelivered}
                </span>
              )}

              <div className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-amber-500 group-hover:text-stone-950 flex items-center justify-center text-stone-300 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

          </div>

          {/* Micro Progress Bar */}
          {!isCompleted && (
            <div className="mt-2.5 w-full bg-stone-800 rounded-full h-1 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-500 via-orange-400 to-amber-300"
                initial={{ width: '15%' }}
                animate={{
                  width:
                    activeOrder.status === 'confirmed'
                      ? '25%'
                      : activeOrder.status === 'cooking'
                      ? '50%'
                      : activeOrder.status === 'on_the_way'
                      ? '80%'
                      : '95%',
                }}
                transition={{ duration: 0.6 }}
              />
            </div>
          )}

        </div>
      </motion.div>
    </AnimatePresence>
  );
};
