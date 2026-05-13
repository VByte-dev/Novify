import { useEffect, useRef, memo, useMemo } from 'react';
import { motion, animate, useMotionValue, useTransform, useInView } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';
import { Button } from './Button';
import { ShieldCheck, Activity, Timer, Zap, BarChart3, Database } from 'lucide-react';

const CardHeader = memo(({ icon: Icon, nodeId, color = "accent-blue" }: { icon: any, nodeId: string, color?: string }) => (
  <div className="flex items-start justify-between w-full mb-10 relative z-10">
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

const MetricValue = ({ value, label, size = "sm" }: { value: string, label: string, size?: "sm" | "lg" }) => {
  const count = useMotionValue(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // Pre-calculate format to avoid string operations in the render loop
  const formatter = useMemo(() => {
    if (value.includes('%')) return (v: number) => Math.round(v) + '%';
    if (value.includes(':')) return (v: number) => Math.round(v) + ':1';
    if (value.includes('hours')) return (v: number) => Math.round(v) + 'H';
    if (value.includes('days')) return (v: number) => Math.round(v) + 'D';
    if (value.includes('k+')) return (v: number) => Math.round(v) + 'K+';
    return (v: number) => Math.round(v).toString();
  }, [value]);

  const rounded = useTransform(count, formatter);

  useEffect(() => {
    if (isInView) {
      const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
      const controls = animate(count, numericValue, { duration: 2.5, ease: [0.16, 1, 0.3, 1] });
      return controls.stop;
    }
  }, [value, count, isInView]);

  return (
    <div ref={ref} className="mt-auto will-change-transform">
      <motion.div className={`${size === 'lg' ? 'text-metric-lg' : 'text-metric-sm'} text-white mb-2 font-display uppercase heading-premium transform-gpu`}>
        {rounded}
      </motion.div>
      <div className="flex items-center gap-3">
        <div className="w-2 h-[1.5px] bg-accent-blue" />
        <div className="text-label text-white/40 font-display">{label}</div>
      </div>
    </div>
  );
};

export const MetricsGrid = () => {
  return (
    <section className="pt-10 sm:pt-16 md:pt-24 lg:pt-32 pb-32 sm:pb-44 md:pb-56 container-max relative px-4">
      <div className="text-center mb-16 md:mb-32 relative">
        <div className="inline-flex items-center gap-2 sm:gap-4 px-3 py-1.5 sm:px-6 sm:py-2.5 rounded-lg border border-white/10 bg-white/[0.03] mb-6 sm:mb-12 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.2)] group cursor-pointer">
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
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-black leading-[0.9] md:leading-[0.85] heading-premium mb-6 md:mb-10 transform-gpu"
        >
          Performance <br /> Benchmarks
        </motion.h2>
        <p className="text-[10px] sm:text-sm md:text-description text-white/40 max-w-2xl mx-auto font-sans mt-6 md:mt-10 uppercase">
          Real-time auditing of operational latency and yield metrics verified by decentralized autonomous protocols.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-stretch">
        <div className="sm:col-span-1 lg:col-span-4 flex flex-col gap-4 sm:gap-6 lg:gap-8">
          <SpotlightCard className="flex-1 min-h-[clamp(260px,35vh,320px)] group transform-gpu" glowColor="rgba(61, 123, 255, 0.15)">
             <CardHeader icon={Zap} nodeId="NODE_V_019" />
             <MetricValue value="19 days" label="Deployment Velocity" />
          </SpotlightCard>
          
          <SpotlightCard className="flex-1 min-h-[clamp(260px,35vh,320px)] group transform-gpu" glowColor="rgba(255, 255, 255, 0.08)">
             <CardHeader icon={BarChart3} nodeId="NODE_Y_501" color="white" />
             <MetricValue value="5:1" label="Pipeline Yield" />
          </SpotlightCard>
        </div>

        <div className="sm:col-span-2 lg:col-span-4 order-first lg:order-none">
          <SpotlightCard className="h-full min-h-[clamp(450px,60vh,672px)] mesh-gradient border-white/10 group shadow-2xl flex flex-col relative overflow-hidden transform-gpu" glowColor="rgba(6, 182, 212, 0.2)">
            <div className="absolute inset-0 scanline animate-scan opacity-20 pointer-events-none transform-gpu will-change-transform" />
            
            <CardHeader icon={ShieldCheck} nodeId="GLOBAL_NET_00" color="cyan-blue" />

            <div className="relative flex-1 flex flex-col items-center justify-center py-8 lg:py-12">
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-[clamp(240px,40vw,320px)] h-[clamp(240px,40vw,320px)] rounded-full border border-white/5 animate-[spin_40s_linear_infinite] transform-gpu will-change-transform" />
                  <div className="absolute w-[clamp(180px,30vw,256px)] h-[clamp(180px,30vw,256px)] rounded-full border border-white/10 animate-[spin_25s_linear_infinite_reverse] transform-gpu will-change-transform" />
               </div>
               
               <div className="relative z-10 flex flex-col items-center text-center px-4">
                  <div className="text-label text-white/20">Aggregate Scale</div>
                  <MetricValue value="10k+" label="Verified Operators" size="lg" />
               </div>

               <div className="mt-10 lg:mt-16 w-full max-w-[200px] space-y-4 relative z-10">
                  <div className="flex justify-between text-label text-white/40">
                     <span>Integrity</span>
                     <span className="text-cyan-blue">99.9%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10 p-[1px]">
                     <motion.div 
                        initial={{ width: 0 }} 
                        whileInView={{ width: "99.9%" }} 
                        viewport={{ once: true }}
                        transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }} 
                        className="h-full bg-gradient-to-r from-cyan-blue to-accent-blue rounded-full transform-gpu will-change-[width]"
                     />
                  </div>
               </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-blue/20 to-transparent" />
          </SpotlightCard>
        </div>

        <div className="sm:col-span-1 lg:col-span-4 flex flex-col gap-4 sm:gap-6 lg:gap-8">
          <SpotlightCard className="flex-1 min-h-[clamp(260px,35vh,320px)] group transform-gpu" glowColor="rgba(6, 182, 212, 0.15)">
             <CardHeader icon={Timer} nodeId="NODE_L_480" color="cyan-blue" />
             <MetricValue value="48 hours" label="Shortlist Latency" />
          </SpotlightCard>
          
          <SpotlightCard className="flex-1 min-h-[clamp(260px,35vh,320px)] group transform-gpu" glowColor="rgba(139, 92, 246, 0.15)">
             <CardHeader icon={Database} nodeId="NODE_R_980" color="electric-purple" />
             <MetricValue value="98%" label="Node Retention" />
          </SpotlightCard>
        </div>
      </div>

      <div className="mt-20 md:mt-32 flex flex-col items-center gap-10">
        <Button className="w-full md:w-auto px-6 py-3 md:px-12 md:py-4 text-[11px] md:text-label border-white/10 hover:border-accent-blue/50 transition-all shadow-2xl text-white">
          Access Performance API
        </Button>
        <div className="flex flex-col items-center gap-4">
           <div className="flex items-center gap-4 text-label text-white/20">
              <span className="w-8 h-[1px] bg-white/10" />
              Verified Audit Snapshot
              <span className="w-8 h-[1px] bg-white/10" />
           </div>
           <p className="text-xs font-mono text-white/30">
              TIMESTAMP_{new Date().toISOString().replace(/[:.-]/g, '_').toUpperCase()}
           </p>
        </div>
      </div>
    </section>
  );
};