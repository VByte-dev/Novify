import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { CommandButton } from './CommandButton';
import { ArrowUpRight, Activity, Terminal, Crosshair, Globe } from 'lucide-react';
import { useRef, useState, useEffect, memo } from 'react';

const MatrixText = ({ text, delay = 0 }: { text: string, delay?: number }) => {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#!@%^&*()";
  const [displayText, setDisplayText] = useState(text);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(true);
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!isAnimating) return;

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text.split("").map((char, index) => {
          if (index < iteration) return text[index];
          if (char === " ") return " ";
          return characters[Math.floor(Math.random() * characters.length)];
        }).join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }
      iteration += 1/3;
    }, 30);

    return () => clearInterval(interval);
  }, [isAnimating, text]);

  return <span className="inline-block">{displayText}</span>;
};

const CoordinateMarkers = memo(() => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
    <div className="absolute top-10 left-10 flex gap-4 items-center">
      <div className="w-4 h-px bg-white/40" />
      <span className="text-xs font-mono text-white/40 tracking-[0.4em]">LAT_04.81</span>
    </div>
    <div className="absolute bottom-10 right-10 flex gap-4 items-center">
      <span className="text-xs font-mono text-white/40 tracking-[0.4em]">LONG_12.92</span>
      <div className="w-4 h-px bg-white/40" />
    </div>
    <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/10" />
    <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10" />
    <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/10" />
    <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/10" />
  </div>
));

const StaggeredText = ({ text, delay = 0, className = "" }: { text: string, delay?: number, className?: string }) => {
  const words = text.split(" ");
  return (
    <div className={`flex flex-wrap ${className}`}>
      {words.map((word, wordIndex) => (
        <div key={wordIndex} className="overflow-hidden flex mr-[0.25em] last:mr-0 px-1 -mx-1">
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={charIndex}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                duration: 0.8, 
                delay: delay + (wordIndex * 0.1) + (charIndex * 0.02), 
                ease: [0.16, 1, 0.3, 1] 
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </div>
      ))}
    </div>
  );
};

const QuantumCore = memo(({ springX, springY }: { springX: any, springY: any }) => {
  return (
    <div className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] md:w-[550px] md:h-[550px] lg:w-[600px] lg:h-[600px] xl:w-[650px] xl:h-[650px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.08)_0%,transparent_70%)] blur-[120px]" />
      <motion.div 
        style={{ 
          rotateX: useTransform(springY, [-25, 25], [20, -20]), 
          rotateY: useTransform(springX, [-25, 25], [-20, 20]), 
          transformStyle: "preserve-3d",
          translateZ: 0 
        }}
        className="relative w-full h-full flex items-center justify-center will-change-transform"
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
           <div className="w-full h-px bg-white" />
           <div className="w-px h-full bg-white absolute" />
        </div>
        {[...Array(3)].map((_, i) => (
          <motion.div 
            key={i}
            animate={{ rotateZ: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 30 + i * 15, repeat: Infinity, ease: "linear" }}
            className="absolute border border-white/5 rounded-full will-change-transform"
            style={{ 
              width: `${65 + i * 18}%`, 
              height: `${65 + i * 18}%`,
              transform: `rotateX(${65 + i * 8}deg) rotateY(${i * 60}deg) translateZ(0)`
            }}
          >
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-blue/40 shadow-[0_0_8px_#06B6D4]" />
          </motion.div>
        ))}
        <motion.div 
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          style={{ translateZ: 140 }}
          className="relative z-10 w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 lg:w-56 lg:h-56 rounded-[32px] sm:rounded-[48px] md:rounded-[64px] bg-white flex items-center justify-center shadow-[0_50px_100px_rgba(0,0,0,0.5)] group overflow-hidden will-change-transform"
        >
           <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-40" />
           <span className="text-black font-black text-7xl sm:text-8xl md:text-[140px] lg:text-[160px] font-display leading-none z-10 select-none">N</span>
        </motion.div>
      </motion.div>
    </div>
  );
});

export const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scanComplete, setScanComplete] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 50);
    mouseY.set(y * 50);
  };

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -180]);

  return (
    <section 
      ref={containerRef} 
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 md:pt-40 md:pb-32 lg:pt-52 lg:pb-32 overflow-hidden select-none"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <CoordinateMarkers />
      </motion.div>

      <div className="container-max z-10 relative px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          
          {/* Hero Narrative Block (Col 1-7) */}
          <motion.div 
            style={{ opacity: scrollOpacity, y: contentY, translateZ: 0 }}
            className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start will-change-transform"
          >
            {/* Industrial Status Badge - Tightened Margin */}
            <motion.div 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }} 
              className="inline-flex items-center gap-3 md:gap-4 px-4 py-2 md:px-5 md:py-2.5 rounded-lg border border-white/10 bg-white/[0.03] backdrop-blur-xl mb-8 md:mb-10 shadow-[0_0_40px_rgba(0,0,0,0.2)] group cursor-pointer"
            >
               <div className="relative flex items-center justify-center w-3.5 h-3.5 md:w-4 md:h-4">
                  <Crosshair className="w-3 h-3 md:w-3.5 md:h-3.5 text-cyan-blue group-hover:rotate-90 transition-transform duration-700" />
                  <div className="absolute inset-0 w-full h-full rounded-full bg-cyan-blue/20 animate-ping" />
               </div>
               <div className="flex flex-col leading-none text-left">
                  <span className="text-[10px] md:text-label text-white/80">Substrate Verified</span>
                  <span className="text-[8px] md:text-xs font-mono text-white/20 tracking-[0.2em] md:tracking-widest mt-0.5 md:mt-1">AUTH_CORE_v4.8.2 // SECURE</span>
               </div>
            </motion.div>

            {/* Monolith Heading - Refined Rhythm */}
            <div className="relative mb-8 md:mb-12 perspective-3000 w-full">
              <motion.div
                style={{ 
                  rotateX: useTransform(springY, v => v * -0.1), 
                  rotateY: useTransform(springX, v => v * 0.1),
                  transformStyle: "preserve-3d",
                  translateZ: 0 
                }}
                className="flex flex-col items-center lg:items-start will-change-transform"
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-black leading-[0.9] md:leading-[0.85] text-white relative tracking-tighter">
                  <StaggeredText text="THE PREMIER" delay={0.2} />
                  <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white/80 to-white/10 block">
                    <StaggeredText text="TALENT LAYER" delay={0.4} />
                  </span>
                  
                  {/* Visual Depth Shadow - Subtle Blur */}
                  <motion.div 
                    style={{ x: useTransform(springX, v => v * 0.2), y: useTransform(springY, v => v * 0.2), translateZ: 0 }}
                    className="absolute inset-0 text-white/[0.012] pointer-events-none translate-x-4 translate-y-4 md:translate-x-8 md:translate-y-8 hidden lg:block select-none blur-[4px] will-change-transform"
                  >
                    THE PREMIER<br />TALENT LAYER
                  </motion.div>
                </h1>
              </motion.div>
            </div>

            <div className="max-w-xl space-y-8 md:space-y-12 flex flex-col items-center lg:items-start">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2, delay: 0.8 }}
                className="text-xs sm:text-sm md:text-description text-white uppercase border-l-2 border-cyan-blue/30 pl-6 md:pl-10 text-center lg:text-left leading-relaxed"
              >
                <MatrixText text="Orchestrating high-fidelity human capital for the global Web3 infrastructure stack." delay={1} />
              </motion.p>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-10 lg:gap-14 w-full sm:w-auto">
                <CommandButton 
                  variant="cyan" 
                  icon={ArrowUpRight} 
                  metadata="INIT_BUILD_v4.8"
                  className="w-full sm:w-[220px] md:w-[280px]"
                >
                  Initiate Build
                </CommandButton>
                
                <CommandButton 
                  variant="white" 
                  icon={Globe} 
                  metadata="MANIFESTO_v1.0"
                  className="w-full sm:w-[220px] md:w-[280px]"
                >
                  The Manifesto
                </CommandButton>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual Core (Col 8-12) */}
          <motion.div 
            style={{ 
              y: useTransform(scrollYProgress, [0, 1], [0, -300]), 
              opacity: scrollOpacity,
              scale: useTransform(scrollYProgress, [0, 0.4], [1, 0.9]),
              translateZ: 0
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end mt-12 lg:mt-0 will-change-transform"
          >
            <div className="relative group scale-75 sm:scale-90 md:scale-100 lg:scale-100 xl:scale-110 origin-center lg:origin-right">
               <QuantumCore springX={springX} springY={springY} />
               
               {/* Enhanced Network Telemetry Card */}
               <motion.div 
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: 1.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                 className="absolute -bottom-10 -right-2 md:bottom-4 md:-right-6 lg:-right-10 glass p-4 md:p-6 rounded-[20px] md:rounded-[24px] border-white/10 w-44 md:w-64 backdrop-blur-3xl shadow-[0_50px_100px_rgba(0,0,0,0.6)] overflow-hidden group/panel z-20 will-change-transform"
                 style={{ translateZ: 0 }}
               >
                  <div className="relative z-10">
                     <div className="flex items-center justify-between mb-3 md:mb-6">
                        <div className="flex items-center gap-1.5 md:gap-3">
                           <div className="relative flex items-center justify-center">
                              <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-cyan-blue shadow-[0_0_10px_#06B6D4]" />
                              <div className="absolute inset-0 w-full h-full rounded-full bg-cyan-blue/40 animate-ping" />
                           </div>
                           <span className="text-[8px] md:text-label text-white/50">Live Telemetry</span>
                        </div>
                        <div className="px-1 py-0.5 rounded-md bg-cyan-blue/10 border border-cyan-blue/20">
                           <span className="text-[7px] md:text-xs font-mono text-cyan-blue font-bold tracking-tighter">NODE_742</span>
                        </div>
                     </div>

                     <div className="flex items-end gap-1.5 md:gap-3 mb-3 md:mb-6">
                        <div className="text-2xl md:text-4xl font-extrabold text-white font-display tracking-tighter leading-none">99.98<span className="text-sm md:text-xl text-white/40 ml-0.5">%</span></div>
                        <div className="flex flex-col mb-0.5">
                           <span className="text-[7px] md:text-xs font-black text-cyan-blue uppercase tracking-widest leading-none">Uptime</span>
                           <span className="text-[7px] md:text-xs font-mono text-white/20 mt-0.5 md:mt-1 uppercase">SLA_VERIFIED</span>
                        </div>
                     </div>

                     {/* Mini Waveform Visualization */}
                     <div className="h-6 md:h-10 w-full flex items-end gap-0.5 md:gap-1 mb-3 md:mb-6 px-1">
                        {[...Array(8)].map((_, i) => (
                           <motion.div 
                              key={i}
                              animate={{ height: ["40%", "90%", "60%", "100%", "50%"] }}
                              transition={{ 
                                 duration: 1.5 + (i * 0.1), 
                                 repeat: Infinity, 
                                 ease: "easeInOut",
                                 delay: i * 0.05 
                              }}
                              className="flex-1 bg-gradient-to-t from-cyan-blue/40 to-cyan-blue rounded-t-[1px] will-change-[height]"
                           />
                        ))}
                     </div>

                     <div className="pt-2 md:pt-4 border-t border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-1 md:gap-2">
                           <Activity className="w-2 md:w-3 h-2 md:h-3 text-cyan-blue" />
                           <span className="text-[7px] md:text-xs font-mono text-white/30 uppercase tracking-tighter">Packet_Stream</span>
                        </div>
                        <div className="flex items-center gap-0.5 md:gap-1">
                           <span className="text-[8px] md:text-label font-mono text-white/60">2.4ms</span>
                           <div className="w-0.5 md:w-1 h-0.5 md:h-1 rounded-full bg-emerald-500 animate-pulse" />
                        </div>
                     </div>
                  </div>
               </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2, delay: 2.5 }}
        className="absolute bottom-12 flex flex-col items-center gap-8"
      >
        <div className="flex items-center gap-12">
           <div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-white/10" />
           <div className="text-label text-white/10 ml-[1em]">SUBSTRATE_CORE_LOGIC</div>
           <div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-white/10" />
        </div>
        <motion.div 
           animate={{ y: [0, 25, 0], opacity: [0.1, 0.5, 0.1] }} transition={{ duration: 4, repeat: Infinity }}
           className="w-px h-24 bg-gradient-to-b from-cyan-blue/60 via-white/10 to-transparent shadow-[0_0_15px_rgba(6,182,212,0.3)]" 
        />
      </motion.div>

      {/* Cinematic Intro Scanner */}
      <AnimatePresence>
        {!scanComplete && (
          <motion.div 
            key="intro-scanner"
            exit={{ opacity: 0, filter: 'blur(20px)' }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 pointer-events-none z-50 overflow-hidden"
          >
            <motion.div 
              initial={{ y: "-30vh" }}
              animate={{ y: "100vh" }}
              onAnimationComplete={() => setScanComplete(true)}
              transition={{ 
                duration: 2.5, 
                ease: [0.7, 0, 0.3, 1],
                delay: 0.2
              }}
              className="relative w-full h-[30vh]"
            >
              {/* Main Scanner Line */}
              <div className="absolute bottom-0 w-full h-[2px] bg-cyan-blue shadow-[0_0_30px_#06B6D4,0_0_60px_#06B6D4]" />
              {/* Scanning Beam Glow */}
              <div className="absolute bottom-0 w-full h-full bg-gradient-to-t from-cyan-blue/15 to-transparent" />
              
              {/* Scanner Metadata Display */}
              <div className="absolute bottom-4 right-10 flex flex-col items-end gap-1">
                <span className="text-xs font-mono text-cyan-blue tracking-widest uppercase">Environment_Scan_v4.2</span>
                <span className="text-xs font-mono text-cyan-blue/40 tracking-[0.4em]">INIT_CORE_SUBSTRATE_VERIFIED</span>
              </div>
            </motion.div>

            {/* Rapid Secondary Sweep */}
            <motion.div 
              initial={{ y: "-15vh" }}
              animate={{ y: "100vh" }}
              transition={{ 
                duration: 1.5, 
                ease: "easeInOut",
                delay: 0.5
              }}
              className="absolute w-full h-[15vh] opacity-30"
            >
              <div className="absolute bottom-0 w-full h-px bg-white shadow-[0_0_20px_#fff]" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};