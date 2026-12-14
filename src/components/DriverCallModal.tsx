import React, { useState, useEffect } from 'react';
import { Order } from '../types';
import { useDelivery } from '../context/DeliveryContext';
import { PhoneOff, Mic, MicOff, Volume2, VolumeX, Phone, ShieldCheck } from 'lucide-react';

interface DriverCallModalProps {
  order: Order;
  onClose: () => void;
}

export const DriverCallModal: React.FC<DriverCallModalProps> = ({ order, onClose }) => {
  const { t } = useDelivery();
  const [callSeconds, setCallSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(true);

  const driver = order.driver;

  useEffect(() => {
    const timer = setInterval(() => {
      setCallSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCallDuration = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-65 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-stone-900 text-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-stone-800 flex flex-col items-center justify-between h-[480px] animate-in zoom-in-95 duration-200">
        
        {/* Top Encrypted Call Notice */}
        <div className="flex items-center gap-1.5 text-xs text-stone-400 bg-stone-800/80 px-3 py-1 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>{t.numberMaskedEncrypted}</span>
        </div>

        {/* Driver Photo & Details */}
        <div className="flex flex-col items-center text-center space-y-3 mt-4">
          <div className="relative">
            <img
              src={driver?.photo}
              alt={driver?.name}
              referrerPolicy="no-referrer"
              className="w-24 h-24 rounded-full object-cover border-4 border-amber-500 shadow-xl"
            />
            <span className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 rounded-full ring-4 ring-stone-900" />
          </div>

          <div>
            <h3 className="text-xl font-bold font-display">{driver?.name || 'Courier'}</h3>
            <p className="text-xs text-amber-400 mt-0.5">{driver?.vehicleModel}</p>
            <p className="text-sm font-mono text-stone-300 mt-2">{formatCallDuration(callSeconds)}</p>
          </div>

          {/* Animated Audio Waveform */}
          <div className="flex items-center gap-1.5 h-6">
            {[40, 75, 100, 60, 90, 45, 80, 50, 95, 30].map((h, i) => (
              <span
                key={i}
                className="w-1 bg-amber-400 rounded-full animate-pulse"
                style={{
                  height: `${h}%`,
                  animationDuration: `${0.4 + (i % 4) * 0.2}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* In-Call Controls */}
        <div className="w-full space-y-5">
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`p-4 rounded-full transition-all cursor-pointer ${
                isMuted ? 'bg-red-500 text-white' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>

            <button
              onClick={() => setIsSpeaker(!isSpeaker)}
              className={`p-4 rounded-full transition-all cursor-pointer ${
                isSpeaker ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
            >
              {isSpeaker ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
            </button>
          </div>

          {/* End Call Button */}
          <button
            id="btn-end-call"
            onClick={onClose}
            className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 transition-all cursor-pointer"
          >
            <PhoneOff className="w-5 h-5" />
            <span>{t.endCall}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
