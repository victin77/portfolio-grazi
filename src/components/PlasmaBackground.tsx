import { useEffect, useState } from "react";

const PlasmaBackground = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <div 
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary-darker to-background" />
      
      {/* Plasma glow layers */}
      <div 
        className={`absolute inset-0 ${!prefersReducedMotion ? 'animate-plasma-drift' : ''}`}
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 20%, hsla(263, 70%, 35%, 0.4) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 80% 30%, hsla(268, 60%, 25%, 0.35) 0%, transparent 45%),
            radial-gradient(ellipse 70% 60% at 50% 80%, hsla(263, 70%, 30%, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse 50% 30% at 70% 60%, hsla(292, 60%, 30%, 0.2) 0%, transparent 40%)
          `,
          filter: 'blur(60px)',
        }}
      />
      
      {/* Secondary plasma layer */}
      <div 
        className={`absolute inset-0 ${!prefersReducedMotion ? 'animate-plasma-drift-slow' : ''}`}
        style={{
          background: `
            radial-gradient(ellipse 90% 70% at 10% 90%, hsla(263, 70%, 40%, 0.25) 0%, transparent 50%),
            radial-gradient(ellipse 80% 60% at 90% 10%, hsla(270, 65%, 30%, 0.2) 0%, transparent 45%)
          `,
          filter: 'blur(80px)',
        }}
      />
      
      {/* Aurora layer */}
      <div 
        className={`absolute inset-0 opacity-20 ${!prefersReducedMotion ? 'animate-aurora-shift' : ''}`}
        style={{
          background: `
            conic-gradient(from 180deg at 50% 50%, 
              hsla(263, 70%, 20%, 0) 0deg,
              hsla(263, 70%, 35%, 0.3) 60deg,
              hsla(292, 60%, 30%, 0.2) 120deg,
              hsla(263, 70%, 25%, 0) 180deg,
              hsla(268, 60%, 30%, 0.25) 240deg,
              hsla(263, 70%, 20%, 0) 360deg
            )
          `,
          filter: 'blur(100px)',
        }}
      />
      
      {/* Wave mesh SVG */}
      <svg 
        className={`absolute inset-0 w-full h-full ${!prefersReducedMotion ? 'animate-wave-flow' : ''}`}
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsla(263, 70%, 50%, 0)" />
            <stop offset="30%" stopColor="hsla(263, 70%, 58%, 0.6)" />
            <stop offset="50%" stopColor="hsla(292, 84%, 60%, 0.4)" />
            <stop offset="70%" stopColor="hsla(263, 70%, 58%, 0.6)" />
            <stop offset="100%" stopColor="hsla(263, 70%, 50%, 0)" />
          </linearGradient>
          <filter id="waveBlur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
          </filter>
          <filter id="displacement">
            <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="15" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        
        {/* Main wave lines */}
        <g filter="url(#waveBlur)" opacity="0.5">
          <path 
            d="M-100,300 Q200,250 400,300 T800,280 T1200,320 T1600,290" 
            stroke="url(#waveGradient)" 
            strokeWidth="2" 
            fill="none"
          />
          <path 
            d="M-100,350 Q250,300 450,350 T850,330 T1250,370 T1600,340" 
            stroke="url(#waveGradient)" 
            strokeWidth="1.5" 
            fill="none"
            opacity="0.7"
          />
          <path 
            d="M-100,400 Q300,350 500,400 T900,380 T1300,420 T1600,390" 
            stroke="url(#waveGradient)" 
            strokeWidth="1" 
            fill="none"
            opacity="0.5"
          />
        </g>
        
        {/* Secondary wave set - offset */}
        <g filter="url(#waveBlur)" opacity="0.3" transform="translate(0, 200)">
          <path 
            d="M-100,300 Q200,350 400,300 T800,320 T1200,280 T1600,310" 
            stroke="url(#waveGradient)" 
            strokeWidth="1.5" 
            fill="none"
          />
          <path 
            d="M-100,350 Q250,400 450,350 T850,370 T1250,330 T1600,360" 
            stroke="url(#waveGradient)" 
            strokeWidth="1" 
            fill="none"
            opacity="0.6"
          />
        </g>
      </svg>
      
      {/* Vignette overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 100% 100% at 50% 50%, transparent 30%, hsla(240, 20%, 3.5%, 0.7) 100%),
            linear-gradient(to bottom, hsla(240, 20%, 3.5%, 0.3) 0%, transparent 20%, transparent 80%, hsla(240, 20%, 3.5%, 0.5) 100%)
          `,
        }}
      />
      
      {/* Noise texture overlay */}
      <div className="noise-overlay" />
    </div>
  );
};

export default PlasmaBackground;
