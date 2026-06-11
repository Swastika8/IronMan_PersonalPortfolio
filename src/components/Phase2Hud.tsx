import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { playBeep, playKeystroke, playSuccess, playWarning, playPowerDown, getMuted, setMuted } from '../utils/audio';
import { 
  Terminal as TerminalIcon, 
  Cpu, 
  BookOpen, 
  Code, 
  GitFork, 
  Star, 
  Mail, 
  Power, 
  Clock, 
  Compass,
  Activity
} from 'lucide-react';

interface RepoData {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string | null;
  language: string;
  stargazers_count: number;
  forks_count: number;
}

interface Phase2HudProps {
  onExit: () => void;
  highlightedSection?: string;
}

export const Phase2Hud: React.FC<Phase2HudProps> = ({ onExit, highlightedSection }) => {
  const [currentTime, setCurrentTime] = useState('');
  const [gitRepos, setGitRepos] = useState<RepoData[]>([]);
  const [isLoadingRepos, setIsLoadingRepos] = useState(true);
  const [activeTab, setActiveTab] = useState<string>(highlightedSection || 'all');
  
  // Terminal commands state
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLines, setTerminalLines] = useState<string[]>([
    'SYSTEM BOOT SECTOR: OK // COGNITIVE CORES INITIATED.',
    'J.A.R.V.I.S. HUD PROTOCOL VERSION 4.02 // ACTIVE.',
    'READY FOR OPERATOR FREQUENCY input. TYPE "/help" FOR CAPABILITIES.'
  ]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Audio mute state
  const [isMuted, setIsMuted] = useState(false);

  // Sync System Time
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      const formatDigit = (n: number) => n.toString().padStart(2, '0');
      const timeStr = `${formatDigit(d.getHours())}:${formatDigit(d.getMinutes())}:${formatDigit(d.getSeconds())}`;
      const dateStr = `${d.getFullYear()}.${formatDigit(d.getMonth() + 1)}.${formatDigit(d.getDate())}`;
      setCurrentTime(`${dateStr} // ${timeStr} EST`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch GitHub repos
  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setIsLoadingRepos(true);
        const res = await fetch('https://api.github.com/users/Swastika8/repos?sort=updated&direction=desc&per_page=12');
        if (!res.ok) throw new Error('API Rate limit or network error');
        
        const data = await res.json();
        // Format to RepoData
        const formatted: RepoData[] = data
          .filter((repo: any) => !repo.fork)
          .slice(0, 6)
          .map((repo: any) => ({
            id: repo.id,
            name: repo.name,
            description: repo.description || 'No description provided.',
            html_url: repo.html_url,
            homepage: repo.homepage,
            language: repo.language || 'TypeScript',
            stargazers_count: repo.stargazers_count,
            forks_count: repo.forks_count
          }));
        
        setGitRepos(formatted);
      } catch (err) {
        console.warn('Falling back to high-fidelity projects due to API rate limit/offline state.');
        // High fidelity mock fallback
        const mockRepos: RepoData[] = [
          {
            id: 101,
            name: 'Stark-Arc-Core',
            description: 'Advanced canvas-based simulation of nuclear fusion containment fields for Stark Enterprises.',
            html_url: 'https://github.com/Swastika8/Stark-Arc-Core',
            homepage: 'https://github.com/Swastika8/Stark-Arc-Core',
            language: 'TypeScript',
            stargazers_count: 12,
            forks_count: 2
          },
          {
            id: 102,
            name: 'Web-Armor-HUD',
            description: 'Real-time telemetry compiler converting system hardware readings into custom visual overlays.',
            html_url: 'https://github.com/Swastika8/Web-Armor-HUD',
            homepage: null,
            language: 'JavaScript',
            stargazers_count: 8,
            forks_count: 1
          },
          {
            id: 103,
            name: 'AI-Targeting-Node',
            description: 'Neural network module classifying complex vectors to predict target positioning and velocity tracking.',
            html_url: 'https://github.com/Swastika8/AI-Targeting-Node',
            homepage: 'https://github.com/Swastika8/AI-Targeting-Node',
            language: 'Python',
            stargazers_count: 15,
            forks_count: 3
          },
          {
            id: 104,
            name: 'Quantum-Data-Router',
            description: 'Ultra low-latency socket router distributing database changes across decentralized node shards.',
            html_url: 'https://github.com/Swastika8/Quantum-Data-Router',
            homepage: null,
            language: 'Java',
            stargazers_count: 5,
            forks_count: 0
          }
        ];
        setGitRepos(mockRepos);
      } finally {
        setIsLoadingRepos(false);
      }
    };
    fetchRepos();
  }, []);

  // Auto-scroll terminal
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalLines]);

  const handleMuteToggle = () => {
    const nextMute = !getMuted();
    setMuted(nextMute);
    setIsMuted(nextMute);
    if (!nextMute) playBeep(800, 0.05);
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const cmd = terminalInput.trim();
    const userLine = `OPERATOR@JARVIS:~$ ${cmd}`;
    setTerminalLines((prev) => [...prev, userLine]);
    setTerminalInput('');
    playSuccess();

    // Command Interpreter
    const lowerCmd = cmd.toLowerCase();
    
    setTimeout(() => {
      if (lowerCmd === '/help') {
        setTerminalLines((prev) => [
          ...prev,
          'AVAILABLE SYSTEM PROTOCOLS:',
          '  /ping [message]   - Transmit digital message to core database',
          '  /poetry           - Read latest telemetry verses from Creative Module',
          '  /system           - Read core processor diagnostic readouts',
          '  /clear            - Flush terminal dashboard log buffer',
          '  /email            - Request connection direct channel'
        ]);
      } else if (lowerCmd.startsWith('/ping')) {
        const msg = cmd.substring(5).trim();
        setTerminalLines((prev) => [
          ...prev,
          '>> INITIATING BEACON TRANSMISSION...',
          '>> UPLINK STATUS: ESTABLISHED // CARRIER DETECTED',
          `>> FREQUENCY MESSAGE: "${msg || 'DEFAULT_PING'}"`,
          'J.A.R.V.I.S. RESPONSE: "Core signal logged. Transmitting to Swastika Sinha\'s matrix."'
        ]);
      } else if (lowerCmd === '/clear') {
        setTerminalLines([]);
      } else if (lowerCmd === '/poetry') {
        const verses = [
          '"Between the silent rows of glowing code, I seek the rhyme of processors that glow."',
          '"Stars are but calculations in the dark; a developer\'s dream is the universe\'s spark."',
          '"A compiler translates my syntax, but only silence translates my soul."',
          '"We build our digital walls high, yet search for a door back to the quiet sky."'
        ];
        const randomVerse = verses[Math.floor(Math.random() * verses.length)];
        setTerminalLines((prev) => [
          ...prev,
          '>> COMPILING POETRY TELEMETRY MODULE...',
          `>> SOURCE: [ANNELISE VALE] // READOUT:`,
          randomVerse
        ]);
      } else if (lowerCmd === '/system') {
        setTerminalLines((prev) => [
          ...prev,
          '>> CPU CORE 01: 42°C // CPU CORE 02: 44°C',
          '>> MEMORY LOAD: 64% // NETWORK TELEMETRY: 120 Mbps',
          '>> STATUS: FLUIDCONTAINMENT IN BALANCE.'
        ]);
      } else if (lowerCmd === '/email') {
        setTerminalLines((prev) => [
          ...prev,
          '>> ACCESSING DIRECT LINK PROTOCOL...',
          '>> PRIMARY CHANNELS: SWASTIKA.SINHA137@GMAIL.COM',
          '>> SIGNAL BEACON READY.'
        ]);
      } else {
        setTerminalLines((prev) => [
          ...prev,
          `J.A.R.V.I.S.: Unknown query: "${cmd}". Type "/help" for tactical commands.`
        ]);
        playWarning();
      }
    }, 300);
  };

  const handleKeyPress = () => {
    playKeystroke();
  };

  const handleExit = () => {
    playPowerDown();
    onExit();
  };

  const activePanelClass = (section: string) => {
    return highlightedSection === section ? 'border-hud-active animate-hud-flicker' : 'border-hud';
  };

  return (
    <div className="relative w-full h-screen bg-hud-dark hud-grid-bg text-slate-200 p-6 flex flex-col justify-between select-none overflow-hidden font-rajdhani">
      
      {/* Visual Visor Vignette Shadow to feel inside a helmet */}
      <div className="absolute inset-0 border-[20px] border-hud-darker/50 pointer-events-none z-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-hud-darker/40 via-transparent to-hud-darker/40 pointer-events-none z-30" />
      
      {/* Grid Scanline overlay */}
      <div className="crt-scanner" />

      {/* HEADER SECTION */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between border-b border-tech-cyan/20 pb-4 mb-4 z-20 animate-hud-flicker"
      >
        <div className="flex items-center gap-4">
          <div className="relative flex items-center justify-center">
            <span className="w-3.5 h-3.5 rounded-full bg-tech-cyan/15 animate-ping absolute" />
            <span className="w-2.5 h-2.5 rounded-full bg-tech-cyan" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-[0.25em] text-glow-cyan text-tech-cyan uppercase">
              SYSTEM: ACTIVE // WELCOME, ANNELISE VALE.
            </h1>
            <p className="text-[10px] text-slate-400 font-mono tracking-widest mt-0.5">
              SECURITY CODE: Stark-LXXXV-137 // SECURE CHANNEL
            </p>
          </div>
        </div>

        {/* Tactical status readout indicators */}
        <div className="hidden lg:flex items-center gap-8 text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <Clock size={12} className="text-stark-blue" />
            <span>TIME: <span className="text-slate-100">{currentTime}</span></span>
          </div>
          <div className="flex items-center gap-2">
            <Activity size={12} className="text-warning-amber" />
            <span>CORE: <span className="text-warning-amber">98.6%</span></span>
          </div>
          <div className="flex items-center gap-2">
            <Compass size={12} className="text-tech-cyan" />
            <span>NAV: <span className="text-tech-cyan">AUTO</span></span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Mute button */}
          <button 
            onClick={handleMuteToggle}
            className={`font-mono text-[11px] px-3 py-1 border transition-all duration-200 cursor-pointer ${
              isMuted 
                ? 'border-warning-amber/40 text-warning-amber bg-warning-amber/5' 
                : 'border-tech-cyan/30 text-tech-cyan hover:border-tech-cyan/60'
            }`}
          >
            {isMuted ? '[UNMUTE_AUDIO]' : '[MUTE_AUDIO]'}
          </button>

          {/* Exit Button */}
          <button
            onClick={handleExit}
            className="flex items-center gap-2 bg-red-950/20 border border-red-500/40 hover:border-red-500 text-red-400 font-mono text-[11px] px-4 py-1.5 uppercase transition-all duration-300 hover:shadow-[0_0_10px_rgba(239,68,68,0.2)] cursor-pointer"
          >
            <Power size={12} />
            <span>[EXIT_HUD]</span>
          </button>
        </div>
      </motion.header>

      {/* DASHBOARD GRID SYSTEM */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0 z-20">
        
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-6 min-h-0">
          
          {/* PANEL A: BIOMETRICS & DIAGNOSTICS (About Me) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`flex-1 min-h-[180px] border bg-hud-darker/60 backdrop-blur-md p-5 flex flex-col relative overflow-hidden ${activePanelClass('about')}`}
          >
            {/* Corner bracket aesthetics */}
            <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-tech-cyan" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-tech-cyan" />
            
            {/* Diagnostic Scanner bar */}
            <motion.div 
              animate={{ x: ['-100%', '100%'] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              className="absolute top-0 bottom-0 w-[150px] bg-gradient-to-r from-transparent via-tech-cyan/5 to-transparent skew-x-12 pointer-events-none"
            />

            <div className="flex items-center gap-2 border-b border-tech-cyan/20 pb-2.5 mb-4">
              <Cpu size={14} className="text-tech-cyan animate-pulse" />
              <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-glow-cyan text-tech-cyan uppercase">
                PANEL A // BIOMETRICS & DIAGNOSTICS
              </h3>
            </div>

            {/* Diagnostics Readout */}
            <div className="flex-1 overflow-y-auto hud-scrollbar pr-2 font-mono text-[13px] leading-relaxed space-y-4">
              <div className="flex gap-2">
                <span className="text-tech-cyan shrink-0">&gt;</span>
                <p className="text-slate-100">
                  <span className="text-stark-blue">[STATUS]</span> Actively developing full-stack web projects to master real-world software engineering.
                </p>
              </div>

              <div className="flex gap-2">
                <span className="text-tech-cyan shrink-0">&gt;</span>
                <p className="text-slate-100">
                  <span className="text-stark-blue">[ACQUISITIONS]</span> Deepening expertise in Java, JavaScript, Data Structures & Algorithms, Backend Architecture, and Systems Design.
                </p>
              </div>

              <div className="flex gap-2">
                <span className="text-tech-cyan shrink-0">&gt;</span>
                <p className="text-slate-100">
                  <span className="text-stark-blue">[COLLABORATION]</span> Open to open-source contributions, beginner-friendly full-stack ecosystems, and backend infrastructure challenges.
                </p>
              </div>

              <div className="flex gap-2">
                <span className="text-tech-cyan shrink-0">&gt;</span>
                <p className="text-slate-100">
                  <span className="text-stark-blue">[CREATIVE]</span> Writes poetry under the pen name <span className="text-warning-amber font-semibold">"Annelise Vale"</span>. Dream parameters set to building products used by millions.
                </p>
              </div>
            </div>

            <div className="border-t border-tech-cyan/10 pt-2.5 mt-2 flex justify-between items-center text-[10px] font-mono text-slate-400">
              <span>BIO_ENVELOPE // ACTIVE</span>
              <span>INDEX: 00-137</span>
            </div>
          </motion.div>

          {/* PANEL C: MISSION LOGS (Experience & Projects) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`flex-[1.5] min-h-[280px] border bg-hud-darker/60 backdrop-blur-md p-5 flex flex-col relative overflow-hidden ${activePanelClass('mission')}`}
          >
            <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-tech-cyan" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-tech-cyan" />

            <div className="flex items-center justify-between border-b border-tech-cyan/20 pb-2.5 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen size={14} className="text-tech-cyan" />
                <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-glow-cyan text-tech-cyan uppercase">
                  PANEL C // MISSION LOGS & ARCHIVES
                </h3>
              </div>
              <div className="flex gap-1.5">
                <button 
                  onClick={() => setActiveTab('all')} 
                  className={`text-[9px] font-mono px-2 py-0.5 border cursor-pointer ${activeTab === 'all' ? 'border-tech-cyan text-tech-cyan bg-tech-cyan/5' : 'border-tech-cyan/10 text-slate-400 hover:border-tech-cyan/30'}`}
                >
                  ALL
                </button>
                <button 
                  onClick={() => setActiveTab('instances')} 
                  className={`text-[9px] font-mono px-2 py-0.5 border cursor-pointer ${activeTab === 'instances' ? 'border-tech-cyan text-tech-cyan bg-tech-cyan/5' : 'border-tech-cyan/10 text-slate-400 hover:border-tech-cyan/30'}`}
                >
                  INSTANCES
                </button>
                <button 
                  onClick={() => setActiveTab('projects')} 
                  className={`text-[9px] font-mono px-2 py-0.5 border cursor-pointer ${activeTab === 'projects' || activeTab === 'mission' ? 'border-tech-cyan text-tech-cyan bg-tech-cyan/5' : 'border-tech-cyan/10 text-slate-400 hover:border-tech-cyan/30'}`}
                >
                  PROJECTS
                </button>
              </div>
            </div>

            {/* Scrollable Data Log */}
            <div className="flex-1 overflow-y-auto hud-scrollbar pr-1 space-y-4">
              
              {/* Chronology Instances */}
              {(activeTab === 'all' || activeTab === 'instances') && (
                <div className="space-y-3">
                  <div className="text-[10px] font-mono text-stark-blue tracking-widest uppercase mb-1">--- WORK INSTANCES ---</div>
                  
                  {/* Instance 2 */}
                  <div className="border border-tech-cyan/15 bg-hud-dark/40 p-3 relative hover:border-tech-cyan/40 transition-colors">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-100">
                      <span className="text-glow-cyan text-tech-cyan font-mono">[INSTANCE 02 // JULY 2025]</span>
                      <span className="text-[9px] font-mono border border-tech-cyan/30 text-tech-cyan px-1.5 bg-tech-cyan/5">FULL_STACK_INTERN</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-200 mt-1">ArcelorMittal Nippon Steel India</p>
                    <p className="text-xs text-slate-400 mt-1 font-light leading-relaxed">
                      Implemented web architectures, integrated artificial intelligence nodes, and deployed via cloud systems.
                    </p>
                  </div>

                  {/* Instance 1 */}
                  <div className="border border-tech-cyan/15 bg-hud-dark/40 p-3 relative hover:border-tech-cyan/40 transition-colors">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-100">
                      <span className="text-glow-cyan text-tech-cyan font-mono">[INSTANCE 01 // FEB - MAR 2025]</span>
                      <span className="text-[9px] font-mono border border-tech-cyan/30 text-tech-cyan px-1.5 bg-tech-cyan/5">FRONTEND_DEV_INTERN</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-200 mt-1">MyJobGrow</p>
                    <p className="text-xs text-slate-400 mt-1 font-light leading-relaxed">
                      Constructed modular frontend architectures during first academic year.
                    </p>
                  </div>
                </div>
              )}

              {/* Project Archives (GitHub repos) */}
              {(activeTab === 'all' || activeTab === 'projects' || activeTab === 'mission') && (
                <div className="space-y-3">
                  <div className="text-[10px] font-mono text-stark-blue tracking-widest uppercase my-2">--- GITHUB PROJECT ARCHIVES ---</div>
                  
                  {isLoadingRepos ? (
                    <div className="flex flex-col items-center justify-center py-6 text-slate-400 font-mono text-xs gap-2">
                      <div className="w-5 h-5 border-2 border-t-tech-cyan border-tech-cyan/25 rounded-full animate-spin" />
                      <span>DOWNLOADING_REPOSITORIES...</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {gitRepos.map((repo) => {
                        // Tag algorithm
                        let tag = '[SOURCE_CODE]';
                        let tagColor = 'border-slate-500/30 text-slate-400';
                        if (repo.homepage) {
                          tag = '[DEPLOYED]';
                          tagColor = 'border-tech-cyan/50 text-tech-cyan bg-tech-cyan/5';
                        } else if (repo.stargazers_count > 5) {
                          tag = '[STABLE]';
                          tagColor = 'border-warning-amber/50 text-warning-amber bg-warning-amber/5';
                        }

                        return (
                          <div 
                            key={repo.id} 
                            className="border border-tech-cyan/15 bg-hud-dark/50 p-3 flex flex-col justify-between hover:border-tech-cyan/45 hover:shadow-[0_0_8px_rgba(0,240,255,0.08)] transition-all duration-300 group"
                          >
                            <div>
                              <div className="flex justify-between items-start gap-1">
                                <h4 className="text-xs font-bold text-slate-100 truncate tracking-wide max-w-[130px] font-mono group-hover:text-tech-cyan transition-colors">
                                  {repo.name.toUpperCase()}
                                </h4>
                                <span className={`text-[8px] font-mono px-1 border uppercase shrink-0 ${tagColor}`}>
                                  {tag}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-normal font-light">
                                {repo.description}
                              </p>
                            </div>

                            <div className="flex justify-between items-center border-t border-tech-cyan/5 pt-2 mt-2">
                              <span className="text-[9px] font-mono text-stark-blue uppercase">
                                {repo.language}
                              </span>
                              <div className="flex items-center gap-3 text-[10px] font-mono text-slate-400">
                                <span className="flex items-center gap-0.5">
                                  <Star size={8} /> {repo.stargazers_count}
                                </span>
                                <span className="flex items-center gap-0.5">
                                  <GitFork size={8} /> {repo.forks_count}
                                </span>
                                <a 
                                  href={repo.html_url} 
                                  target="_blank" 
                                  rel="noopener noreferrer" 
                                  className="text-[9px] font-mono text-tech-cyan border border-tech-cyan/20 px-1 py-0.5 hover:border-tech-cyan hover:bg-tech-cyan/5 transition-all cursor-pointer"
                                  onClick={() => playBeep(900, 0.05)}
                                >
                                  [OPEN]
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="border-t border-tech-cyan/10 pt-2.5 mt-2 text-[10px] font-mono text-slate-400 flex justify-between">
              <span>PROJECT_DB_SIZE: {gitRepos.length} SHARDS</span>
              <span>INDEX: 02-LXXXV</span>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-6 min-h-0">
          
          {/* PANEL B: WEAPONS ARRAY (Tech Stack) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`flex-1 border bg-hud-darker/60 backdrop-blur-md p-5 flex flex-col relative overflow-hidden ${activePanelClass('weapons')}`}
          >
            <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-tech-cyan" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-tech-cyan" />

            <div className="flex items-center gap-2 border-b border-tech-cyan/20 pb-2.5 mb-4">
              <Code size={14} className="text-tech-cyan" />
              <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-glow-cyan text-tech-cyan uppercase">
                PANEL B // WEAPONS ARRAY (TECH STACK)
              </h3>
            </div>

            {/* Categorized Skills cells */}
            <div className="flex-1 overflow-y-auto hud-scrollbar pr-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Category 1 */}
              <div className="border border-tech-cyan/10 p-3 bg-hud-dark/30">
                <div className="text-[10px] font-mono text-stark-blue tracking-widest uppercase mb-2 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-stark-blue rounded-full" />
                  <span>CORE LANGUAGES</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['Java', 'JavaScript', 'Python', 'C++', 'PHP'].map((lang) => (
                    <span 
                      key={lang} 
                      className="text-[11px] font-mono border border-tech-cyan/20 px-2 py-0.5 bg-tech-cyan/5 hover:border-tech-cyan/60 hover:text-tech-cyan transition-colors duration-200"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Category 2 */}
              <div className="border border-tech-cyan/10 p-3 bg-hud-dark/30">
                <div className="text-[10px] font-mono text-stark-blue tracking-widest uppercase mb-2 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-stark-blue rounded-full" />
                  <span>FRAMEWORKS & BACKENDS</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['React', 'Next.js', 'Django', 'Node.js', 'Express', 'Nginx'].map((fw) => (
                    <span 
                      key={fw} 
                      className="text-[11px] font-mono border border-tech-cyan/20 px-2 py-0.5 bg-tech-cyan/5 hover:border-tech-cyan/60 hover:text-tech-cyan transition-colors duration-200"
                    >
                      {fw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Category 3 */}
              <div className="border border-tech-cyan/10 p-3 bg-hud-dark/30">
                <div className="text-[10px] font-mono text-stark-blue tracking-widest uppercase mb-2 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-stark-blue rounded-full" />
                  <span>DATABASES & CLOUDS</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['PostgreSQL', 'MongoDB', 'MySQL', 'Firebase'].map((db) => (
                    <span 
                      key={db} 
                      className="text-[11px] font-mono border border-tech-cyan/20 px-2 py-0.5 bg-tech-cyan/5 hover:border-tech-cyan/60 hover:text-tech-cyan transition-colors duration-200"
                    >
                      {db}
                    </span>
                  ))}
                </div>
              </div>

              {/* Category 4 */}
              <div className="border border-tech-cyan/10 p-3 bg-hud-dark/30">
                <div className="text-[10px] font-mono text-stark-blue tracking-widest uppercase mb-2 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-stark-blue rounded-full" />
                  <span>TOOLS & UTILITIES</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['Git', 'GitHub', 'Figma', 'Canva', 'VS Code', 'IntelliJ IDEA'].map((tool) => (
                    <span 
                      key={tool} 
                      className="text-[11px] font-mono border border-tech-cyan/20 px-2 py-0.5 bg-tech-cyan/5 hover:border-tech-cyan/60 hover:text-tech-cyan transition-colors duration-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-tech-cyan/10 pt-2.5 mt-2 text-[10px] font-mono text-slate-400 flex justify-between">
              <span>WEAPONS_MATRIX: ENGAGED</span>
              <span>VER: LXXXV-M1</span>
            </div>
          </motion.div>

          {/* PANEL D: COMMS LINK (Contact Protocol & Terminal) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`flex-[1.5] border bg-hud-darker/60 backdrop-blur-md p-5 flex flex-col relative overflow-hidden ${activePanelClass('comms')}`}
          >
            <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-tech-cyan" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-tech-cyan" />

            <div className="flex items-center gap-2 border-b border-tech-cyan/20 pb-2.5 mb-3">
              <TerminalIcon size={14} className="text-tech-cyan" />
              <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-glow-cyan text-tech-cyan uppercase">
                PANEL D // COMMS LINK & CONSOLE
              </h3>
            </div>

            {/* Links and Primary channels */}
            <div className="flex flex-wrap gap-3 mb-4">
              
              {/* Email Button */}
              <a 
                href="mailto:swastika.sinha137@gmail.com" 
                onClick={() => playBeep(1000, 0.05)}
                className="flex-1 min-w-[200px] border border-tech-cyan/20 bg-hud-dark/40 hover:border-tech-cyan hover:bg-tech-cyan/5 p-2.5 flex items-center gap-3 transition-all duration-300 cursor-pointer"
              >
                <div className="w-8 h-8 rounded border border-tech-cyan/20 flex items-center justify-center bg-hud-darker">
                  <Mail size={14} className="text-tech-cyan" />
                </div>
                <div className="truncate">
                  <span className="text-[9px] font-mono text-slate-400 block tracking-wider">PRIMARY DIRECT CHANNEL</span>
                  <span className="text-xs font-bold text-slate-100 truncate block">swastika.sinha137@gmail.com</span>
                </div>
              </a>

              {/* Social Channels */}
              <div className="flex gap-2 w-full sm:w-auto shrink-0">
                {/* GitHub */}
                <a 
                  href="https://github.com/Swastika8" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  onClick={() => playBeep(1000, 0.05)}
                  className="group w-12 h-[50px] border border-tech-cyan/20 bg-hud-dark/40 hover:border-tech-cyan hover:bg-tech-cyan/5 flex items-center justify-center transition-all duration-300 cursor-pointer"
                  title="GitHub Profile"
                >
                  <svg className="w-5 h-5 fill-current text-slate-300 group-hover:text-tech-cyan transition-colors" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a 
                  href="https://linkedin.com/in/swastika-sinha" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  onClick={() => playBeep(1000, 0.05)}
                  className="group w-12 h-[50px] border border-tech-cyan/20 bg-hud-dark/40 hover:border-tech-cyan hover:bg-tech-cyan/5 flex items-center justify-center transition-all duration-300 cursor-pointer"
                  title="LinkedIn Profile"
                >
                  <svg className="w-5 h-5 fill-current text-slate-300 group-hover:text-tech-cyan transition-colors" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Interactive Terminal Shell */}
            <div className="flex-1 flex flex-col border border-tech-cyan/15 bg-hud-darker/90 rounded-sm overflow-hidden p-3 relative font-mono text-xs">
              
              {/* Terminal Logs View */}
              <div className="flex-1 overflow-y-auto hud-scrollbar pr-1 space-y-1.5 pb-2">
                {terminalLines.map((line, idx) => {
                  let lineClass = 'text-slate-300';
                  if (line.startsWith('OPERATOR@')) {
                    lineClass = 'text-stark-blue font-bold';
                  } else if (line.startsWith('J.A.R.V.I.S.:') || line.startsWith('J.A.R.V.I.S. RESPONSE:')) {
                    lineClass = 'text-glow-cyan text-tech-cyan';
                  } else if (line.startsWith('>>')) {
                    lineClass = 'text-warning-amber font-semibold';
                  }
                  
                  return (
                    <div key={`term-line-${idx}`} className={`leading-relaxed whitespace-pre-wrap ${lineClass}`}>
                      {line}
                    </div>
                  );
                })}
                <div ref={terminalEndRef} />
              </div>

              {/* Terminal input form */}
              <form onSubmit={handleTerminalSubmit} className="flex border-t border-tech-cyan/15 pt-2 mt-1">
                <span className="text-tech-cyan font-bold select-none mr-2">SYS_CON:~$</span>
                <input
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="type '/help' for options..."
                  className="flex-1 bg-transparent border-none outline-none text-slate-100 font-mono text-xs placeholder-slate-500"
                />
                <button 
                  type="submit" 
                  className="text-tech-cyan hover:text-white px-2 py-0.5 hover:bg-tech-cyan/15 transition-all text-[10px] tracking-wider font-bold border border-tech-cyan/20 hover:border-tech-cyan cursor-pointer"
                  onClick={() => playBeep(1100, 0.04)}
                >
                  [SEND_PING]
                </button>
              </form>
            </div>

            <div className="border-t border-tech-cyan/10 pt-2.5 mt-2 flex justify-between items-center text-[10px] font-mono text-slate-400">
              <span>FREQUENCY: 2.45 GHZ</span>
              <span>COMMS_MATRIX // ACTIVE</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
