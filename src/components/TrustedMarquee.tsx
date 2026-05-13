const LOGOS = [
  'CIRCUIT', 'Allora', 'W', 'CIRCUIT', 'moonsong labs', 'H', 'Allora',
  'CIRCUIT', 'Allora', 'W', 'CIRCUIT', 'moonsong labs', 'H', 'Allora'
];

export const TrustedMarquee = () => {
  return (
    <div className="py-12 md:py-16 lg:py-20 border-y border-white/[0.03] overflow-hidden bg-white/[0.01] relative">
      {/* Subtle Depth Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(61,123,255,0.05)_0%,transparent_70%)] pointer-events-none" />
      
      <p className="text-center text-[9px] md:text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-8 md:mb-12 heading-premium opacity-50 px-6 relative z-10">
        Trusted by Global Innovators
      </p>
      <div className="relative flex overflow-hidden mask-marquee z-10">
        <div className="flex animate-marquee whitespace-nowrap gap-12 md:gap-24 lg:gap-40 items-center py-4">
          {LOGOS.map((logo, i) => (
            <span 
              key={i} 
              className="text-base sm:text-lg md:text-xl lg:text-2xl font-black text-white/10 hover:text-white/40 transition-all duration-700 cursor-default tracking-tighter hover:scale-110 uppercase font-display select-none px-2"
            >
              {logo}
            </span>
          ))}
          {/* Duplicate for seamless loop */}
          {LOGOS.map((logo, i) => (
            <span 
              key={`dup-${i}`} 
              className="text-base sm:text-lg md:text-xl lg:text-2xl font-black text-white/10 hover:text-white/40 transition-all duration-700 cursor-default tracking-tighter hover:scale-110 uppercase font-display select-none px-2"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
