import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export const SoccerCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  
  // Initialize state based on the media query immediately to avoid "flash of missing cursor" on desktop
  const [isActive, setIsActive] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(pointer: fine)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    // Strictly match the CSS media query condition: (pointer: fine)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    
    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
      setIsActive(e.matches);
    };

    // Ensure state is synced if it changed since initialization
    if (mediaQuery.matches !== isActive) {
        setIsActive(mediaQuery.matches);
    }

    // Listen for changes (e.g., connecting/disconnecting a mouse on some devices)
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []); // Empty dependency array, we only want to set up the listener once

  useEffect(() => {
    if (!isActive) return;

    // Use current mouse position immediately to prevent jumping
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    
    // Flag to track if we have received at least one mouse event
    let hasMoved = false;

    // References for animation
    let animationFrame: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // On first move, snap cursor to position to avoid it flying in from center
      if (!hasMoved) {
        cursorX = mouseX;
        cursorY = mouseY;
        hasMoved = true;
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if target is interactive
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.getAttribute('role') === 'button' ||
        getComputedStyle(target).cursor === 'pointer'
      ) {
        if (innerRef.current) {
          innerRef.current.classList.add('cursor-hover');
        }
      }
    };

    const onMouseOut = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (
            target.tagName === 'A' ||
            target.tagName === 'BUTTON' ||
            target.closest('a') ||
            target.closest('button') ||
            target.getAttribute('role') === 'button'
        ) {
            if (innerRef.current) {
                innerRef.current.classList.remove('cursor-hover');
            }
        }
    };
    
    // Add Event Listeners
    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);

    const loop = () => {
      // Light easing
      const easing = 0.15;
      
      cursorX += (mouseX - cursorX) * easing;
      cursorY += (mouseY - cursorY) * easing;

      if (cursorRef.current) {
        // Translate the outer container
        cursorRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
      }

      animationFrame = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      cancelAnimationFrame(animationFrame);
    };
  }, [isActive]);

  if (!isActive) return null;

  // Render to document.body to avoid stacking context issues
  return createPortal(
    <div 
      ref={cursorRef} 
      className="soccer-cursor-container"
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        pointerEvents: 'none', 
        zIndex: 2147483647, // Max z-index
        willChange: 'transform' 
      }}
    >
      {/* Glow Effect */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '400px',
          height: '400px',
          marginLeft: '-200px',
          marginTop: '-200px',
          background: 'radial-gradient(circle, rgba(0, 140, 76, 0.25) 0%, rgba(27, 35, 29, 0) 65%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: -1,
        }}
      />

      <div 
        ref={innerRef} 
        className="soccer-cursor-inner"
        style={{
            width: '32px',
            height: '32px',
            marginLeft: '-16px',
            marginTop: '-16px',
            transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Bouncy easing
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0px 0px 4px rgba(255, 255, 255, 0.2)) drop-shadow(0px 2px 4px rgba(0,0,0,0.5))' }}>
          <circle cx="50" cy="50" r="46" fill="#f7eacb" stroke="#1b231d" strokeWidth="3"/>
          {/* Central Pentagon */}
          <path d="M50 25 L74 42 L65 70 H35 L26 42 Z" fill="#1b231d"/>
          {/* Connecting Lines */}
          <path d="M50 25 L50 4 M74 42 L94 34 M65 70 L80 94 M35 70 L20 94 M26 42 L6 34" stroke="#1b231d" strokeWidth="5" strokeLinecap="round"/>
          {/* Edge patches */}
          <path d="M50 4 L42 0 L58 0 Z" fill="#1b231d"/>
        </svg>
      </div>
    </div>,
    document.body
  );
};