import { useState, useRef, useEffect, memo, useCallback } from 'react';
import { motion, AnimatePresence, useInView, useSpring, useTransform, useMotionValue } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';
import { Quote, Fingerprint, Globe, Building2, ShieldCheck, Lock } from 'lucide-react';

const TESTIMONIALS = [
  { text: "Seamless integration of high-fidelity human capital into our development cycles. A transformative partnership.", author: "Tom Gillingham", title: "VP Growth", company: "CIRCUIT", type: "Deployment", id: "VAL_01" },
  { text: "Precision filtering and technical alignment that significantly reduced our time-to-market. Exceptional talent.", author: "Jake Lewis", title: "Head of Ops", company: "IRVS", type: "Integration", id: "VAL_02" },
  { text: "Novify understands the unique architectural requirements of Web3 protocols better than any network.", author: "Célim Starck", title: "Founder", company: "Nefture", type: "Protocol", id: "VAL_03" },
  { text: "The network provides access to elite engineering talent that is technically outstanding and culturally aligned.", author: "Sarah Chen", title: "CTO", company: "LUMINA", type: "Acquisition", id: "VAL_04" },
  { text: "A strategic partner in our growth, providing consistent high-signal profiles across all core verticals.", author: "Marcus Thorne", title: "Director", company: "AETHER", type: "Strategic", id: "VAL_05" },
  { text: "Attuned to our technical needs and consistently over-delivering on candidate quality and speed.", author: "Elena Rossi", title: "Eng Lead", company: "SYNAPSE", type: "Performance", id: "VAL_06" }
];

const CharacterFlicker = memo(({ text, trigger = false, delay = 0 }: { text: string, trigger?: boolean, delay?: number }) => {
  const [display, setDisplay] = useState("");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  useEffect(() => {
    if (!trigger) return;
    
    const timeout = setTimeout(() => {
      let iteration = 0;
      const interval = setInterval(() => {
        // Optimized string generation to avoid excessive allocations
        let result = "";
        for (let i = 0; i < text.length; i++) {
          if (i < iteration) {
            result += text[i];
          } else {
            result += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        setDisplay(result);
        
        if (iteration >= text.length) clearInterval(interval);
        iteration += 0.5; // Slightly faster reveal for better feel
      }, 40);
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, trigger, delay]);

  return <span className="font-mono will-change-contents">{display || ""}</span>;
});

const CardHeader = memo(({ icon: Icon, id, color = "electric-purple" }: { icon: any, id: string, color?: string }) => (
  <div className="flex items-start justify-between w-full mb-10 relative z-10">
    <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-xl group-hover:border-${color}/40 transition-colors`}>
      {Icon && <Icon className={`w-6 h-6 text-white/40 group-hover:text-${color} transition-colors`} />}
    </div>
    <div className="flex flex-col items-end gap-1">
      <div className="text-xs font-mono text-white/20 tracking-[0.2em] uppercase">
        SIG_{id}
      </div>
      <div className="flex gap-1">
        <div className="w-1 h-1 rounded-full bg-white/10" />
        <div className="w-1 h-1 rounded-full bg-white/10" />
        <div className={`w-1 h-1 rounded-full bg-${color}/60 animate-pulse`} />
      </div>
    </div>
  </div>
));

const TestimonialCard = memo(({ t, index }: { t: typeof TESTIMONIALS[0], index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const layer1X = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), { stiffness: 50, damping: 20 });
  const layer1Y = useSpring(useTransform(mouseY, [-0.5, 0.5], [-12, 12]), { stiffness: 50, damping: 20 });
  const layer2X = useSpring(useTransform(mouseX, [-0.5, 0.5], [-25, 25]), { stiffness: 40, damping: 15 });
  const layer2Y = useSpring(useTransform(mouseY, [-0.5, 0.5], [-25, 25]), { stiffness: 40, damping: 15 });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseX.set(0);
        mouseY.set(0);
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.2, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="h-full transform-gpu"
    >
      <SpotlightCard className="h-full min-h-[400px] sm:min-h-[440px] md:min-h-[460px] flex flex-col p-5 sm:p-8 md:p-10 lg:p-12 group relative overflow-hidden" glowColor="rgba(139, 92, 246, 0.2)">
        {/* 1. Parallax Header Layer */}
        <motion.div style={{ x: layer1X, y: layer1Y }} className="relative z-20 will-change-transform">
           <CardHeader icon={Quote} id={t.id} color="electric-purple" />
        </motion.div>

        {/* 2. Floating Content Layer */}
        <div className="flex-1 flex flex-col justify-center mb-6 sm:mb-8 md:mb-12 relative">
          <motion.div 
            style={{ x: layer2X, y: layer2Y }}
            className="relative z-30 will-change-transform"
          >
            <div className="relative">
              <p className="text-white text-[1rem] sm:text-body-lg md:text-description lg:text-[1.25rem] xl:text-[1.375rem] relative z-10 opacity-90 group-hover:opacity-100 transition-opacity leading-relaxed font-medium tracking-tight">
                "{t.text}"
              </p>
              
              {/* Liquid Data Ripple Effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-electric-purple/10 to-transparent skew-x-12 -z-10 pointer-events-none transform-gpu"
                animate={isHovered ? { x: ['-100%', '100%'] } : { x: '-100%' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>
        </div>

        {/* 3. Author Section */}
        <motion.div 
          style={{ x: layer1X, y: layer1Y }}
          className="mt-auto pt-6 sm:pt-8 md:pt-10 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6 relative z-20 will-change-transform"
        >
          <div className="flex items-center gap-3 sm:gap-4 md:gap-6 w-full sm:w-auto min-w-0">
             <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center relative group-hover:border-electric-purple/40 transition-all backdrop-blur-md shrink-0">
                <Fingerprint className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white/30 group-hover:text-white transition-colors shrink-0" />
             </div>
             <div className="flex flex-col min-w-0 flex-1">
                <div className="text-white font-black tracking-tight uppercase truncate block"
                     style={{ fontSize: 'clamp(0.8125rem, 1.8vw, 1.25rem)' }}>
                  <CharacterFlicker text={t.author} trigger={isInView} />
                </div>
                <div className="text-[10px] sm:text-xs md:text-label text-white/30 mt-0.5 sm:mt-1 truncate block uppercase tracking-wider">
                   {t.title}
                </div>
             </div>
          </div>
          
          <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto gap-4 sm:gap-2 pt-4 sm:pt-0 border-t sm:border-t-0 border-white/5">
             <div className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-white/5 border border-white/10 text-white/40 text-[9px] sm:text-[10px] md:text-xs font-black uppercase tracking-widest whitespace-nowrap shrink-0">
               {t.type}
             </div>
             <div className="text-[9px] sm:text-[10px] md:text-label text-white/20 uppercase tracking-wider truncate max-w-[100px] sm:max-w-none">
               {t.company}
             </div>
          </div>
        </motion.div>
      </SpotlightCard>
    </motion.div>
  );
});

const FooterSection = memo(() => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="mt-20 sm:mt-32 md:mt-48 border-t border-white/5 pt-12 sm:pt-24 flex flex-col lg:flex-row justify-between items-center lg:items-start gap-12 sm:gap-16 relative z-10">
       <div className="flex flex-wrap justify-center lg:justify-start gap-x-10 gap-y-10 sm:gap-16 lg:gap-24 w-full lg:w-auto">
          {[
            { label: "Validation Accuracy", val: "99.98%" },
            { label: "Consensus Rate", val: "100.0%" },
            { label: "Verified Partners", val: "4.2k+" }
          ].map((m, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-center sm:text-left group min-w-[140px] sm:min-w-0 transform-gpu"
            >
              <div className="text-[10px] sm:text-label text-white/20 mb-2 sm:mb-4 group-hover:text-electric-purple/40 transition-colors duration-500 uppercase font-black tracking-widest">{m.label}</div>
              <div className="font-display font-black text-white/80 tracking-tighter heading-premium relative inline-block sm:block pr-1" 
                   style={{ fontSize: 'clamp(1.25rem, 5vw, 2.5rem)' }}>
                <CharacterFlicker text={m.val} trigger={isInView} delay={i * 200} />
                <motion.div 
                   className="absolute -bottom-1 sm:-bottom-2 left-0 h-[1px] sm:h-[2px] bg-electric-purple/30 will-change-[width]"
                   initial={{ width: 0 }}
                   whileInView={{ width: '100%' }}
                   viewport={{ once: true }}
                   transition={{ duration: 1.5, delay: 0.5 + (i * 0.2), ease: "circOut" }}
                />
              </div>
            </motion.div>
          ))}
       </div>

       <motion.div 
         initial={{ opacity: 0, x: 20 }}
         animate={isInView ? { opacity: 1, x: 0 } : {}}
         transition={{ duration: 1, delay: 0.4 }}
         className="flex flex-col items-center lg:items-end gap-6 sm:gap-8 w-full lg:w-auto mt-4 lg:mt-0 transform-gpu"
       >
         <div className="flex items-center gap-4 sm:gap-6 text-[8px] sm:text-xs font-black uppercase tracking-[0.4em] sm:tracking-[1em] text-white/10 ml-[0.4em] sm:ml-[1em]">
            <CharacterFlicker text="NETWORK CONSENSUS FINALITY: REACHED" trigger={isInView} delay={600} />
            <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-electric-purple/40 animate-pulse shadow-[0_0_12px_rgba(139,92,246,0.5)]" />
         </div>
         <div className="flex gap-3 sm:gap-4">
            {[Globe, Building2, ShieldCheck, Lock].map((Icon, i) => (
              <motion.div 
                key={i}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.8 + (i * 0.1) }}
                whileHover={{ y: -8, borderColor: "rgba(139, 92, 246, 0.4)", backgroundColor: "rgba(139, 92, 246, 0.03)" }}
                className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl border border-white/10 flex items-center justify-center text-white/20 hover:text-electric-purple transition-all cursor-pointer backdrop-blur-xl shadow-2xl transform-gpu"
              >
                 <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.div>
            ))}
         </div>
       </motion.div>
    </div>
  );
});

export const Testimonials = memo(() => {
  const [activeTab, setActiveTab] = useState<'Protocols' | 'Operators'>('Protocols');

  return (
    <section className="pt-10 sm:pt-16 md:pt-24 lg:pt-32 pb-32 sm:pb-44 md:pb-56 container-max relative px-4">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-32 gap-16 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 sm:gap-4 px-3 py-1.5 sm:px-6 sm:py-2.5 rounded-lg border border-white/10 bg-white/[0.03] mb-6 sm:mb-12 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.2)] group cursor-pointer">
             <div className="relative flex items-center justify-center w-3 h-3 md:w-4 md:h-4">
                <div className="w-1 md:w-2 h-1 md:h-2 rounded-full bg-electric-purple shadow-[0_0_12px_#8B5CF6] animate-pulse" />
                <div className="absolute inset-0 w-full h-full rounded-full bg-electric-purple/20 animate-ping" />
             </div>
             <div className="flex flex-col leading-none text-left">
                <span className="text-[9px] md:text-label text-white/80 uppercase font-black">Audit Consensus Ledger</span>
                <span className="text-[7px] md:text-xs font-mono text-white/20 tracking-widest mt-0.5 md:mt-1">v2.4.0 // OPERATIONAL</span>
             </div>
          </div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} 
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-black leading-[0.9] md:leading-[0.85] heading-premium"
          >
            Network <br /> <span className="text-white/20">Validation</span>
          </motion.h2>
        </div>

        <div className="inline-flex items-center p-1 sm:p-1.5 rounded-[18px] bg-white/[0.03] border border-white/10 backdrop-blur-2xl w-full sm:w-auto">
          {(['Protocols', 'Operators'] as const).map((tab) => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)} 
              className={`relative flex-1 sm:flex-none px-4 sm:px-10 py-3 sm:py-4 rounded-2xl text-[10px] sm:text-[11px] font-black tracking-[0.2em] sm:tracking-[0.4em] uppercase transition-all duration-700 z-10 ${activeTab === tab ? 'text-black' : 'text-white/40 hover:text-white'}`}
            >
              {activeTab === tab && (
                <motion.div 
                  layoutId="activeTabValFinal_v7" 
                  className="absolute inset-0 bg-white rounded-2xl -z-10 shadow-2xl" 
                  transition={{ type: "spring", bounce: 0.1, duration: 0.8 }} 
                />
              )}
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 items-stretch">
        <AnimatePresence mode="popLayout">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={`${activeTab}-${t.id}`} t={t} index={i} />
          ))}
        </AnimatePresence>
      </div>

      <FooterSection />
    </section>
  );
});