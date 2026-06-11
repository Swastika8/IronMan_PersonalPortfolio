import React from 'react';
import { motion } from 'framer-motion';
import { playHover, playClick } from '../utils/audio';

interface ArcReactorProps {
  onClick: () => void;
  isActivating: boolean;
}

export const ArcReactor: React.FC<ArcReactorProps> = ({ onClick, isActivating }) => {
  const handleHover = () => {
    if (!isActivating) {
      playHover();
    }
  };

  const handleClick = () => {
    if (!isActivating) {
      playClick();
      onClick();
    }
  };

  return (
    <div 
      className="relative flex items-center justify-center cursor-pointer group select-none"
      onClick={handleClick}
      onMouseEnter={handleHover}
    >
      {/* Outer ambient glow */}
      <motion.div
        className="absolute rounded-full w-60 h-60 bg-tech-cyan/5 blur-xl group-hover:bg-tech-cyan/15 transition-all duration-500"
        animate={isActivating ? {
          scale: [1, 2.5, 6],
          opacity: [0.3, 0.8, 1],
          backgroundColor: ["rgba(0, 240, 255, 0.05)", "rgba(56, 189, 248, 0.4)", "rgba(255, 255, 255, 1)"],
        } : {
          scale: [1, 1.08, 1],
        }}
        transition={isActivating ? {
          duration: 1.8,
          times: [0, 0.6, 1],
          ease: "easeInOut"
        } : {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Main SVG Reactor Structure */}
      <motion.svg
        width="260"
        height="260"
        viewBox="0 0 200 200"
        className="z-10"
        animate={isActivating ? {
          rotate: 720,
          scale: [1, 1.1, 0.1],
          opacity: [1, 1, 0],
        } : {}}
        transition={{ duration: 1.8, ease: "easeInOut" }}
      >
        <defs>
          <radialGradient id="reactorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="35%" stopColor="#00f0ff" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="heavyGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Circular Reference Lines */}
        <circle cx="100" cy="100" r="95" fill="none" stroke="rgba(0, 240, 255, 0.15)" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="91" fill="none" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="1" strokeDasharray="3, 6" />

        {/* Segmented Rotating Outer Rings (Clockwise) */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: '100px 100px' }}
        >
          {/* Main heavy framework rings */}
          <circle cx="100" cy="100" r="82" fill="none" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="1.5" strokeDasharray="40, 10, 5, 10" />
          <circle cx="100" cy="100" r="76" fill="none" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="2.5" strokeDasharray="15, 8" />
          
          {/* Tick Marks around the outer rim */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 100 + 82 * Math.cos(angle);
            const y1 = 100 + 82 * Math.sin(angle);
            const x2 = 100 + 88 * Math.cos(angle);
            const y2 = 100 + 88 * Math.sin(angle);
            return (
              <line 
                key={`outer-tick-${i}`} 
                x1={x1} y1={y1} x2={x2} y2={y2} 
                stroke="rgba(0, 240, 255, 0.5)" 
                strokeWidth="1.5" 
              />
            );
          })}
        </motion.g>

        {/* Counter-Rotating Inner Rings (Counter-Clockwise) */}
        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: '100px 100px' }}
        >
          <circle cx="100" cy="100" r="66" fill="none" stroke="rgba(0, 240, 255, 0.45)" strokeWidth="1.2" strokeDasharray="80, 20" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="3" strokeDasharray="6, 12, 18, 12" />

          {/* Copper coil indicator pads */}
          {Array.from({ length: 10 }).map((_, i) => {
            const angle = (i * 36 * Math.PI) / 180;
            const x = 100 + 60 * Math.cos(angle);
            const y = 100 + 60 * Math.sin(angle);
            return (
              <circle 
                key={`coil-${i}`} 
                cx={x} cy={y} r="2.5" 
                fill="#fbbf24" 
                stroke="rgba(251, 191, 36, 0.6)" 
                strokeWidth="1" 
                filter="url(#glow)"
              />
            );
          })}
        </motion.g>

        {/* Inner Chamber & Central Core Grid */}
        <circle cx="100" cy="100" r="48" fill="none" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="1" />
        <circle cx="100" cy="100" r="44" fill="rgba(5, 6, 8, 0.85)" stroke="rgba(0, 240, 255, 0.5)" strokeWidth="1.5" />

        {/* Triangles/Core Node Pattern (Mark VI Style) */}
        <g filter="url(#glow)">
          {/* Concentric glowing inner shapes */}
          <polygon points="100,68 127,116 73,116" fill="none" stroke="rgba(0, 240, 255, 0.6)" strokeWidth="2.5" />
          <polygon points="100,74 122,112 78,112" fill="none" stroke="rgba(56, 189, 248, 0.8)" strokeWidth="1.5" />
          
          {/* Core nodes */}
          <circle cx="100" cy="68" r="4" fill="#ffffff" />
          <circle cx="127" cy="116" r="4" fill="#ffffff" />
          <circle cx="73" cy="116" r="4" fill="#ffffff" />

          <line x1="100" y1="100" x2="100" y2="68" stroke="rgba(0, 240, 255, 0.5)" strokeWidth="1.5" />
          <line x1="100" y1="100" x2="127" y2="116" stroke="rgba(0, 240, 255, 0.5)" strokeWidth="1.5" />
          <line x1="100" y1="100" x2="73" y2="116" stroke="rgba(0, 240, 255, 0.5)" strokeWidth="1.5" />
        </g>

        {/* Central Core Pulse */}
        <motion.circle
          cx="100"
          cy="100"
          r="18"
          fill="url(#reactorGlow)"
          filter="url(#heavyGlow)"
          animate={isActivating ? {
            r: [18, 35, 48],
            opacity: [0.9, 1, 1],
          } : {
            r: [16, 20, 16],
            opacity: [0.8, 1, 0.8],
          }}
          transition={isActivating ? {
            duration: 1.8,
            ease: "easeInOut"
          } : {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* White Hot Center */}
        <circle cx="100" cy="100" r="10" fill="#ffffff" filter="url(#glow)" />
      </motion.svg>

      {/* Futuristic scanner crosshairs overlays */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center scale-95 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute w-[280px] h-[280px] border border-tech-cyan/20 rounded-full border-dashed animate-spin-slow" />
        <div className="absolute w-[300px] h-[300px] border border-stark-blue/10 rounded-full border-double animate-spin-reverse" />
        
        {/* Corner alignment brackets */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-tech-cyan/60" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-tech-cyan/60" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-tech-cyan/60" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-tech-cyan/60" />
      </div>

      {/* Reactor readouts/captions */}
      <div className="absolute bottom-[-32px] text-center font-mono text-[10px] text-tech-cyan/50 tracking-[0.25em] opacity-40 group-hover:opacity-100 transition-opacity duration-300">
        {isActivating ? "ENGAGING_DRIVE" : "CORE_STATUS: READY // CLICK_TO_ENGAGE"}
      </div>
    </div>
  );
};
