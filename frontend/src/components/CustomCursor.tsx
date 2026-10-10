'use client';

import { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dotPosition, setDotPosition] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(true);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if device supports touch
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) {
      setHidden(true);
      return;
    }

    setHidden(false);

    const onMouseMove = (e: MouseEvent) => {
      // Small lag on the outer circle
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Instant position for the inner dot
      setDotPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.interactive-card') || 
        target.classList.contains('interactive');
      
      setHovered(!!isInteractive);
    };

    const onMouseLeave = () => {
      setHidden(true);
    };

    const onMouseEnter = () => {
      setHidden(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  if (hidden) return null;

  return (
    <>
      {/* Outer lagging ring */}
      <div
        className="custom-cursor hidden md:block"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: hovered ? '40px' : '20px',
          height: hovered ? '40px' : '20px',
          borderColor: hovered ? '#0052ff' : '#00f0ff',
          backgroundColor: hovered ? 'rgba(0, 82, 255, 0.1)' : 'transparent',
          transition: 'width 0.2s, height 0.2s, border-color 0.2s, background-color 0.2s',
        }}
      />
      {/* Inner instant dot */}
      <div
        className="custom-cursor-dot hidden md:block"
        style={{
          left: `${dotPosition.x}px`,
          top: `${dotPosition.y}px`,
          backgroundColor: hovered ? '#00f0ff' : '#0052ff',
        }}
      />
    </>
  );
}
