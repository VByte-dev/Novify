import { useState, useEffect, memo, useCallback } from 'react';
import { motion, useScroll, useSpring, AnimatePresence, useMotionValueEvent } from 'framer-motion';
import { Button } from './Button';

const NAV_LINKS = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Hiring', href: '#start-hiring', id: 'start-hiring' },
  { name: 'Blog', href: '#blog', id: 'blog' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

const GLITCH_STYLES = `
  @keyframes glitch-anim-1 {
    0% { clip: rect(20px, 9999px, 15px, 0); transform: skew(0.5deg); }
    5% { clip: rect(80px, 9999px, 95px, 0); transform: skew(0.8deg); }
    10% { clip: rect(40px, 9999px, 30px, 0); transform: skew(-0.5deg); }
    15% { clip: rect(0, 9999px, 0, 0); }
    100% { clip: rect(0, 9999px, 0, 0); }
  }
  @keyframes glitch-anim-2 {
    0% { clip: rect(45px, 9999px, 40px, 0); transform: skew(-0.8deg); }
    5% { clip: rect(10px, 9999px, 20px, 0); transform: skew(0.3deg); }
    10% { clip: rect(70px, 9999px, 80px, 0); transform: skew(-0.2deg); }
    15% { clip: rect(0, 9999px, 0, 0); }
    100% { clip: rect(0, 9999px, 0, 0); }
  }
  .glitch-mobile:hover::before,
  .glitch-mobile:hover::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: black;
  }
  .glitch-mobile:hover::before {
    left: 2px;
    text-shadow: -2px 0 #ff00c1;
    animation: glitch-anim-1 2s infinite linear alternate-reverse;
  }
  .glitch-mobile:hover::after {
    left: -2px;
    text-shadow: -2px 0 #00fff9;
    animation: glitch-anim-2 3s infinite linear alternate-reverse;
  }
`;

export const Navbar = memo(() => {
  const [hoveredLinkId, setHoveredLinkId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldScroll = latest > 50;
    if (shouldScroll !== isScrolled) setIsScrolled(shouldScroll);
    if (latest < 100 && activeSection !== 'home') setActiveSection('home');
  });

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    NAV_LINKS.forEach((link) => {
      const element = document.getElementById(link.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = useCallback((val: boolean) => () => setIsMobileMenuOpen(val), []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: GLITCH_STYLES }} />
      <motion.header
        initial={{ y: -100, opacity: 0, x: "-50%" }}
        animate={{ y: 0, opacity: 1, x: "-50%" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 md:top-6 left-1/2 z-[100] w-full flex justify-center pointer-events-none px-4 transform-gpu will-change-transform"
      >
        <div 
          className={`pointer-events-auto glass rounded-full flex items-center justify-between relative overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] flex-nowrap transform-gpu ${
            isScrolled 
              ? 'px-3 py-1.5 md:px-4 md:py-2 w-full md:w-[90%] lg:w-[75%] max-w-5xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] border-white/10' 
              : 'px-4 py-3 md:px-8 md:py-5 w-full md:w-[95%] lg:w-[85%] max-w-7xl border-white/[0.05]'
          }`}
        >
          {/* Internal Shimmer Layer */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-full">
            <motion.div 
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent skew-x-12 transform-gpu will-change-transform"
            />
          </div>

          {/* Logo Anchor */}
          <div className="flex items-center gap-2 md:gap-3 cursor-pointer relative z-10 select-none group shrink-0" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <motion.div 
              whileHover={{ rotate: 180, scale: 1.1 }}
              className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-white flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-700"
            >
              <span className="text-black font-display font-black text-lg md:text-xl leading-none">N</span>
            </motion.div>
            <span className="font-display font-black tracking-tighter text-sm md:text-base uppercase text-white hidden sm:block">NOVIFY</span>
          </div>

          {/* Desktop Nav Island with Background Pill */}
          <nav className="hidden lg:flex items-center gap-1 relative z-10 bg-white/[0.02] p-1 rounded-full border border-white/5 mx-auto">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onMouseEnter={() => setHoveredLinkId(link.id)}
                onMouseLeave={() => setHoveredLinkId(null)}
                className={`relative px-4 xl:px-6 py-2 text-[10px] xl:text-xs transition-all duration-500 flex items-center justify-center min-w-[80px] xl:min-w-[100px] font-black uppercase tracking-widest ${
                  activeSection === link.id || hoveredLinkId === link.id ? 'text-white' : 'text-white/30'
                }`}
              >
                {(hoveredLinkId ? hoveredLinkId === link.id : activeSection === link.id) && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/[0.08] rounded-full -z-10 border border-white/5"
                    transition={{ type: "spring", bounce: 0, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
          </nav>

          {/* Action Anchors */}
          <div className="flex items-center gap-2 md:gap-3 relative z-10 shrink-0">
            <Button variant="ghost" size="sm" className="hidden md:flex uppercase font-black text-[10px] px-4">Portal</Button>
            <Button size="sm" className="uppercase font-black text-[10px] px-4 md:px-6">Connect</Button>
            
            {/* Mobile Toggle */}
            <div 
              className="lg:hidden flex flex-col items-end gap-1.5 cursor-pointer p-2 active:scale-90 transition-transform group"
              onClick={toggleMobileMenu(true)}
            >
              <div className="w-5 h-[1.5px] bg-white group-hover:w-6 transition-all duration-300"></div>
              <div className="w-3 h-[1.5px] bg-white opacity-60 group-hover:w-5 transition-all duration-300"></div>
            </div>
          </div>

          {/* Glowing Scroll Progress Axis - Strictly Clipped */}
          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] pointer-events-none overflow-hidden rounded-full px-2">
            <div className="relative w-full h-full">
              <motion.div 
                style={{ scaleX }} 
                className="absolute inset-0 bg-accent-blue origin-left shadow-[0_0_15px_rgba(61,123,255,0.8)] transform-gpu will-change-transform" 
              />
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Interface */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 1.05 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: -20, scale: 1.05 }} 
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden transform-gpu will-change-[opacity,transform]"
          >
            {/* Background Layers */}
            <motion.div 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              className="absolute inset-0 bg-black/95 backdrop-blur-[40px] transform-gpu"
            />
            
            {/* Decorative Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-blue/10 rounded-full blur-[120px] transform-gpu" />
              <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/5 rounded-full blur-[120px] transform-gpu" />
            </div>

            <button 
              className="absolute top-8 right-8 text-white p-4 z-50 hover:scale-110 transition-transform flex flex-col items-center justify-center gap-0" 
              onClick={toggleMobileMenu(false)}
            >
               <motion.div 
                animate={{ rotate: 45, y: 0.5 }}
                className="w-8 h-[1.5px] bg-white transform-gpu" 
               />
               <motion.div 
                animate={{ rotate: -45, y: -0.5 }}
                className="w-8 h-[1.5px] bg-white transform-gpu" 
               />
            </button>

            <nav className="relative z-10 flex flex-col items-center gap-6 w-full px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.id}
                  initial={{ y: 50, opacity: 0, rotateX: 45, scale: 0.9 }} 
                  animate={{ y: 0, opacity: 1, rotateX: 0, scale: 1 }} 
                  exit={{ y: -20, opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ 
                    delay: i * 0.08, 
                    duration: 0.8, 
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  className="transform-gpu"
                >
                  <a 
                    href={link.href} 
                    onClick={toggleMobileMenu(false)} 
                    className="group relative block perspective-1000"
                  >
                    <span 
                      data-text={link.name}
                      className="font-black font-display uppercase tracking-tighter text-white/40 group-hover:text-white transition-colors duration-500 text-2xl md:text-4xl text-center block glitch-mobile relative"
                    >
                      {link.name}
                    </span>
                    <motion.div 
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-accent-blue scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center transform-gpu"
                    />
                  </a>
                </motion.div>
              ))}
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.08 + 0.2 }}
                className="mt-6 flex flex-col gap-3 w-full max-w-xs transform-gpu"
              >
                <Button size="lg" className="w-full uppercase font-black tracking-widest text-white text-xs py-3">Connect Wallet</Button>
                <Button variant="ghost" size="lg" className="w-full uppercase font-black tracking-widest text-white hover:text-white text-xs py-3">Member Portal</Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

Navbar.displayName = 'Navbar';