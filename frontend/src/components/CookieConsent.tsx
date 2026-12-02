'use client';

import { useState, useEffect } from 'react';

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('ap_tech_cookie_consent');
    if (!consent) {
      // Show consent after a small delay
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('ap_tech_cookie_consent', 'accepted');
    setShow(false);
  };

  const handleDecline = () => {
    localStorage.setItem('ap_tech_cookie_consent', 'declined');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-20 left-3 right-3 sm:bottom-5 sm:left-1/2 sm:-translate-x-1/2 sm:right-auto sm:w-[440px] z-[105] animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="glass p-4 sm:p-5 rounded-2xl border border-white/10 shadow-2xl flex flex-col gap-3.5">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-[#0052ff]/10 text-[#00f0ff] rounded-xl flex items-center justify-center">
            {/* Cookie Icon */}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
          </div>
          <div>
            <h5 className="text-xs font-bold font-display uppercase tracking-wider text-white">Cookie Consent</h5>
            <p className="text-[11px] text-white/60 mt-1 leading-relaxed">
              We use cookie tokens to optimize site speeds, run metrics, and provide a premium customized browsing experience.
            </p>
          </div>
        </div>
        <div className="flex gap-2.5 justify-end">
          <button
            onClick={handleDecline}
            className="text-[10px] uppercase font-bold tracking-wider text-white/50 hover:text-white px-3 py-1.5 transition-colors cursor-pointer"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            className="text-[10px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white px-4 py-2 rounded-xl hover:shadow-[0_0_15px_rgba(0,82,255,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
