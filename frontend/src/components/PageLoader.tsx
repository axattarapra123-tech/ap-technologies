'use client';

import { useEffect, useState } from 'react';

export default function PageLoader() {
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Wait for the DOM load event, then delay slightly for animation effect
    const fadeTimer = setTimeout(() => {
      setLoading(false);
    }, 700);

    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 1200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 bg-[#050505] z-[99999] flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
        loading ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Glowing concentric circle loader */}
        <div className="w-14 h-14 rounded-full border-2 border-t-[#00f0ff] border-r-[#0052ff]/20 border-b-[#0052ff] border-l-[#00f0ff]/20 animate-spin"></div>
        
        {/* Futuristic glowing node inside */}
        <div className="absolute top-[21px] left-[21px] w-3 h-3 rounded-full bg-[#00f0ff] shadow-[0_0_12px_#00f0ff]"></div>

        <div className="mt-6 text-[11px] tracking-[0.3em] text-[#a3a3a3] font-display font-bold uppercase animate-pulse">
          AP Technologies
        </div>
        <div className="mt-2 text-[9px] tracking-[0.15em] text-[#555] font-sans">
          Building Digital Products
        </div>
      </div>
    </div>
  );
}
