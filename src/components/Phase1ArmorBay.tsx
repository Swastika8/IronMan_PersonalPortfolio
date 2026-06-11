import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArcReactor } from './ArcReactor';
import { playHover, playBeep } from '../utils/audio';
import { Shield, Cpu, Target, Wifi } from 'lucide-react';

interface Phase1ArmorBayProps {
  onActivate: (initialSection?: string) => void;
}

export const Phase1ArmorBay: React.FC<Phase1ArmorBayProps> = ({ onActivate }) => {
  const [isActivating, setIsActivating] = useState(false);
  const [hoveredButton, setHoveredButton] = useState<number | null>(null);

  const navButtons = [
    { id: 'ACCESS_ABOUT', label: '01 // ACCESS_ABOUT', target: 'about' },
    { id: 'WEAPONS_ARRAY', label: '02 // WEAPONS_ARRAY', target: 'weapons' },
    { id: 'MISSION_LOGS', label: '03 // MISSION_LOGS', target: 'mission' },
    { id: 'COMMS_LINK', label: '04 // COMMS_LINK', target: 'comms' },
  ];

  const handleActivation = (targetSection?: string) => {
    setIsActivating(true);
    onActivate(targetSection);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-hud-dark blueprint-grid flex items-center justify-center select-none font-rajdhani">
      
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />

      {/* Grid Scanline overlay */}
      <div className="crt-scanner" />

      {/* Floating Tactical Overlay HUD Frame */}
      <div className="absolute inset-6 border border-tech-cyan/10 pointer-events-none flex flex-col justify-between p-4 z-20">
        {/* Top bar indicators */}
        <div className="flex justify-between items-center text-[10px] tracking-[0.2em] text-tech-cyan/40">
          <div className="flex items-center gap-2">
            <motion.div 
              animate={{ opacity: [0.3, 1, 0.3] }} 
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-2 h-2 rounded-full bg-tech-cyan" 
            />
            <span>SYSTEM: ONLINE // APERTURE_SYS_ACTIVE</span>
          </div>
          <div>ARMOR BAY [MARK_LXXXV]</div>
          <div className="flex items-center gap-4">
            <span>SECURE_LINK // PROT_V2</span>
            <Wifi size={10} className="text-tech-cyan/50" />
          </div>
        </div>

        {/* Bottom bar indicators */}
        <div className="flex justify-between items-center text-[10px] tracking-[0.2em] text-tech-cyan/40">
          <div>LOC_LAT: 40.7484° N // LON: 73.9857° W</div>
          <div>POWER LEVEL: 100% (STABLE)</div>
          <div>J.A.R.V.I.S. v4.02</div>
        </div>
      </div>

      {/* SVG CONNECTING LINES (BACKGROUND LAYER) */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden lg:block">
        <svg className="w-full h-full text-tech-cyan/25" xmlns="http://www.w3.org/2000/svg">
          {/* Top-Right line to reactor */}
          <motion.path
            d="M 80% 28% L 62% 28% L 50% 50%"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="5, 5"
            animate={hoveredButton === 0 ? { stroke: "#00f0ff", strokeWidth: 2 } : {}}
          />
          {/* Second-Right line to reactor */}
          <motion.path
            d="M 80% 42% L 65% 42% L 50% 50%"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="5, 5"
            animate={hoveredButton === 1 ? { stroke: "#00f0ff", strokeWidth: 2 } : {}}
          />
          {/* Third-Right line to reactor */}
          <motion.path
            d="M 80% 58% L 65% 58% L 50% 50%"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="5, 5"
            animate={hoveredButton === 2 ? { stroke: "#00f0ff", strokeWidth: 2 } : {}}
          />
          {/* Bottom-Right line to reactor */}
          <motion.path
            d="M 80% 72% L 62% 72% L 50% 50%"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="5, 5"
            animate={hoveredButton === 3 ? { stroke: "#00f0ff", strokeWidth: 2 } : {}}
          />

          {/* Symmetrical left-side balancing indicator lines */}
          <path d="M 20% 28% L 38% 28% L 50% 50%" fill="none" stroke="rgba(0, 240, 255, 0.05)" strokeWidth="1" />
          <path d="M 20% 50% L 35% 50% L 50% 50%" fill="none" stroke="rgba(0, 240, 255, 0.05)" strokeWidth="1" />
          <path d="M 20% 72% L 38% 72% L 50% 50%" fill="none" stroke="rgba(0, 240, 255, 0.05)" strokeWidth="1" />

          {/* Central radar helper circles */}
          <circle cx="50%" cy="50%" r="180" fill="none" stroke="rgba(0, 240, 255, 0.03)" strokeWidth="1" />
          <circle cx="50%" cy="50%" r="240" fill="none" stroke="rgba(0, 240, 255, 0.02)" strokeWidth="1" strokeDasharray="10, 20" />
        </svg>
      </div>

      {/* LEFT SIDEBAR: SUBJECT IDENTIFICATION */}
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute left-10 top-[12%] bottom-[12%] w-[330px] z-10 flex flex-col justify-between hidden md:flex"
      >
        {/* Panel Container */}
        <div className="flex-1 flex flex-col border-hud bg-hud-darker/60 backdrop-blur-md p-6 relative overflow-hidden">
          {/* Scanner horizontal line */}
          <motion.div 
            animate={{ y: [0, 360, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            className="absolute left-0 right-0 h-[1px] bg-tech-cyan/20 pointer-events-none"
          />

          {/* Panel Accent corner shapes */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-tech-cyan" />
          <div className="absolute top-0 right-0 w-1 h-3 bg-tech-cyan/30" />
          <div className="absolute bottom-0 left-0 w-3 h-1 bg-tech-cyan/30" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-tech-cyan" />

          {/* Header */}
          <div className="border-b border-tech-cyan/20 pb-4 mb-6">
            <div className="flex items-center justify-between text-[11px] font-mono text-tech-cyan/50 tracking-wider">
              <span>SYSTEM DIAGNOSTICS</span>
              <span className="text-warning-amber text-glow-amber">STABLE</span>
            </div>
            <h2 className="text-xl font-bold tracking-widest text-glow-cyan text-tech-cyan mt-1">
              [SUBJECT IDENTIFICATION]
            </h2>
          </div>

          {/* Tactical Readout Info */}
          <div className="flex-1 flex flex-col gap-6 text-sm">
            <div>
              <span className="font-mono text-[11px] text-tech-cyan/40 tracking-wider block">NAME // PRIMARY</span>
              <p className="text-lg font-bold text-slate-100 tracking-wide">SWASTIKA SINHA</p>
            </div>

            <div>
              <span className="font-mono text-[11px] text-tech-cyan/40 tracking-wider block">CLASS // ROLE</span>
              <p className="text-md font-semibold text-stark-blue">Full-Stack Developer & Full-Time Learner</p>
            </div>

            <div>
              <span className="font-mono text-[11px] text-tech-cyan/40 tracking-wider block">TARGET MOTIVATION</span>
              <p className="text-slate-300 font-light mt-1 italic leading-relaxed text-sm">
                "Building my way to Google, Meta & Beyond. Turning ideas into products & ambition into skill."
              </p>
            </div>

            {/* Simulated mini HUD progress meters */}
            <div className="mt-4 border-t border-tech-cyan/10 pt-4 flex flex-col gap-4">
              <span className="font-mono text-[11px] text-tech-cyan/40 tracking-wider block">COGNITIVE COMPILING</span>
              
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>ALGORITHMIC_THINKING</span>
                  <span>94%</span>
                </div>
                <div className="h-1.5 bg-slate-900 border border-tech-cyan/20 rounded-sm overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: "94%" }} 
                    transition={{ duration: 1.5, delay: 0.6 }}
                    className="h-full bg-tech-cyan shadow-[0_0_8px_rgba(0,240,255,0.7)]" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>FULL_STACK_ARCH</span>
                  <span>88%</span>
                </div>
                <div className="h-1.5 bg-slate-900 border border-tech-cyan/20 rounded-sm overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: "88%" }} 
                    transition={{ duration: 1.5, delay: 0.8 }}
                    className="h-full bg-stark-blue shadow-[0_0_8px_rgba(56,189,248,0.7)]" 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Lower Diagnostic Readouts */}
          <div className="border-t border-tech-cyan/10 pt-4 mt-6 text-[10px] font-mono text-tech-cyan/40 leading-relaxed uppercase space-y-1">
            <div className="flex items-center gap-1.5">
              <Cpu size={10} className="text-tech-cyan" />
              <span>CORE_TEMP: 38.6°C // COOLING_OK</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Shield size={10} className="text-stark-blue" />
              <span>SHIELD_MATRIX: ENGAGED // MOD_V8</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Target size={10} className="text-warning-amber" />
              <span>TARGET_SYSTEM: GOOGLE_META_BEYOND</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* CENTER STAGE: WIREFRAME BLUEPRINT ARMOR + ROTATING REACTOR */}
      <div className="relative flex items-center justify-center w-full max-w-lg lg:max-w-2xl h-[70vh] z-10">
        
        {/* Holographic Wireframe Chest Vector Overlay (Mocking 3D Canvas element) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg className="w-full h-full max-h-[520px] text-stark-blue/15" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Center grid reference */}
            <line x1="200" y1="50" x2="200" y2="450" stroke="rgba(56, 189, 248, 0.05)" strokeWidth="0.8" strokeDasharray="3, 3" />
            <line x1="50" y1="230" x2="350" y2="230" stroke="rgba(56, 189, 248, 0.05)" strokeWidth="0.8" strokeDasharray="3, 3" />

            {/* Collarbone alignment arcs */}
            <path d="M 120,100 C 160,80 240,80 280,100" stroke="currentColor" strokeWidth="0.8" />
            <path d="M 140,110 C 170,95 230,95 260,110" stroke="currentColor" strokeWidth="0.8" />

            {/* Shoulder / Collar structure blueprint */}
            <path d="M 90,140 L 140,115 L 165,135 L 200,125 L 235,135 L 260,115 L 310,140" stroke="currentColor" strokeWidth="1" />
            
            {/* Chest Armor Outline (Left Side) */}
            <path d="M 200,125 L 155,160 L 140,210 L 125,230 L 120,290 L 155,360 L 200,410" stroke="currentColor" strokeWidth="1.2" />
            <path d="M 155,160 L 115,190 L 80,180 L 70,240 L 95,280 L 120,290" stroke="currentColor" strokeWidth="0.8" />

            {/* Chest Armor Outline (Right Side - Symmetrical) */}
            <path d="M 200,125 L 245,160 L 260,210 L 275,230 L 280,290 L 245,360 L 200,410" stroke="currentColor" strokeWidth="1.2" />
            <path d="M 245,160 L 285,190 L 320,180 L 330,240 L 305,280 L 280,290" stroke="currentColor" strokeWidth="0.8" />

            {/* Abs / Lower ribs structure lines */}
            <path d="M 155,360 C 180,380 220,380 245,360" stroke="currentColor" strokeWidth="1" />
            <path d="M 162,390 C 180,405 220,405 238,390" stroke="currentColor" strokeWidth="0.8" />
            
            {/* Chest Plate Center Core Ring Placement */}
            <circle cx="200" cy="230" r="62" stroke="currentColor" strokeWidth="1" strokeDasharray="4, 4" />
            <circle cx="200" cy="230" r="75" stroke="rgba(0, 240, 255, 0.05)" strokeWidth="1" />

            {/* Mechanical detailing ticks */}
            <circle cx="200" cy="125" r="2" fill="currentColor" />
            <circle cx="155" cy="160" r="2" fill="currentColor" />
            <circle cx="245" cy="160" r="2" fill="currentColor" />
            <circle cx="200" cy="410" r="2.5" fill="currentColor" />

            {/* Dimensioning lines and tech tags */}
            <g className="text-[7px] font-mono fill-stark-blue/40">
              <text x="55" y="172">SHEET: AR_MARK_LXXXV</text>
              <text x="315" y="172">SYS_AP: ON</text>
              <text x="315" y="295">VERT_CO: 0.12A</text>
              <text x="55" y="295">LAT_CORE: POS_A</text>
            </g>
          </svg>
        </div>

        {/* Central Glowing Arc Reactor (Exactly at chest center) */}
        <div className="absolute top-[230px] transform -translate-y-1/2">
          <ArcReactor 
            onClick={() => handleActivation()} 
            isActivating={isActivating} 
          />
        </div>
      </div>

      {/* RIGHT SIDEBAR: FLOATING HOLOGRAPHIC NAVIGATION NODES */}
      <motion.div 
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute right-10 top-[20%] bottom-[20%] w-[280px] z-10 flex flex-col justify-around items-end"
      >
        {navButtons.map((btn, index) => (
          <motion.button
            key={btn.id}
            whileHover={{ scale: 1.05, x: -10 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => {
              setHoveredButton(index);
              playHover();
            }}
            onMouseLeave={() => setHoveredButton(null)}
            onClick={() => {
              playBeep(1200, 0.1, 'sine', 0.15);
              handleActivation(btn.target);
            }}
            className={`w-[260px] text-right font-mono py-4 px-6 border bg-hud-darker/70 backdrop-blur-md relative overflow-hidden transition-all duration-300 ${
              hoveredButton === index 
                ? 'border-tech-cyan text-tech-cyan text-glow-cyan shadow-[0_0_15px_rgba(0,240,255,0.25)]' 
                : 'border-tech-cyan/20 text-slate-300 hover:border-tech-cyan/60'
            }`}
          >
            {/* Scanner line element inside button */}
            {hoveredButton === index && (
              <motion.div 
                layoutId="btn-scanner"
                className="absolute inset-y-0 left-0 w-[2px] bg-tech-cyan shadow-[0_0_8px_rgba(0,240,255,1)]"
              />
            )}
            
            {/* Top right marker tab */}
            <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-tech-cyan/40" />
            {/* Bottom left marker tab */}
            <div className="absolute bottom-0 left-0 w-1.5 h-1.5 bg-tech-cyan/40" />

            <div className="text-[13px] tracking-[0.15em] font-semibold">{btn.label}</div>
            
            <div className="text-[9px] text-slate-400 mt-0.5 tracking-wider opacity-60">
              {btn.id === 'ACCESS_ABOUT' && 'DIAGNOSTICS & SYSTEM BIO'}
              {btn.id === 'WEAPONS_ARRAY' && 'SKILL SETS & CAPABILITIES'}
              {btn.id === 'MISSION_LOGS' && 'MISSION CHRONOLOGY & PROJECT FILES'}
              {btn.id === 'COMMS_LINK' && 'ESTABLISH CONNECTIVITY PROTOCOL'}
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};
