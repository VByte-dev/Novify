import { motion, type HTMLMotionProps, useMotionValue, useSpring } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useRef, useState, type ReactNode } from 'react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  children?: ReactNode;
}

export const Button = ({ 
  variant = 'primary', 
  size = 'md',
  className, 
  children, 
  ...props 
}: ButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Magnetic Effect Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 18 };
  const dx = useSpring(mouseX, springConfig);
  const dy = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    mouseX.set(x * 0.3); 
    mouseY.set(y * 0.3);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const variants = {
    primary: 'bg-gradient-to-br from-accent-blue via-blue-600 to-cyan-blue text-white shadow-[0_10px_40px_rgba(61,123,255,0.25)]',
    ghost: 'bg-transparent text-white/70 hover:text-white',
    glass: 'bg-white/[0.03] backdrop-blur-xl text-white',
  };

  const sizes = {
    sm: 'px-4 py-1.5 text-label',
    md: 'px-8 py-2.5 text-small font-black uppercase tracking-[0.2em]',
    lg: 'px-11 py-3.5 text-body font-black uppercase tracking-[0.25em]',
  };

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        x: dx,
        y: dy,
      }}
      className={cn(
        'group relative rounded-full font-display font-black uppercase transition-all duration-500 overflow-hidden cursor-pointer flex items-center justify-center gap-2 select-none border-none outline-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {/* 1. Sophisticated Background Depth Layer */}
      <div className="absolute inset-0 z-0 opacity-60 bg-gradient-to-t from-black/40 via-transparent to-white/10 pointer-events-none" />

      {/* 2. Premium Static Gradient Border Effect (Transparent Mask) */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          opacity: isHovered ? 1 : 0.4,
          transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          maskImage: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskImage: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'destination-out',
          padding: '1.2px', 
          background: isHovered 
            ? 'linear-gradient(to right, #3D7BFF, #06B6D4, #8B5CF6, #3D7BFF)' 
            : 'linear-gradient(to right, rgba(255,255,255,0.2), rgba(255,255,255,0.1))',
          backgroundSize: '200% 100%'
        }}
      />
      
      {/* 3. Surface Shimmer */}
      <motion.div
        className="absolute inset-0 z-1 pointer-events-none"
        initial={{ x: '-150%' }}
        animate={isHovered ? { x: '150%' } : { x: '-150%' }}
        transition={{ duration: 1, ease: "easeInOut" }}
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
        }}
      />

      {/* 4. Text Content */}
      <motion.span 
        className="relative z-10 flex items-center gap-2 transition-all duration-500 pointer-events-none"
        animate={{
          letterSpacing: isHovered ? '0.35em' : 'inherit',
          scale: isHovered ? 1.05 : 1
        }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
};
