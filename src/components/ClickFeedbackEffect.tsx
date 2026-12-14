import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { soundFx } from '../utils/audioFx';

interface ClickRipple {
  id: number;
  x: number;
  y: number;
  isGold: boolean;
}

export const ClickFeedbackEffect: React.FC = () => {
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  useEffect(() => {
    let idCounter = 0;

    const handlePointerDown = (e: MouseEvent) => {
      // Don't trigger if right-clicked
      if (e.button !== 0) return;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Check if target or parent is an interactive element
      const interactiveEl = target.closest(
        'button, a, input, select, textarea, [role="button"], .cursor-pointer, [data-interactive="true"]'
      );

      const isKhmerOrGold = Boolean(
        target.closest('[data-gold="true"], .text-amber-400, .bg-amber-500, #cuisine-tab-cambodian, #spotlight-khmer')
      );

      // Trigger acoustic sound if interactive
      if (interactiveEl) {
        if (isKhmerOrGold) {
          soundFx.playGoldDing();
        } else {
          soundFx.playPop();
        }
      }

      // Add visual ripple coordinate
      const rippleId = ++idCounter;
      setRipples(prev => [
        ...prev.slice(-8), // Keep max 8 active ripples for performance
        { id: rippleId, x: e.clientX, y: e.clientY, isGold: isKhmerOrGold },
      ]);

      // Remove ripple after animation duration
      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== rippleId));
      }, 600);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-999 overflow-hidden">
      <AnimatePresence>
        {ripples.map(r => (
          <motion.div
            key={r.id}
            initial={{ scale: 0.15, opacity: 0.85 }}
            animate={{ scale: 1.8, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              left: r.x - 24,
              top: r.y - 24,
              width: 48,
              height: 48,
            }}
            className={`absolute rounded-full border-2 ${
              r.isGold
                ? 'border-amber-400 bg-amber-400/20 shadow-lg shadow-amber-400/40'
                : 'border-amber-500/80 bg-amber-500/10 shadow-md shadow-amber-500/30'
            }`}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
