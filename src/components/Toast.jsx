import React, { memo } from 'react';
import { Check, AlertCircle } from 'lucide-react';

const Toast = memo(({ isVisible, copyFailed, code }) => {
  if (!isVisible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-white border border-border-color max-w-[calc(100%-2rem)] w-max px-4 py-3.5 rounded-xl flex items-center gap-3 text-text-primary shadow-2xl"
    >
      <div
        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
          copyFailed ? 'bg-amber-100 text-amber-700' : 'bg-success/10 text-success'
        }`}
      >
        {copyFailed ? <AlertCircle size={12} strokeWidth={2.5} /> : <Check size={12} strokeWidth={3} />}
      </div>
      <span className="font-bold text-xs tracking-wide">
        {copyFailed ? (
          <>
            Copy blocked — select <strong className="text-scaler-blue font-black">{code}</strong> manually
          </>
        ) : (
          <>
            Code <strong className="text-scaler-blue font-black">{code}</strong> copied to clipboard!
          </>
        )}
      </span>
    </div>
  );
});

Toast.displayName = 'Toast';
export default Toast;
