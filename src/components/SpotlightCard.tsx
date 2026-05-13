import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  interactive?: boolean;
}

export const SpotlightCard = ({ 
  children, 
  className, 
  glowColor = "rgba(6, 182, 212, 0.15)",
  interactive = true
}: SpotlightCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Global Pronounced Physics
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), { stiffness: 120, damping: 25, mass: 1 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 25, mass: 1 });
  const scale = useSpring(isHovered ? 1.05 : 1, { stiffness: 150, damping: 20 });
  const translateZ = useSpring(isHovered ? 60 : 0, { stiffness: 150, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current || !interactive) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => interactive && setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseX.set(0);
        mouseY.set(0);
      }}
      style={{
        rotateX: interactive ? rotateX : 0,
        rotateY: interactive ? rotateY : 0,
        scale: interactive ? scale : 1,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      className={cn(
        "glass rounded-[32px] p-10 relative overflow-hidden transition-colors duration-700",
        isHovered ? "border-white/25 bg-white/[0.05] shadow-[0_50px_100px_rgba(0,0,0,0.6)]" : "border-white/[0.06] bg-transparent",
        className
      )}
    >
      {/* 1. Internal Technical Grid */}
      <div className={cn(
        "absolute inset-0 opacity-[0.03] pointer-events-none transition-opacity duration-700",
        isHovered && "opacity-[0.08]"
      )} 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      {/* 2. Liquid Border Glow */}
      <div className={cn(
        "absolute inset-0 border border-white/10 rounded-[inherit] transition-opacity duration-700 pointer-events-none",
        isHovered && "opacity-0"
      )} />
      
      {/* 3. Radial Spotlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[32px] transition duration-500"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            (latest) => {
              const [x, y] = latest as [number, number];
              return `radial-gradient(400px circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, ${glowColor}, transparent 65%)`;
            }
          ),
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* 4. Floating Content Layer */}
      <motion.div 
        style={{ translateZ }}
        className="relative z-10 h-full w-full"
      >
        {children}
      </motion.div>

      {/* 5. Holographic Sweep */}
      <AnimatePresence>
        {isHovered && (
          <motion.div 
            initial={{ x: '-100%', opacity: 0 }}
            animate={{ x: '100%', opacity: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[25deg] pointer-events-none z-0"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

