import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useState, type ReactNode } from 'react';
import { Terminal } from 'lucide-react';

interface CommandButtonProps {
  children: ReactNode;
  icon?: any;
  metadata?: string;
  variant?: 'cyan' | 'white';
  onClick?: () => void;
  className?: string;
}

export const CommandButton = ({ 
  children, 
  icon: Icon, 
  metadata = "AUTH_CMD_v4.2", 
  variant = 'cyan',
  onClick,
  className = ""
}: CommandButtonProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Magnetic Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    mouseX.set(x * 0.25);
    mouseY.set(y * 0.25);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const accentColor = variant === 'cyan' ? '#06B6D4' : '#FFFFFF';

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      className={`relative group px-8 py-4.5 cursor-pointer select-none outline-none ${className}`}
    >
      {/* 1. Tactical Outer Frame */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute inset-0 border transition-colors duration-700 ${
          isHovered ? 'border-white/20' : 'border-white/5'
        }`} />
        
        {/* Dynamic Corner Accents */}
        <motion.div 
          animate={{ width: isHovered ? 24 : 12, height: isHovered ? 24 : 12 }}
          className="absolute top-0 left-0 border-t-2 border-l-2" 
          style={{ borderColor: isHovered ? accentColor : 'rgba(255,255,255,0.1)' }}
        />
        <motion.div 
          animate={{ width: isHovered ? 24 : 12, height: isHovered ? 24 : 12 }}
          className="absolute bottom-0 right-0 border-b-2 border-r-2" 
          style={{ borderColor: isHovered ? accentColor : 'rgba(255,255,255,0.1)' }}
        />
      </div>

      {/* 2. Layered Substrate */}
      <div className={`absolute inset-[3px] transition-all duration-700 overflow-hidden ${
        isHovered ? 'bg-white/[0.08] backdrop-blur-3xl' : 'bg-white/[0.02] backdrop-blur-xl'
      }`}>
        {/* Animated Scan Bar */}
        <motion.div 
          animate={{ top: ["-100%", "200%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 w-full h-[30%] bg-gradient-to-b from-transparent via-white/[0.03] to-transparent pointer-events-none"
        />
        
        {/* Interactive Highlight */}
        <motion.div 
          animate={{ opacity: isHovered ? 0.4 : 0 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.15)_0%,transparent_70%)]"
        />
      </div>

      {/* 3. High-Fidelity Content */}
      <div className="relative z-10 flex flex-col items-start gap-2">
        {/* Tactical Header */}
        <div className="flex items-center justify-between w-full opacity-50 group-hover:opacity-100 transition-all duration-500">
          <div className="flex items-center gap-2">
            <div className={`w-1 h-1 rounded-full ${isHovered ? 'bg-cyan-blue' : 'bg-white/20'} animate-pulse`} />
            <span className="text-[7px] font-mono tracking-[0.4em] text-white font-bold uppercase">
              {metadata}
            </span>
          </div>
          <div className="flex gap-0.5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className={`w-1 h-[2px] ${isHovered ? 'bg-cyan-blue' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>

        {/* Primary Action */}
        <div className="flex items-center justify-between w-full mt-1">
          <span className={`text-[11px] font-black uppercase tracking-[0.4em] font-display transition-all duration-700 ${
            isHovered ? 'text-white translate-x-1' : 'text-white/60'
          }`}>
            {children}
          </span>
          {Icon && (
            <div className="relative flex items-center justify-center ml-4">
              <Icon className={`w-4 h-4 transition-all duration-700 ${
                isHovered ? 'rotate-45 text-cyan-blue scale-110' : 'text-white/20'
              }`} />
            </div>
          )}
        </div>
      </div>

      {/* 4. Bottom Detail Strip */}
      <div className="absolute bottom-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </motion.button>
  );
};
