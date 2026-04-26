import React, { useEffect, useRef } from 'react';
import { inputManager } from '../game/InputManager';

export const Joystick: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const knob = knobRef.current;
    if (!container || !knob) return;

    let isActive = false;
    let centerX = 0;
    let centerY = 0;
    const maxRadius = 50;

    const updateKnob = (x: number, y: number) => {
      // Calculate delta
      let dx = x - centerX;
      let dy = y - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Clamp distance
      if (distance > maxRadius) {
        dx = (dx / distance) * maxRadius;
        dy = (dy / distance) * maxRadius;
      }

      knob.style.transform = `translate(${dx}px, ${dy}px)`;

      // Normalize for input manager (-1 to 1)
      inputManager.setJoystickInput(dx / maxRadius, dy / maxRadius);
    };

    const handleStart = (e: TouchEvent | MouseEvent) => {
      isActive = true;
      const rect = container.getBoundingClientRect();
      centerX = rect.left + rect.width / 2;
      centerY = rect.top + rect.height / 2;

      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      
      updateKnob(clientX, clientY);
    };

    const handleMove = (e: TouchEvent | MouseEvent) => {
      if (!isActive) return;
      e.preventDefault(); // Prevent scrolling

      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      
      updateKnob(clientX, clientY);
    };

    const handleEnd = () => {
      isActive = false;
      knob.style.transform = `translate(0px, 0px)`;
      inputManager.setJoystickInput(0, 0);
    };

    container.addEventListener('touchstart', handleStart, { passive: false });
    window.addEventListener('touchmove', handleMove, { passive: false });
    window.addEventListener('touchend', handleEnd);
    
    container.addEventListener('mousedown', handleStart);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleEnd);

    return () => {
      container.removeEventListener('touchstart', handleStart);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleEnd);
      
      container.removeEventListener('mousedown', handleStart);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      style={{
        position: 'absolute',
        bottom: '50px',
        left: '50px',
        width: '120px',
        height: '120px',
        borderRadius: '50%',
        background: 'rgba(26, 27, 46, 0.5)',
        border: '2px solid rgba(0, 243, 255, 0.3)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
        touchAction: 'none'
      }}
    >
      <div 
        ref={knobRef}
        style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          background: 'rgba(0, 243, 255, 0.8)',
          boxShadow: '0 0 15px rgba(0, 243, 255, 0.5)',
          transition: 'transform 0.05s linear'
        }}
      />
    </div>
  );
};
