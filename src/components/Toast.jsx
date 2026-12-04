import React, { memo } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import { REFERRAL_CODE } from '../constants';

const Toast = memo(({ isVisible, copyFailed }) => {
  if (!isVisible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-white border border-border-color px-5 py-3.5 rounded-xl flex items-center gap-3 text-text-primary shadow-2xl"
    >
      <div
        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
          copyFailed ? 'bg-amber-100 text-amber-700' : 'bg-success/10 text-success'
        }`}
      >
        {copyFailed ? <AlertCircle size={12} strokeWidth={2.5} /> : <Check size={12} strokeWidth={3} />}
      </div>
      <span className="font-bold text-xs whitespace-nowrap tracking-wide">
        {copyFailed ? (
          <>
            Copy blocked — select <strong className="text-scaler-blue font-black">{REFERRAL_CODE}</strong> manually
          </>
        ) : (
          <>
            Code <strong className="text-scaler-blue font-black">{REFERRAL_CODE}</strong> copied to clipboard!
          </>
        )}
      </span>
    </div>
  );
});

Toast.displayName = 'Toast';
export default Toast;
