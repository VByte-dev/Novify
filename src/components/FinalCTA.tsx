import { motion } from 'framer-motion';
import { memo } from 'react';
import { Button } from './Button';
import { SpotlightCard } from './SpotlightCard';
import { Network, Activity } from 'lucide-react';

const CardHeader = memo(({ icon: Icon, nodeId, color = "accent-blue" }: { icon: any, nodeId: string, color?: string }) => (
  <div className="flex items-start justify-between w-full mb-8 relative z-10 px-8 pt-8 sm:px-10 sm:pt-10">
    <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-xl group-hover:border-accent-blue/40 transition-colors`}>
      {Icon && <Icon className={`w-6 h-6 text-white/40 group-hover:text-accent-blue transition-colors`} />}
    </div>
    <div className="flex flex-col items-end gap-1">
      <div className="text-xs font-mono text-white/20 tracking-[0.2em] uppercase">
        {nodeId}
      </div>
      <div className="flex gap-1">
        <div className="w-1 h-1 rounded-full bg-white/10" />
        <div className="w-1 h-1 rounded-full bg-white/10" />
        <div className={`w-1 h-1 rounded-full bg-accent-blue/60 animate-pulse`} />
      </div>
    </div>
  </div>
));

CardHeader.displayName = 'CardHeader';

export const FinalCTA = () => {
  return (
    <section className="pt-6 sm:pt-10 md:pt-14 pb-32 sm:pb-44 md:pb-56 container-max relative overflow-hidden px-4 md:px-6">
      <div className="text-center mb-16 md:mb-32 relative flex flex-col items-center">
        <div className="inline-flex items-center gap-2 sm:gap-4 px-3 py-1.5 sm:px-6 sm:py-2.5 rounded-lg border border-white/10 bg-white/[0.03] mb-6 sm:mb-12 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.2)] group cursor-pointer transform-gpu">
           <div className="relative flex items-center justify-center w-3 h-3 md:w-4 md:h-4">
              <div className="w-1 md:w-2 h-1 md:h-2 rounded-full bg-cyan-blue shadow-[0_0_12px_#06B6D4] animate-pulse" />
              <div className="absolute inset-0 w-full h-full rounded-full bg-cyan-blue/20 animate-ping" />
           </div>
           <div className="flex flex-col leading-none text-left">
              <span className="text-[9px] md:text-label text-white/80 uppercase font-black">Global Network Substrate</span>
              <span className="text-[7px] md:text-xs font-mono text-white/20 tracking-widest mt-0.5 md:mt-1">v2.4.1 // OPERATIONAL</span>
           </div>
        </div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} 
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-black leading-[0.9] md:leading-[0.85] heading-premium mb-6 md:mb-10 transform-gpu px-4 will-change-transform"
        >
          Founders <br /> & Talent
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[10px] sm:text-sm md:text-description text-white/40 max-w-3xl mx-auto font-sans mt-6 md:mt-10 uppercase tracking-wider transform-gpu will-change-[opacity,transform]"
        >
          The gravitational epicenter of Web3. Accelerating the high-signal connections that scale the decentralized future.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
        <SpotlightCard className="min-h-[500px] sm:min-h-[580px] lg:h-[650px] flex flex-col p-0 group overflow-hidden border-white/[0.05] shadow-2xl transform-gpu" glowColor="rgba(61, 123, 255, 0.2)">
          <CardHeader icon={Activity} nodeId="NODE_F_001" color="accent-blue" />
          <div className="flex-1 flex flex-col items-center justify-center p-8 sm:p-12 lg:p-14 relative z-10 text-center -mt-8 sm:-mt-10">
            <h3 className="font-black mb-4 sm:mb-6 tracking-tighter uppercase heading-accent px-4 transform-gpu"
                style={{ fontSize: 'clamp(1.5rem, 5vw, 3rem)' }}>Founders</h3>
            <p className="text-white/40 text-[10px] sm:text-label mb-8 sm:mb-10 uppercase tracking-widest">Autonomous Search Protocol</p>
            <Button size="md" className="px-6 py-2.5 sm:px-10 sm:py-4 text-[10px] sm:text-label">Initiate Search</Button>
          </div>
          <div className="h-48 sm:h-56 lg:h-64 bg-white/[0.01] border-t border-white/[0.03] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 scanline animate-scan opacity-10 pointer-events-none transform-gpu will-change-transform" />
            <motion.div 
              animate={{ y: [0, -20, 0] }} 
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} 
              className="w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 bg-white/[0.02] border border-white/20 rounded-[40px] sm:rounded-[48px] lg:rounded-[56px] flex items-center justify-center relative shadow-[0_0_80px_rgba(61,123,255,0.1)] backdrop-blur-3xl transform-gpu will-change-transform"
            >
              <span className="text-[80px] sm:text-[100px] lg:text-[110px] font-black text-white/5 select-none tracking-tighter uppercase">N</span>
              <div className="absolute inset-0 border border-accent-blue/10 rounded-[40px] sm:rounded-[48px] lg:rounded-[56px] group-hover:border-accent-blue/30 transition-all duration-1000" />
            </motion.div>
          </div>
        </SpotlightCard>

        <SpotlightCard className="min-h-[500px] sm:min-h-[580px] lg:h-[650px] flex flex-col p-0 group overflow-hidden border-white/[0.05] shadow-2xl transform-gpu" glowColor="rgba(6, 182, 212, 0.2)">
          <CardHeader icon={Network} nodeId="NODE_T_999" color="cyan-blue" />
          <div className="flex-1 flex flex-col items-center justify-center p-8 sm:p-12 lg:p-14 relative z-10 text-center -mt-8 sm:-mt-10">
            <h3 className="font-black mb-4 sm:mb-6 tracking-tighter uppercase heading-premium px-4 transform-gpu"
                style={{ fontSize: 'clamp(1.5rem, 5vw, 3rem)' }}>Talent</h3>
            <p className="text-white/40 text-[10px] sm:text-label mb-8 sm:mb-10 uppercase tracking-widest">Network Flow Integration</p>
            <Button variant="ghost" size="md" className="px-6 py-2.5 sm:px-10 sm:py-4 text-[10px] sm:text-label border-white/10 hover:border-cyan-blue/30">Join Network</Button>
          </div>
          <div className="h-48 sm:h-56 lg:h-64 bg-white/[0.01] border-t border-white/[0.03] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 scanline animate-scan opacity-10 pointer-events-none transform-gpu will-change-transform" />
            <motion.div 
              animate={{ y: [0, -20, 0] }} 
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} 
              className="w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 bg-white/[0.02] border border-white/20 rounded-full flex items-center justify-center relative shadow-[0_0_80px_rgba(255,255,255,0.05)] backdrop-blur-3xl transform-gpu will-change-transform"
            >
              <div className="w-14 h-14 sm:w-18 sm:h-18 lg:w-20 lg:h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                 <div className="w-6 h-6 sm:w-8 sm:h-8 lg:w-9 lg:h-9 rounded-full bg-white/10" />
              </div>
              <motion.div 
                animate={{ rotate: -360 }} 
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }} 
                className="absolute -inset-4 sm:-inset-5 lg:-inset-6 border-b border-white/10 rounded-full opacity-50 transform-gpu will-change-transform" 
              />
            </motion.div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};
