import { motion, useScroll, useTransform, useSpring, useInView, useMotionValue } from 'framer-motion';
import { useRef, useState, useEffect, memo } from 'react';
import { Globe, Building2, ShieldCheck, Lock, ArrowUpRight, Activity } from 'lucide-react';

const CharacterFlicker = memo(({ text, delay = 0, trigger = false, speed = 30 }: { text: string, delay?: number, trigger?: boolean, speed?: number }) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&*<>[]{}";

  useEffect(() => {
    if (!trigger || !spanRef.current) {
      if (spanRef.current) spanRef.current.innerText = text;
      return;
    }
    
    const timeout = setTimeout(() => {
      let iteration = 0;
      const interval = setInterval(() => {
        if (!spanRef.current) {
          clearInterval(interval);
          return;
        }
        
        spanRef.current.innerText = text.split("").map((_, index) => {
          if (index < iteration) return text[index];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("");
        
        if (iteration >= text.length) clearInterval(interval);
        iteration += 1/2;
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    
    return () => clearTimeout(timeout);
  }, [text, delay, trigger, speed]);

  return <span ref={spanRef} className="font-mono">{text}</span>;
});

const MagneticButton = memo(({ children, variant = 'primary', className = "" }: { children: React.ReactNode, variant?: 'primary' | 'secondary', className?: string }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) * 0.35);
    mouseY.set((e.clientY - centerY) * 0.35);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY, willChange: "transform" }}
      className={`relative px-8 py-4 md:px-10 md:py-5 rounded-full text-xs md:text-label xl:text-sm transition-all overflow-hidden group w-full sm:w-auto ${
        variant === 'primary' 
          ? 'bg-white text-black' 
          : 'border border-white/10 text-white bg-white/[0.02] backdrop-blur-xl'
      } ${className}`}
    >
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out pointer-events-none"
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
});

const MonolithLink = memo(({ href, label }: { href: string, label: string }) => {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 100, damping: 25 });

  return (
    <motion.a 
      href={href} 
      onMouseEnter={() => setIsHovered(true)} 
      onMouseLeave={() => { setIsHovered(false); mouseX.set(0); }}
      style={{ x: springX, willChange: "transform" }}
      className="group relative flex items-center gap-3 py-1.5 md:py-2 cursor-pointer w-fit"
    >
      <div className={`w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-cyan-blue transition-all duration-500 scale-0 group-hover:scale-100 shadow-[0_0_8px_#06B6D4]`} />
      <span className="text-white/40 group-hover:text-white transition-colors duration-500 text-[10px] md:text-label xl:text-sm font-bold tracking-wider uppercase">
        <CharacterFlicker text={label} trigger={isHovered} speed={20} />
      </span>
      <motion.div 
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        className="absolute bottom-1 left-0 w-full h-[1px] bg-gradient-to-r from-cyan-blue to-transparent origin-left opacity-30"
      />
    </motion.a>
  );
});

export const Footer = () => {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef(null);
  const isContentInView = useInView(contentRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0.3, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0.4, 0.9, 1], [0, 0.15, 0.12]);
  const scale = useTransform(scrollYProgress, [0.4, 1], [0.95, 1]);

  return (
    <footer 
      ref={containerRef} 
      className="relative pt-24 md:pt-40 pb-16 md:pb-24 overflow-hidden bg-black"
    >
      {/* 1. Deep Atmospheric Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-accent-blue/[0.03] to-black pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] h-[60%] bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.08)_0%,transparent_70%)] blur-[120px] pointer-events-none" />
      
      {/* 2. Top Boundary Detail with Animation */}
      <motion.div 
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent origin-center" 
      />

      <div ref={contentRef} className="container-max relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32 items-start pt-12 md:pt-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-10 md:space-y-16"
          >
            <div className="space-y-4 md:space-y-6">
              <div className="flex items-center gap-4">
                 <motion.div 
                   initial={{ width: 0 }}
                   whileInView={{ width: 48 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.8, delay: 0.6 }}
                   className="h-[1px] bg-cyan-blue/30" 
                 />
                 <span className="text-[10px] md:text-label xl:text-sm text-white/40">Scale your vision</span>
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase leading-[0.9] text-white font-display">
                <CharacterFlicker text="READY TO" trigger={isContentInView} delay={400} speed={40} /> <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-white/5">
                  <CharacterFlicker text="RE-ENGINEER" trigger={isContentInView} delay={800} speed={40} />
                </span> <br /> 
                <CharacterFlicker text="THE FRONTIER?" trigger={isContentInView} delay={1200} speed={40} />
              </h2>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="flex flex-col sm:flex-row gap-4 md:gap-6"
            >
              <MagneticButton variant="primary">Get Started Now</MagneticButton>
              <MagneticButton variant="secondary">View Manifesto</MagneticButton>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 grid grid-cols-2 gap-10 md:gap-20"
          >
            <div className="flex flex-col gap-6 md:gap-10">
              <span className="text-[10px] md:text-label xl:text-sm text-white/20 flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-cyan-blue/40" />
                System
              </span>
              <div className="flex flex-col gap-2 md:gap-4">
                <MonolithLink href="#" label="Protocol Engine" />
                <MonolithLink href="#" label="Node Substrate" />
                <MonolithLink href="#" label="Validation Ledger" />
              </div>
            </div>
            <div className="flex flex-col gap-6 md:gap-10">
              <span className="text-[10px] md:text-label xl:text-sm text-white/20 flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-electric-purple/40" />
                Identity
              </span>
              <div className="flex flex-col gap-2 md:gap-4">
                <MonolithLink href="#" label="Core About" />
                <MonolithLink href="#" label="Legal Terms" />
                <MonolithLink href="#" label="Support Hub" />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={isContentInView ? { opacity: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="mt-32 md:mt-64 flex flex-col md:flex-row justify-between items-center gap-10 md:gap-12 border-t border-white/5 pt-12 md:pt-16 text-white/10"
        >
           <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-10">
              <div className="flex items-center gap-4">
                 <div className="w-1.5 h-1.5 rounded-full bg-cyan-blue shadow-[0_0_12px_#06B6D4] animate-pulse" />
                 <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] md:tracking-[0.8em] text-white/40 text-center sm:text-left">
                    <CharacterFlicker text="NETWORK STATUS: OPTIMAL" trigger={isContentInView} delay={1500} />
                 </span>
              </div>
              <div className="hidden sm:block w-[1px] h-4 bg-white/5" />
              <div className="flex gap-6">
                {[Globe, Building2, ShieldCheck, Lock].map((Icon, i) => (
                  <motion.a key={i} href="#" whileHover={{ scale: 1.2, color: "#fff" }} className="text-white/20 transition-all">
                    <Icon className="w-4 h-4 md:w-5 md:h-5" />
                  </motion.a>
                ))}
              </div>
           </div>
           
           <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-8 text-[10px] md:text-xs font-mono tracking-[0.2em] md:tracking-[0.4em] uppercase text-center sm:text-left">
              <span className="opacity-50">
                 <CharacterFlicker text="© 2026 // NOVIFY_PROTOCOL" trigger={isContentInView} delay={1800} />
              </span>
              <div className="flex items-center gap-2 px-3 py-1 rounded border border-white/10 bg-white/5 text-[10px]">
                 SIG: 0XF2_A9
              </div>
           </div>
        </motion.div>
      </div>

      <motion.div 
        style={{ y, opacity, scale, willChange: "transform, opacity" }}
        className="absolute bottom-12 md:bottom-24 left-0 w-full text-center pointer-events-none select-none"
      >
        <div className="relative inline-block max-w-full px-4 md:px-6">
          <span className="text-[15vw] md:text-[14vw] lg:text-[16vw] font-black tracking-[0.1em] md:tracking-[0.2em] uppercase font-display text-white leading-none block pl-[0.1em] md:pl-[0.2em]">
            NOVIFY
          </span>
          <motion.div 
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 1 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent skew-x-12 pointer-events-none"
          />
        </div>
      </motion.div>
    </footer>
  );
};
