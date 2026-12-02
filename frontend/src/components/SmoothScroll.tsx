'use client';

import React, { useEffect } from 'react';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Preserve 100% native 60/120Hz inertia touch scrolling & Framer Motion scroll tracking on mobile/touchscreens
    const isTouchDevice =
      window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (isTouchDevice) return;

    let scrollInstance: any;

    // Load locomotive scroll dynamically on desktop pointer devices
    import('locomotive-scroll').then((LocomotiveScrollModule) => {
      const LocomotiveScroll = LocomotiveScrollModule.default;
      scrollInstance = new LocomotiveScroll({
        lenisOptions: {
          wrapper: window,
          content: document.documentElement,
          lerp: 0.08,
          duration: 1.1,
          smoothWheel: true,
        },
      });
    });

    return () => {
      if (scrollInstance) {
        scrollInstance.destroy();
      }
    };
  }, []);

  return <>{children}</>;
}
