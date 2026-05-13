import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef, useMemo, memo } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustedMarquee } from './components/TrustedMarquee';
import { TalentArchitecture } from './components/TalentArchitecture';
import { MetricsGrid } from './components/MetricsGrid';
import { Testimonials } from './components/Testimonials';
import { EcosystemCarousel } from './components/EcosystemCarousel';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

import { CustomCursor } from './components/CustomCursor';

function ScrollBackground() {
  const { scrollYProgress } = useScroll();
  
  // Advanced Omni-Background Dynamics
  const rotateX = useTransform(scrollYProgress, [0, 1], [5, 20]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, -10]);
  const yShift = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const globalOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.8, 1, 1, 0.8]);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.15, 0.1]);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 bg-black overflow-hidden">
      {/* 1. Deep Perspective Matrix Grid */}
      <motion.div 
        style={{ 
          perspective: 1200,
          rotateX,
          rotateY,
          opacity: globalOpacity
        }}
        className="absolute inset-[-30%] flex items-center justify-center"
      >
        <motion.div 
          style={{ opacity: gridOpacity }}
          className="absolute inset-0"
        >
          {/* Level 1: Macro Structure (100px) */}
          <div 
            className="absolute inset-0"
            style={{ 
              backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)`,
              backgroundSize: '100px 100px',
              maskImage: 'radial-gradient(ellipse at 50% 50%, black 0%, transparent 90%)'
            }} 
          />
          
          {/* Level 2: Micro Detail (25px) */}
          <div 
            className="absolute inset-0"
            style={{ 
              backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)`,
              backgroundSize: '25px 25px',
              maskImage: 'radial-gradient(ellipse at 50% 50%, black 0%, transparent 80%)'
            }} 
          />

          {/* Pulsing Intersections (Technical Accent) */}
          <motion.div 
            animate={{ opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0"
            style={{ 
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(6,182,212,0.8) 1px, transparent 0)`,
              backgroundSize: '100px 100px',
              maskImage: 'radial-gradient(ellipse at 50% 50%, black 0%, transparent 70%)'
            }}
          />
        </motion.div>

        {/* 2. Primary Atmospheric Engine */}
        <motion.div 
          style={{ y: yShift }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {/* Cyan Core Pulse */}
          <div className="absolute w-[70vw] h-[70vw] bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.2)_0%,transparent_70%)] blur-[120px] mix-blend-plus-lighter" />
          
          {/* Accent Blue Depth Wave */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.15, 0.1]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[80vw] h-[80vw] bg-[radial-gradient(circle_at_center,rgba(61,123,255,0.1)_0%,transparent_70%)] blur-[150px] mix-blend-screen" 
          />

          {/* Electric Purple Lateral Highlights */}
          <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.08)_0%,transparent_70%)] blur-[100px] mix-blend-plus-lighter" />
          <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.08)_0%,transparent_70%)] blur-[100px] mix-blend-plus-lighter" />
        </motion.div>
      </motion.div>

      {/* 3. Orbital Tech Spheres (Parallax Layers) */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          style={{ 
            y: useTransform(scrollYProgress, [0, 1], [`${10 + i * 20}%`, `${-10 - i * 20}%`]),
            opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.02, 0.05, 0.02]),
            width: `${200 + i * 150}px`, 
            height: `${200 + i * 150}px`,
            left: i % 2 === 0 ? '-5%' : 'auto',
            right: i % 2 !== 0 ? '-5%' : 'auto',
            top: `${20 + i * 15}%`,
            zIndex: -10 + i
          }}
          className="absolute border border-white/10 rounded-full flex items-center justify-center"
        >
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 30 + i * 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-t border-white/5 rounded-full"
          />
        </motion.div>
      ))}

      {/* 4. Global Scanline System */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{ y: ["-100%", "200%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 w-full h-[40vh] bg-gradient-to-b from-transparent via-white/[0.015] to-transparent"
        />
      </div>

      {/* 5. Peripheral Lighting (Static but high impact) */}
      <div className="absolute top-0 left-0 w-full h-[30vh] bg-gradient-to-b from-cyan-blue/5 to-transparent opacity-20" />
      <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-accent-blue/5 to-transparent opacity-20" />

      {/* 6. Micro-Grain Texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />
    </div>
  );
}

const ScrollRevealText = memo(({ text }: { text: string }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "start 0.2"]
  });

  const words = useMemo(() => text.split(" "), [text]);
  
  return (
    <div ref={container} className="w-full flex justify-center px-4">
      <p className="relative font-medium text-white leading-[1.15] font-manifesto tracking-tight max-w-[min(90vw,1200px)] flex flex-wrap justify-center gap-x-[0.2em] gap-y-[0.1em]"
         style={{ fontSize: 'clamp(1.5rem, 4.5vw, 3.5rem)' }}>
        {words.map((word: string, i: number) => {
          const start = i / words.length;
          const end = start + (1 / words.length);
          const isItalic = word.includes('"') || word.includes("'");
          return (
            <Word key={i} progress={scrollYProgress} range={[start, end]}>
              <span className={isItalic ? "italic opacity-80" : ""}>{word}</span>
            </Word>
          );
        })}
      </p>
    </div>
  );
});

ScrollRevealText.displayName = 'ScrollRevealText';

const Word = memo(({ children, progress, range }: { children: React.ReactNode, progress: any, range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const y = useTransform(progress, range, [10, 0]);
  
  return (
    <motion.span 
      style={{ opacity, y }} 
      className="relative transform-gpu will-change-[opacity,transform]"
    >
      {children}
    </motion.span>
  );
});

Word.displayName = 'Word';

function App() {
  return (
    <div className="min-h-screen bg-background text-white selection:bg-accent-blue/30 overflow-x-hidden relative">
      <CustomCursor />
      <ScrollBackground />
      <Navbar />
      <main>
        <div id="home"><HeroSection /></div>
        <TrustedMarquee />
        <div id="about"><TalentArchitecture /></div>
        <div id="start-hiring"><MetricsGrid /></div>
        
        {/* Quote Section Refined with Scroll Reveal */}
        <section className="pt-20 md:pt-32 pb-20 md:pb-32 container-max text-center relative overflow-hidden flex flex-col items-center px-6">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
           <ScrollRevealText text='"From founder vision to cultural fit, we handle the intangibles that tech can&apos;t touch. This is human-Mled hiring, supercharged by technology."' />
           <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-12 md:mt-24 flex items-center justify-center gap-4 md:gap-6"
           >
              <div className="w-9 h-9 md:w-14 md:h-14 rounded-full bg-neutral-900 border border-white/10 shadow-2xl overflow-hidden relative group shrink-0">
                 <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent transition-opacity group-hover:opacity-100" />
                 <div className="absolute inset-0 bg-accent-blue/5 blur-xl group-hover:bg-accent-blue/10 transition-all" />
              </div>

              <div className="text-left">
                 <div className="font-black text-white tracking-tighter uppercase font-display leading-none heading-premium"
                      style={{ fontSize: 'clamp(0.75rem, 2vw, 1.125rem)' }}>
                    Angelica Ortega
                 </div>
                 <div className="text-white/20 uppercase tracking-[0.2em] mt-1"
                      style={{ fontSize: 'clamp(0.55rem, 0.8vw, 0.625rem)' }}>
                    Founder | Novify Protocol
                 </div>
              </div>
           </motion.div>
        </section>

        <div id="blog"><Testimonials /></div>
        <EcosystemCarousel />
        <div id="contact"><FinalCTA /></div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
