import React, { memo } from 'react';
import { normalizePath } from '../data/guides';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Referral Code', href: '/scaler-nset-referral-code/' },
  { label: 'Registration', href: '/nset-registration-guide/' },
  { label: 'Exam Guide', href: '/scaler-nset-exam-guide/' },
  { label: 'SST Review', href: '/scaler-school-of-technology-review/' },
  { label: 'FAQ', href: '/scaler-nset-faq/' },
];

const Navbar = memo(({ onCopy, currentPath, onNavigate }) => {
  const active = normalizePath(currentPath);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border-color shadow-sst">
      <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] flex flex-col lg:flex-row items-center justify-between py-3 lg:h-16 gap-3 lg:gap-0">
        <a
          href="/"
          onClick={(e) => onNavigate(e, '/')}
          className="font-heading font-extrabold text-[1rem] text-text-primary flex items-center gap-2 hover:opacity-90 transition-opacity shrink-0"
        >
          <span className="w-6 h-6 bg-scaler-blue rounded-md flex items-center justify-center text-xs text-white font-black shrink-0">
            S
          </span>
          <span className="tracking-tight uppercase">Scaler NSET Guide</span>
        </a>
        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap justify-center lg:justify-end gap-x-4 gap-y-1.5 sm:gap-x-5 items-center w-full lg:w-auto"
        >
          {NAV_LINKS.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => onNavigate(e, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-xs sm:text-sm font-medium transition-colors relative whitespace-nowrap py-1 ${
                  isActive
                    ? 'text-scaler-blue font-bold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-0 w-full h-[2px] bg-scaler-blue rounded-full" />
                )}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => onCopy('sst', 'navbar')}
            aria-label="Copy referral code DEEP6F37"
            className="bg-scaler-blue hover:bg-scaler-blue-hover text-white px-4 h-9 rounded-lg font-bold text-xs transition-colors shrink-0 ml-1 active:scale-[0.98] cursor-pointer"
          >
            Copy DEEP6F37
          </button>
        </nav>
      </div>
    </header>
  );
});

Navbar.displayName = 'Navbar';
export default Navbar;
