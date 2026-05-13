import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence, useTransform } from 'framer-motion';

export const CustomCursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [hoverType, setHoverType] = useState<'default' | 'button' | 'text'>('default');
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // High-performance display transforms for telemetry data
  const xDisplay = useTransform(cursorX, (x) => `X_${Math.max(0, Math.floor(x)).toString().padStart(4, '0')}`);
  const yDisplay = useTransform(cursorY, (y) => `Y_${Math.max(0, Math.floor(y)).toString().padStart(4, '0')}`);
  
  // Dedicated transform for telemetry offset to avoid layout shifts or conflicts
  const telemetryX = useTransform(cursorX, (x) => x + 28);
  const telemetryY = useTransform(cursorY, (y) => y + 28);

  const springConfig = { stiffness: 500, damping: 35, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isButton = target.closest('button, a, [role="button"], .cursor-pointer');
      const isText = target.closest('h1, h2, p, .font-manifesto');
      
      if (isButton) {
        setIsHovered(true);
        setHoverType('button');
      } else if (isText) {
        setIsHovered(true);
        setHoverType('text');
      } else {
        setIsHovered(false);
        setHoverType('default');
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isVisible]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      <AnimatePresence>
        {isVisible && (
          <>
            {/* 1. Tactical Crosshair Lines (Global) */}
            <motion.div
              style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
              className="absolute inset-0 flex items-center justify-center overflow-hidden"
            >
              <motion.div 
                animate={{ 
                  width: isHovered ? (hoverType === 'button' ? 100 : 60) : 40,
                  opacity: isHovered ? 0.4 : 0.1 
                }}
                className="absolute w-10 h-px bg-gradient-to-r from-transparent via-white to-transparent" 
              />
              <motion.div 
                animate={{ 
                  height: isHovered ? (hoverType === 'button' ? 100 : 60) : 40,
                  opacity: isHovered ? 0.4 : 0.1 
                }}
                className="absolute w-px h-10 bg-gradient-to-b from-transparent via-white to-transparent" 
              />
            </motion.div>

            {/* 2. The 'Core' Dot */}
            <motion.div
              style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
              animate={{ 
                scale: isClicked ? 0.7 : (isHovered ? 1.2 : 1),
                backgroundColor: hoverType === 'button' ? '#06B6D4' : '#FFFFFF'
              }}
              className="w-1 h-1 rounded-full z-20 shadow-[0_0_15px_rgba(255,255,255,0.8)]"
            />

            {/* 3. The 'Telemetry Ring' */}
            <motion.div
              style={{ x: cursorXSpring, y: cursorYSpring, translateX: '-50%', translateY: '-50%' }}
              animate={{ 
                scale: isClicked ? 0.6 : (isHovered ? 2 : 1),
                borderColor: hoverType === 'button' ? '#06B6D4' : 'rgba(255,255,255,0.2)',
                rotate: isClicked ? 90 : 0
              }}
              className="w-10 h-10 rounded-full border border-white/20 z-10 flex items-center justify-center"
            >
               {/* Internal Scanline Effect */}
               <motion.div 
                 animate={{ top: ["-100%", "200%"] }}
                 transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                 className="absolute left-0 w-full h-[1px] bg-white/10 pointer-events-none"
               />
               
               {/* Data Lock Corners (When hovering buttons) */}
               {hoverType === 'button' && (
                 <motion.div 
                   initial={{ rotate: 0 }}
                   animate={{ rotate: 180 }}
                   transition={{ duration: 0.4 }}
                   className="absolute inset-[-4px]"
                 >
                   <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-blue" />
                   <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-blue" />
                 </motion.div>
               )}
            </motion.div>

            {/* 4. Real-time Telemetry Data */}
            <motion.div
              style={{ x: telemetryX, y: telemetryY }}
              animate={{ 
                opacity: isVisible ? 1 : 0
              }}
              className="absolute pointer-events-none"
            >
              <div className="flex flex-col gap-0.5 font-mono text-[5px] tracking-[0.2em] uppercase">
                <div className="flex items-center gap-2 text-white/40">
                   <span className="text-cyan-blue font-black">LOC</span>
                   <motion.span>{xDisplay}</motion.span>
                   <motion.span>{yDisplay}</motion.span>
                </div>
                {isHovered && (
                  <motion.div 
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-white/80"
                  >
                    <span className="text-cyan-blue font-black">STS</span>
                    <span>{hoverType === 'button' ? 'CMD_LOCK' : 'TXT_SCAN'}</span>
                    <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.5 }}>_</motion.span>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
