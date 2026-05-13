import { motion, useScroll, useTransform, useSpring, AnimatePresence, useInView, useMotionValue } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Cpu, Network, Shield, Zap, Database, Share2, Activity } from 'lucide-react';

const NODE_LAYERS = [
  { title: "Compute substrate", id: "NODE_L0_01", icon: Cpu, desc: "High-density processing cores for complex human-stack optimization.", status: "Active" },
  { title: "Neural bridge", id: "NODE_L1_04", icon: Activity, desc: "Synchronized skill-to-protocol mapping with zero latency.", status: "Optimal" },
  { title: "Security mesh", id: "NODE_L2_09", icon: Shield, desc: "Decentralized validation layers for immutable cultural fit.", status: "Secured" },
  { title: "Liquidity engine", id: "NODE_L3_12", icon: Zap, desc: "On-demand talent deployment with predictive yield modeling.", status: "Fluid" },
  { title: "Audit consensus", id: "NODE_L4_18", icon: Database, desc: "Verified performance ledger tied to protocol-level benchmarks.", status: "Audited" },
  { title: "Inbound gateway", id: "NODE_L5_21", icon: Share2, desc: "Surgical filtering of high-signal engineering profiles.", status: "Online" },
  { title: "Protocol core", id: "NODE_L6_00", icon: Network, desc: "Autonomous governance of the human-capital lifecycle.", status: "Stable" }
];

const CharacterFlicker = ({ text, delay = 0, trigger = false }: { text: string, delay?: number, trigger?: boolean }) => {
  const [display, setDisplay] = useState("");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&";
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!trigger) return;
    
    let timeoutId: ReturnType<typeof setTimeout>;
    let intervalId: ReturnType<typeof setInterval>;

    timeoutId = setTimeout(() => {
      let iteration = 0;
      intervalId = setInterval(() => {
        // Optimized string generation
        let result = "";
        for (let i = 0; i < text.length; i++) {
          if (i < iteration) {
            result += text[i];
          } else {
            result += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        setDisplay(result);
        
        if (iteration >= text.length) clearInterval(intervalId);
        iteration += 0.5;
      }, 50); // Slightly relaxed interval for main thread breathing room
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, delay, trigger]);

  return <span className="font-mono will-change-contents">{display || ""}</span>;
};

const NodeCard = ({ node, index, rotateX, yShift, scrollYProgress }: { node: typeof NODE_LAYERS[0], index: number, rotateX: any, yShift: any, scrollYProgress: any }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isInView = useInView(cardRef, { once: true, margin: "-10% 0px" });
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setBooted(true), 1200 + index * 100);
      return () => clearTimeout(timer);
    }
  }, [isInView, index]);

  const opacity = useTransform(
    scrollYProgress, 
    [0, 0.15, 0.35, 0.65, 0.85, 1], 
    [0, 0.2, 1, 1, 0.2, 0]
  );

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        rotateX,
        y: yShift,
        z: index * 40,
        opacity,
        top: `calc(${index} * var(--node-spacing, 85px))`, 
        zIndex: 10 - index,
        transformStyle: "preserve-3d",
        willChange: "transform, opacity",
      }}
      whileHover={{ 
        scale: 1.02, 
        z: (index * 40) + 120,
        y: -15,
        transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
      }}
      className={`w-full max-w-[95%] md:max-w-5xl h-[70px] sm:h-20 md:h-24 rounded-[16px] sm:rounded-[24px] md:rounded-[32px] glass flex items-center px-3 sm:px-6 md:px-10 relative overflow-hidden transition-all duration-700 border absolute shadow-[0_20px_40px_rgba(0,0,0,0.4)] md:shadow-[0_30px_60px_rgba(0,0,0,0.5)] cursor-pointer transform-gpu ${booted ? 'bg-white/[0.04] border-white/20' : 'bg-white/[0.01] border-white/10'}`}
    >
      <div className={`absolute inset-0 opacity-[0.05] pointer-events-none transition-opacity duration-1000 transform-gpu ${booted ? 'opacity-[0.1]' : 'opacity-0'}`} 
           style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 0.5px, transparent 0)', backgroundSize: '24px 24px' }} />

      <AnimatePresence>
        {isInView && !booted && (
          <motion.div 
            initial={{ y: '-100%' }}
            animate={{ y: '200%' }}
            transition={{ duration: 1, ease: "linear", repeat: Infinity }}
            className="absolute inset-0 w-full h-[2px] bg-cyan-blue shadow-[0_0_20px_#06B6D4] z-20 pointer-events-none will-change-transform"
          />
        )}
      </AnimatePresence>

      <div className={`flex items-center justify-between w-full relative z-10 transition-all duration-1000 transform-gpu ${booted ? 'opacity-100' : 'opacity-40'}`}>
        <div className="absolute inset-0 pointer-events-none -m-1">
           <motion.div animate={{ scale: isHovered && booted ? 1 : 0.8, opacity: isHovered && booted ? 1 : 0 }} className="absolute top-0 left-0 w-3 h-3 md:w-4 md:h-4 border-t border-l border-cyan-blue/60 will-change-transform" />
           <motion.div animate={{ scale: isHovered && booted ? 1 : 0.8, opacity: isHovered && booted ? 1 : 0 }} className="absolute top-0 right-0 w-3 h-3 md:w-4 md:h-4 border-t border-r border-cyan-blue/60 will-change-transform" />
           <motion.div animate={{ scale: isHovered && booted ? 1 : 0.8, opacity: isHovered && booted ? 1 : 0 }} className="absolute bottom-0 left-0 w-3 h-3 md:w-4 md:h-4 border-b border-l border-cyan-blue/60 will-change-transform" />
           <motion.div animate={{ scale: isHovered && booted ? 1 : 0.8, opacity: isHovered && booted ? 1 : 0 }} className="absolute bottom-0 right-0 w-3 h-3 md:w-4 md:h-4 border-b border-r border-cyan-blue/60 will-change-transform" />
        </div>

        <div className="flex items-center gap-3 sm:gap-6 md:gap-10">
          <div className="relative shrink-0">
            <div className={`absolute inset-0 bg-cyan-blue/30 blur-xl rounded-full transition-opacity duration-500 transform-gpu ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
            <motion.div 
              animate={booted ? { 
                y: isHovered ? [0, -2, 2, -1, 0] : [0, -2, 0],
                x: isHovered ? [-1, 1, -1, 1, 0] : 0,
                scale: isHovered ? [1, 1.05, 0.95, 1.02, 1] : 1,
              } : {}}
              transition={{ 
                y: isHovered 
                  ? { duration: 0.2, repeat: Infinity, repeatType: "mirror" }
                  : { duration: 4, repeat: Infinity, ease: "easeInOut" },
                x: { duration: 0.15, repeat: Infinity, repeatType: "mirror" },
                scale: { duration: 0.2, repeat: Infinity }
              }}
              className={`w-9 h-9 sm:w-11 sm:h-11 md:w-14 md:h-14 rounded-lg sm:rounded-xl md:rounded-2xl border flex items-center justify-center relative z-10 transition-all duration-700 transform-gpu ${booted ? 'bg-white/10 border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.05)]' : 'bg-white/5 border-white/10'}`}
            >
              <node.icon className={`w-3.5 h-3.5 sm:w-5 sm:h-5 md:w-6 md:h-6 transition-colors duration-500 ${booted ? 'text-white' : 'text-white/20'}`} />
              
              <AnimatePresence>
                {booted && isHovered && (
                  <>
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.5, 0], x: [-3, 3, -1] }}
                      transition={{ duration: 0.2, repeat: Infinity }}
                      className="absolute inset-0 bg-cyan-blue/20 rounded-lg sm:rounded-xl md:rounded-2xl mix-blend-screen pointer-events-none transform-gpu"
                    />
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.3, 0], x: [3, -3, 1] }}
                      transition={{ duration: 0.25, repeat: Infinity, delay: 0.1 }}
                      className="absolute inset-0 bg-electric-purple/20 rounded-lg sm:rounded-xl md:rounded-2xl mix-blend-screen pointer-events-none transform-gpu"
                    />
                  </>
                )}
              </AnimatePresence>
            </motion.div>
            {booted && (
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 rounded-full bg-[#000] border border-white/20 flex items-center justify-center shadow-lg z-20">
                 <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 md:w-2 md:h-2 rounded-full bg-cyan-blue animate-pulse shadow-[0_0_8px_#06B6D4]" />
              </div>
            )}
          </div>

          <div className="text-left">
            <div className="text-[7px] sm:text-[9px] md:text-xs font-mono text-cyan-blue/60 tracking-[0.2em] uppercase mb-0.5 md:mb-1 font-black">
              {isInView && <CharacterFlicker text={node.id} trigger={isInView} delay={index * 100} />}
            </div>
            <div className={`font-display font-black uppercase tracking-tighter transition-all duration-500 text-sm sm:text-lg md:text-xl lg:text-2xl ${booted ? 'text-white' : 'text-white/30'}`}>
              {booted ? node.title : "Analyzing Substrate..."}
            </div>
          </div>

          <div className={`hidden lg:block max-w-[280px] xl:max-w-[320px] ml-6 xl:ml-12 border-l border-white/10 pl-6 xl:pl-8 transition-all duration-700 ${booted && isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
            <p className="text-[10px] xl:text-small text-white/50 leading-relaxed font-sans font-bold uppercase tracking-wider">
              {node.desc}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1 md:gap-3 shrink-0">
          <div className={`px-1.5 py-0.5 sm:px-3 sm:py-1 md:px-4 md:py-1.5 rounded md:rounded-lg border bg-white/5 text-[7px] sm:text-[9px] md:text-label transition-all duration-500 ${booted ? 'text-white/60 border-white/20' : 'text-white/10 border-white/5'}`}>
            {booted ? node.status : "BOOTING"}
          </div>
          <div className="flex gap-1 md:gap-2 items-center">
             <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-white/20" />
             <div className={`w-1 md:w-1.5 h-1 md:h-1.5 rounded-full transition-colors duration-1000 ${booted ? 'bg-cyan-blue' : 'bg-white/10'}`} />
             <div className="w-6 sm:w-10 md:w-12 h-0.5 sm:h-1 md:h-1.5 rounded-full bg-white/10 overflow-hidden border border-white/10">
                <motion.div 
                  animate={booted ? { x: ['-100%', '100%'] } : {}}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                  className={`w-1/2 h-full transition-colors duration-1000 transform-gpu ${booted ? 'bg-cyan-blue/50' : 'bg-white/20'}`}
                />
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const TalentArchitecture = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ 
    target: containerRef, 
    offset: ["start end", "end start"] 
  });

  const rawRotateX = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const rawYShift = useTransform(scrollYProgress, [0, 1], [30, -30]);

  const rotateX = useSpring(rawRotateX, { stiffness: 35, damping: 22, mass: 1.5 });
  const yShift = useSpring(rawYShift, { stiffness: 35, damping: 22, mass: 1.5 });

  return (
    <section ref={containerRef} className="pt-24 sm:pt-32 md:pt-44 lg:pt-56 pb-32 sm:pb-44 md:pb-56 container-max text-center relative overflow-visible px-4">
      
      <div className="relative z-10 mb-16 sm:mb-20 md:mb-24 lg:mb-28">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 sm:gap-4 px-3 py-1.5 sm:px-6 sm:py-2.5 rounded-lg border border-white/10 bg-white/[0.03] mb-6 sm:mb-12 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.2)] group cursor-pointer"
        >
           <div className="relative flex items-center justify-center w-3 h-3 md:w-4 md:h-4">
              <div className="w-1 md:w-2 h-1 md:h-2 rounded-full bg-cyan-blue shadow-[0_0_12px_#06B6D4] animate-pulse" />
              <div className="absolute inset-0 w-full h-full rounded-full bg-cyan-blue/20 animate-ping" />
           </div>
           <div className="flex flex-col leading-none text-left">
              <span className="text-[9px] md:text-label text-white/80 uppercase font-black">Node Core Infrastructure</span>
              <span className="text-[7px] md:text-xs font-mono text-white/20 tracking-widest mt-0.5 md:mt-1">v4.2.8 // OPERATIONAL</span>
           </div>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }} 
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-black leading-[0.9] md:leading-[0.85] heading-premium mb-8 sm:mb-12"
        >
          Protocol <span className="text-white/20">Nodes</span>
        </motion.h2>
        
        <p className="text-[10px] sm:text-sm md:text-description max-w-3xl mx-auto text-white/30 leading-relaxed font-sans mt-8 sm:mt-12 uppercase px-4 sm:px-0">
          Visualizing the high-density processing substrate for global engineering deployment. <br className="hidden sm:block" /> Integrity verified. Substrate operational.
        </p>
      </div>

      <div 
        className="perspective-[2500px] sm:perspective-[3500px] h-[380px] sm:h-[600px] md:h-[700px] relative flex flex-col items-center"
        style={{ '--node-spacing': 'clamp(40px, 5.5vw, 65px)' } as React.CSSProperties}
      >
        {NODE_LAYERS.map((node, i) => (
          <NodeCard 
            key={node.id} 
            node={node} 
            index={i} 
            rotateX={rotateX} 
            yShift={yShift} 
            scrollYProgress={scrollYProgress} 
          />
        ))}
      </div>

      <div className="mt-32 sm:mt-56 flex flex-col items-center gap-8 sm:gap-12">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 sm:gap-8 text-[10px] sm:text-label text-white/10"
        >
           <motion.div 
             initial={{ width: 0 }}
             whileInView={{ width: 64 }}
             transition={{ duration: 1.5, ease: "easeOut" }}
             className="h-[1px] bg-gradient-to-r from-transparent to-white/20" 
           />
           <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-1 h-1 rounded-full bg-cyan-blue/40 animate-pulse" />
              <CharacterFlicker text="PROTOCOL SUBSTRATE LOGIC VERIFIED" trigger={true} delay={1000} />
           </div>
           <motion.div 
             initial={{ width: 0 }}
             whileInView={{ width: 64 }}
             transition={{ duration: 1.5, ease: "easeOut" }}
             className="h-[1px] bg-gradient-to-l from-transparent to-white/20" 
           />
        </motion.div>
        <motion.div 
           animate={{ y: [0, 10, 0], opacity: [0.1, 0.3, 0.1] }}
           transition={{ duration: 4, repeat: Infinity }}
           className="w-[1px] h-20 sm:h-32 bg-gradient-to-b from-cyan-blue/40 to-transparent" 
        />
      </div>
    </section>
  );
};