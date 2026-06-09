import React, { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { REFERRAL_CODE } from '../constants';

const Toast = memo(({ isVisible }) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        key="toast"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.95 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-white border border-border-color px-5 py-3.5 rounded-xl flex items-center gap-3 text-text-primary shadow-2xl"
      >
        <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center text-success shrink-0">
          <Check size={12} strokeWidth={3} />
        </div>
        <span className="font-bold text-xs whitespace-nowrap tracking-wide">
          Code <strong className="text-scaler-blue font-black">{REFERRAL_CODE}</strong> copied to clipboard!
        </span>
      </motion.div>
    )}
  </AnimatePresence>
));

Toast.displayName = 'Toast';
export default Toast;
