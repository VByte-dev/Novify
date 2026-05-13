import { useRef, useState, useEffect, memo } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';
import { Globe, Cpu, Zap, Shield, Share2, Activity, ShieldCheck } from 'lucide-react';

const ECOSYSTEM_ITEMS = [
  { category: "Protocol Cluster", title: "TOKEN2049 DUBAI", id: "NODE_DX_01", location: "UAE", icon: Cpu, color: "rgba(6, 182, 212, 0.2)" },
  { category: "Security Mesh", title: "LUMINA NETWORK", id: "NODE_LM_04", location: "GLOBAL", icon: Shield, color: "rgba(139, 92, 246, 0.2)" },
  { category: "Liquidity Hub", title: "AETHER PROTOCOL", id: "NODE_AE_09", location: "EUROPE", icon: Zap, color: "rgba(61, 123, 255, 0.2)" },
  { category: "Compute Node", title: "CIRCUIT CLUSTER", id: "NODE_CC_12", location: "US_EAST", icon: Globe, color: "rgba(255, 255, 255, 0.15)" },
  { category: "Inbound Gateway", id: "NODE_GW_21", title: "SYNAPSE BRIDGE", location: "ASIA", icon: Share2, color: "rgba(6, 182, 212, 0.2)" }
];

// 1. COMPOSITOR-OFFLOADED CSS ANIMATIONS
const OPTIMIZED_STYLES = `
  @keyframes pulse-opacity-custom {
    0%, 100% { opacity: 0.15; }
    50% { opacity: 0.8; }
  }
  @keyframes pulse-height-custom {
    0%, 100% { height: 1.5px; opacity: 0.2; }
    50% { height: 4px; opacity: 0.8; }
  }
  .integrity-segment-pulse {
    animation: pulse-opacity-custom 2s infinite ease-in-out;
  }
  .latency-bar-pulse {
    animation: pulse-height-custom 0.8s infinite ease-in-out;
  }
  .group:hover .integrity-segment-pulse {
    animation-duration: 0.8s;
    opacity: 1;
  }
  .group:hover .latency-bar-pulse {
    animation-duration: 0.4s;
    opacity: 1;
  }
`;

const CharacterFlicker = memo(({ text, delay = 0, trigger = false, persistent = false }: { text: string, delay?: number, trigger?: boolean, persistent?: boolean }) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  useEffect(() => {
    if ((!trigger && !persistent) || !spanRef.current) return;
    
    const runAnimation = () => {
      let iteration = 0;
      const intervalId = setInterval(() => {
        if (!spanRef.current) return;
        
        spanRef.current.textContent = text.split("").map((_, index) => {
          if (index < iteration) return text[index];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("");
        
        if (iteration >= text.length) clearInterval(intervalId);
        iteration += 1/3;
      }, 40);
      return intervalId;
    };

    let mainInterval: any;
    if (persistent) {
      runAnimation();
      mainInterval = setInterval(runAnimation, 5000 + Math.random() * 5000);
    } else {
      const timeoutId = setTimeout(runAnimation, delay);
      return () => clearTimeout(timeoutId);
    }
    
    return () => {
      if (mainInterval) clearInterval(mainInterval);
    };
  }, [text, delay, trigger, persistent]);

  return <span ref={spanRef} className="font-mono">{text}</span>;
});

const SignatureFlicker = memo(({ prefix, id }: { prefix: string, id: string }) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    if (!spanRef.current) return;
    
    const generate = () => {
      if (!spanRef.current) return;
      const hash = Math.random().toString(16).slice(2, 8).toUpperCase();
      spanRef.current.textContent = `${prefix}${id.split('_').pop()}${hash}`;
    };

    generate();
    const interval = setInterval(generate, 3000 + Math.random() * 3000);
    return () => clearInterval(interval);
  }, [prefix, id]);

  return <span ref={spanRef} className="text-[7px] sm:text-[9px] font-mono text-white/30 group-hover:text-cyan-blue/60 transition-colors duration-700" />;
});

const MatrixEffect = memo(({ active }: { active: boolean }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chars = "010101011010110010110101";

  useEffect(() => {
    if (!active || !containerRef.current) {
      if (containerRef.current) containerRef.current.textContent = "";
      return;
    }
    
    const interval = setInterval(() => {
      if (!containerRef.current) return;
      const newChar = chars[Math.floor(Math.random() * chars.length)];
      const current = containerRef.current.textContent || "";
      containerRef.current.textContent = (newChar + current).slice(0, 120);
    }, 80);
    
    return () => clearInterval(interval);
  }, [active]);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.05] flex flex-wrap gap-1 leading-none text-[8px] font-mono break-all break-words select-none transition-opacity duration-700 will-change-contents"
    />
  );
});

const EcosystemCard = memo(({ item, index, scrollYProgress }: { item: typeof ECOSYSTEM_ITEMS[0], index: number, scrollYProgress: any }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const targetPos = (index + 0.5) / 10;
  const scale = useTransform(scrollYProgress, [targetPos - 0.3, targetPos, targetPos + 0.3], [1.1, 0.85, 1.1]);
  const opacity = useTransform(scrollYProgress, [targetPos - 0.4, targetPos, targetPos + 0.4], [0.8, 1, 0.8]);
  
  const springScale = useSpring(scale, { stiffness: 100, damping: 30 });
  const springOpacity = useSpring(opacity, { stiffness: 100, damping: 30 });
  
  return (
    <motion.div 
      style={{ scale: springScale, opacity: springOpacity }}
      className="min-w-[280px] sm:min-w-[400px] md:min-w-[480px] lg:min-w-[540px] snap-center py-8 sm:py-24 px-3 sm:px-4 will-change-transform transform-gpu" 
      onMouseEnter={() => setIsHovered(true)} 
      onMouseLeave={() => setIsHovered(false)}
    >
      <SpotlightCard className="h-[420px] sm:h-[520px] md:h-[560px] lg:h-[600px] group flex flex-col p-6 sm:p-10 md:p-12 lg:p-16 overflow-hidden bg-white/[0.02] border-white/20" glowColor={item.color}>
        <MatrixEffect active={isHovered} />

        <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-1000 pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full animate-[spin_60s_linear_infinite] transform-gpu" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-white/10 rounded-full animate-[spin_40s_linear_infinite_reverse] border-dashed transform-gpu" />
        </div>

        <div className="relative z-10 flex justify-between items-start w-full">
          <div className="relative">
             <div className={`absolute inset-0 bg-white/10 blur-xl rounded-full transition-opacity duration-700 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
             <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-xl group-hover:border-white/30 transition-all duration-500 relative z-10">
               <item.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white/40 group-hover:text-white transition-colors duration-500" />
             </div>
          </div>
          <div className="flex flex-col items-end gap-1.5 sm:gap-2 pt-1 sm:pt-2">
             <div className="text-[8px] sm:text-[10px] md:text-xs font-mono text-white/40 tracking-[0.2em] sm:tracking-[0.3em] font-black uppercase">
                <CharacterFlicker text={item.id} persistent={true} />
             </div>
             <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-white/10 bg-white/5">
                <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-cyan-blue animate-pulse" />
                <span className="text-[7px] sm:text-[9px] md:text-[10px] font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] text-white/50">NODE_ONLINE</span>
             </div>
          </div>
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-center">
          <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8 mt-12 sm:mt-14 md:mt-16">
             <div className="w-6 sm:w-8 h-[1px] bg-white/20" />
             <span className="text-[8px] sm:text-[10px] md:text-label text-accent-blue tracking-[0.2em] sm:tracking-[0.3em] font-black uppercase opacity-80 group-hover:opacity-100 transition-opacity">
               {item.category}
             </span>
          </div>
          
          <h3 className="font-black tracking-tighter leading-[0.9] uppercase text-white font-display group-hover:text-cyan-blue transition-colors duration-500"
              style={{ fontSize: 'clamp(1.5rem, 5vw, var(--font-size-h2))' }}>
             {item.title}
          </h3>
        </div>

        <div className="relative z-10 pt-4 sm:pt-8 border-t border-white/5">
          <div className="flex flex-col gap-3 sm:gap-6 md:gap-8">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 sm:gap-6 text-[8px] sm:text-[10px] md:text-label text-white/30 tracking-[0.1em] sm:tracking-[0.2em]">
                   REGION: {item.location}
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[10px] md:text-label text-accent-blue tracking-[0.1em] font-black">
                   <Activity className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                   STABLE
                </div>
             </div>
             
             <div className="w-full space-y-2.5 sm:space-y-4">
                <div className="flex justify-between text-[8px] sm:text-[10px] md:text-xs font-black uppercase tracking-[0.15em] sm:tracking-[0.25em] text-white/40">
                   <div className="flex items-center gap-1.5 sm:gap-2">
                      <ShieldCheck className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                      INTEGRITY
                   </div>
                   <span className="text-accent-blue">99.8%</span>
                </div>
                <div className="h-1.5 sm:h-2 bg-white/5 rounded-full overflow-hidden border border-white/5 flex items-center p-[1px]">
                   {[...Array(24)].map((_, i) => (
                     <div 
                       key={i}
                       className="h-full flex-1 bg-accent-blue/50 mr-[1px] sm:mr-[1.5px] last:mr-0 rounded-sm integrity-segment-pulse"
                       style={{ animationDelay: `${i * 0.05}s` }}
                     />
                   ))}
                </div>
             </div>

             <div className="flex justify-between items-center pt-2.5 sm:pt-4 border-t border-white/[0.03]">
                <div className="flex flex-col gap-0.5 sm:gap-1">
                   <span className="text-[6px] sm:text-[8px] font-mono text-white/10 uppercase tracking-widest">Node_Hash_Signature</span>
                   <SignatureFlicker prefix="0x" id={item.id} />
                </div>
                <div className="flex items-center gap-4 sm:gap-6">
                   <div className="flex flex-col items-end gap-0.5 sm:gap-1">
                      <span className="text-[6px] sm:text-[8px] font-mono text-white/10 uppercase tracking-widest">Latency</span>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                         <span className="text-[8px] sm:text-[10px] font-black text-white/40 group-hover:text-white transition-colors">24ms</span>
                         <div className="flex gap-0.5 items-end h-1.5 sm:h-2">
                            {[1, 2, 3].map((i) => (
                               <div 
                                  key={i}
                                  className="w-[1px] bg-cyan-blue latency-bar-pulse"
                                  style={{ animationDelay: `${i * 0.1}s` }}
                               />
                            ))}
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
});

export const EcosystemCarousel = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const ITEMS = [...ECOSYSTEM_ITEMS, ...ECOSYSTEM_ITEMS];

  const x = useTransform(scrollYProgress, [0, 1], ["35%", "-85%"]);
  const horizontalShift = useSpring(x, { stiffness: 45, damping: 25, mass: 1.5 });
  
  const rotateY = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const rotateYSpring = useSpring(rotateY, { stiffness: 45, damping: 25 });

  return (
    <section ref={containerRef} className="section-padding overflow-hidden relative">
      <style dangerouslySetInnerHTML={{ __html: OPTIMIZED_STYLES }} />
      <div className="container-max mb-12 sm:mb-24 md:mb-40 relative z-10">
        <div className="inline-flex items-center gap-2 sm:gap-4 px-3 py-1.5 sm:px-6 sm:py-2.5 rounded-lg border border-white/10 bg-white/[0.03] mb-6 sm:mb-12 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.2)] group cursor-pointer">
           <div className="relative flex items-center justify-center w-3 h-3 md:w-4 md:h-4">
              <div className="w-1 md:w-2 h-1 md:h-2 rounded-full bg-cyan-blue shadow-[0_0_12px_#06B6D4] animate-pulse" />
              <div className="absolute inset-0 w-full h-full rounded-full bg-cyan-blue/20 animate-ping" />
           </div>
           <div className="flex flex-col leading-none text-left">
              <span className="text-[9px] md:text-label text-white/80 uppercase font-black">Global Expansion Substrate</span>
              <span className="text-[7px] md:text-xs font-mono text-white/20 tracking-widest mt-0.5 md:mt-1">v3.2 // ACTIVE</span>
           </div>
        </div>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 lg:gap-16">
           <div className="max-w-3xl">
             <motion.h2 
               initial={{ opacity: 0, y: 20 }} 
               whileInView={{ opacity: 1, y: 0 }} 
               viewport={{ once: true }}
               transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} 
               className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-black leading-[0.9] md:leading-[0.85] heading-premium"
             >
               Node <br /> <span className="text-white/20">Ecosystem</span>
             </motion.h2>
           </div>
           <div className="max-w-xl text-left lg:text-right">
              <div className="w-12 sm:w-20 h-[1px] bg-cyan-blue/30 mb-4 sm:mb-8 ml-auto hidden lg:block" />
              <p className="text-[11px] md:text-[18px] sm:text-description text-white/40 leading-relaxed uppercase">
                 High-fidelity talent clusters with synchronized focal substrate scaling.
              </p>
           </div>
        </div>
      </div>
      
      <div className="relative w-full overflow-visible perspective-[2000px] h-[500px] sm:h-[650px] md:h-[700px] lg:h-[750px] flex items-center">
        <div className="absolute inset-y-0 left-0 w-16 sm:w-32 md:w-64 lg:w-96 bg-gradient-to-r from-background via-background/90 to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-32 md:w-64 lg:w-96 bg-gradient-to-l from-background via-background/90 to-transparent z-20 pointer-events-none" />

        <motion.div 
          style={{ x: horizontalShift, rotateY: rotateYSpring }}
          className="flex gap-6 sm:gap-12 w-fit px-[5%] sm:px-[10%]"
        >
          {ITEMS.map((item, i) => (
            <EcosystemCard key={i} item={item} index={i} scrollYProgress={scrollYProgress} />
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 sm:mt-32 flex justify-center">
         <div className="flex flex-col items-center gap-8 sm:gap-12">
            <div className="flex items-center gap-6 sm:gap-10 text-[7px] sm:text-label text-white/10 ml-[1em]">
               <div className="w-12 sm:w-24 h-[1px] bg-gradient-to-r from-transparent to-white/10" />
               <CharacterFlicker text="GLOBAL CONNECTIVITY INTEGRITY: 100%" trigger={true} delay={1000} />
               <div className="w-12 sm:w-24 h-[1px] bg-gradient-to-l from-transparent to-white/10" />
            </div>
            <motion.div 
               animate={{ y: [0, 20, 0], opacity: [0.1, 0.5, 0.1] }}
               transition={{ duration: 4, repeat: Infinity }}
               className="w-[1px] h-20 sm:h-40 bg-gradient-to-b from-white/10 via-cyan-blue/40 to-transparent" 
            />
         </div>
      </div>
    </section>
  );
};