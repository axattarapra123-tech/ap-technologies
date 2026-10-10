'use client';

import { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setProgress(scrolled);
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[2.5px] bg-transparent z-[9999] pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-[#0052ff] to-[#00f0ff] shadow-[0_0_8px_#00f0ff] transition-all duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
