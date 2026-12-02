'use client';

import React from 'react';

export function CountryFlag({ code, className = 'w-8 h-5.5 rounded-md overflow-hidden border border-white/15 shrink-0 shadow-sm' }: { code: string; className?: string }) {
  switch (code.toUpperCase()) {
    case 'IN':
      return (
        <svg viewBox="0 0 36 24" className={className} aria-label="India Flag">
          <rect width="36" height="8" y="0" fill="#FF9933" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#138808" />
          <circle cx="18" cy="12" r="3" fill="none" stroke="#000080" strokeWidth="0.9" />
          <circle cx="18" cy="12" r="0.8" fill="#000080" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 36 24" className={className} aria-label="United States Flag">
          <rect width="36" height="24" fill="#FFFFFF" />
          {[0, 4, 8, 12, 16, 20].map((y) => (
            <rect key={y} width="36" height="2" y={y} fill="#B22234" />
          ))}
          <rect width="36" height="2" y="22" fill="#B22234" />
          <rect width="16" height="13" x="0" y="0" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            <circle cx="3" cy="3" r="0.7" />
            <circle cx="7" cy="3" r="0.7" />
            <circle cx="11" cy="3" r="0.7" />
            <circle cx="5" cy="6" r="0.7" />
            <circle cx="9" cy="6" r="0.7" />
            <circle cx="13" cy="6" r="0.7" />
            <circle cx="3" cy="9" r="0.7" />
            <circle cx="7" cy="9" r="0.7" />
            <circle cx="11" cy="9" r="0.7" />
          </g>
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 36 24" className={className} aria-label="UAE Flag">
          <rect width="27" height="8" x="9" y="0" fill="#00732F" />
          <rect width="27" height="8" x="9" y="8" fill="#FFFFFF" />
          <rect width="27" height="8" x="9" y="16" fill="#000000" />
          <rect width="9" height="24" x="0" y="0" fill="#FF0000" />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 36 24" className={className} aria-label="United Kingdom Flag">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#FFFFFF" strokeWidth="4.5" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#C8102E" strokeWidth="2.2" />
          <path d="M18 0V24M0 12H36" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M18 0V24M0 12H36" stroke="#C8102E" strokeWidth="4" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 36 24" className={className} aria-label="Canada Flag">
          <rect width="9" height="24" x="0" fill="#FF0000" />
          <rect width="18" height="24" x="9" fill="#FFFFFF" />
          <rect width="9" height="24" x="27" fill="#FF0000" />
          <path
            d="M18 5L19.5 9L22.5 8L21 11.5L23.5 13L20.5 14.5L21 16.5H18.5V19H17.5V16.5H15L15.5 14.5L12.5 13L15 11.5L13.5 8L16.5 9Z"
            fill="#FF0000"
          />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 36 24" className={className} aria-label="Australia Flag">
          <rect width="36" height="24" fill="#00008B" />
          <rect width="16" height="11" x="0" y="0" fill="#012169" />
          <path d="M0 0L16 11M16 0L0 11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M0 0L16 11M16 0L0 11" stroke="#C8102E" strokeWidth="1" />
          <path d="M8 0V11M0 5.5H16" stroke="#FFFFFF" strokeWidth="3.5" />
          <path d="M8 0V11M0 5.5H16" stroke="#C8102E" strokeWidth="2" />
          <g fill="#FFFFFF">
            <circle cx="8" cy="17" r="1.8" />
            <circle cx="26" cy="6" r="1" />
            <circle cx="30" cy="11" r="1" />
            <circle cx="26" cy="16" r="1" />
            <circle cx="22" cy="11" r="1" />
            <circle cx="28" cy="13" r="0.6" />
          </g>
        </svg>
      );
    case 'SG':
      return (
        <svg viewBox="0 0 36 24" className={className} aria-label="Singapore Flag">
          <rect width="36" height="12" y="0" fill="#EF3340" />
          <rect width="36" height="12" y="12" fill="#FFFFFF" />
          <circle cx="8" cy="6" r="3.8" fill="#FFFFFF" />
          <circle cx="9.4" cy="6" r="3.4" fill="#EF3340" />
          <g fill="#FFFFFF">
            <circle cx="10" cy="4.2" r="0.6" />
            <circle cx="11.8" cy="5.5" r="0.6" />
            <circle cx="11.2" cy="7.5" r="0.6" />
            <circle cx="9" cy="7.5" r="0.6" />
            <circle cx="8.5" cy="5.5" r="0.6" />
          </g>
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 36 24" className={className} aria-label="Germany Flag">
          <rect width="36" height="8" y="0" fill="#000000" />
          <rect width="36" height="8" y="8" fill="#DD0000" />
          <rect width="36" height="8" y="16" fill="#FFCE00" />
        </svg>
      );
    default:
      return (
        <div className={`${className} bg-[#0052ff]/20 flex items-center justify-center text-[9px] font-mono text-[#00f0ff]`}>
          {code}
        </div>
      );
  }
}
