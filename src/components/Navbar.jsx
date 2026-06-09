import React, { memo } from 'react';

const NAV_ITEMS = [
  { label: 'Home', target: 'top' },
  { label: 'Referral Code', target: 'referral' },
  { label: 'About SST', target: 'about-sst' },
  { label: 'FAQ', target: 'faq' }
];

const Navbar = memo(({ onCopy, activeSection }) => (
  <header className="sticky top-0 z-50 bg-white border-b border-border-color shadow-sst">
    <div className="max-w-[1100px] mx-auto w-[calc(100%-40px)] flex flex-col sm:flex-row items-center justify-between py-4 sm:h-16 gap-4 sm:gap-0">
      <a
        href="#top"
        className="font-heading font-extrabold text-[1.1rem] text-text-primary flex items-center gap-2 hover:scale-[1.01] transition-transform"
      >
        {/* Blue SST-style square dot */}
        <span className="w-5 h-5 bg-scaler-blue rounded flex items-center justify-center text-[0.6rem] text-white font-black shrink-0">
          S
        </span>
        <span className="tracking-tight uppercase">Scaler Referral</span>
      </a>
      <nav className="flex flex-wrap justify-center sm:justify-end gap-2 sm:gap-6 items-center w-full sm:w-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.target;
          return (
            <a
              key={item.target}
              href={`#${item.target}`}
              className={`text-xs sm:text-sm font-medium transition-colors relative group whitespace-nowrap px-2 sm:px-0 py-1 ${
                isActive ? 'text-scaler-blue font-bold' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-0.5 left-0 w-full h-[1.5px] bg-scaler-blue transition-transform origin-left ${
                  isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </a>
          );
        })}
        <button
          onClick={onCopy}
          className="bg-scaler-blue hover:bg-scaler-blue-hover text-white px-4 h-9 sm:h-10 rounded-lg font-bold text-xs transition-colors shrink-0 ml-2 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
        >
          Copy Referral Code
        </button>
      </nav>
    </div>
  </header>
));

Navbar.displayName = 'Navbar';
export default Navbar;
