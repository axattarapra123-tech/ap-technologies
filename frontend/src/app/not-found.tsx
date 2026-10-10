'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 relative z-10">
      
      {/* Background glows */}
      <div className="absolute top-[30%] left-[30%] w-[250px] h-[250px] rounded-full bg-[#0052ff]/5 blur-[90px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[30%] right-[30%] w-[250px] h-[250px] rounded-full bg-[#00f0ff]/5 blur-[90px] pointer-events-none z-0"></div>
      
      <div className="max-w-md space-y-6 relative z-10">
        <span className="text-[#00f0ff] font-mono text-[10px] tracking-[0.3em] font-bold uppercase block animate-pulse">
          Error Code 404
        </span>
        <h1 className="text-4xl md:text-5xl font-black font-display text-white uppercase tracking-tight leading-none">
          Page Not Found
        </h1>
        <p className="text-white/50 text-[12px] leading-relaxed font-light">
          The network endpoint you seek does not exist or has been relocated to another directory scope.
        </p>
        <div>
          <Link
            href="/"
            className="text-[10px] uppercase font-bold tracking-wider bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white px-7 py-3 rounded-xl shadow-[0_0_15px_rgba(0,82,255,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all inline-block cursor-pointer"
          >
            Return to Homepage
          </Link>
        </div>
      </div>

    </div>
  );
}
