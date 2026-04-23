import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Crosshair, Plus, X, Users, RefreshCw, AlertCircle } from 'lucide-react';
import { HEROES } from './data/heroes';
import type { Hero } from './data/heroes';

type Format = 4 | 5 | 6;
type RoleLimits = { tank: number; dps: number; support: number };
type PlayerResult = { playerName: string; hero: Hero };

// --- Sub-Components ---

// Stylized Image component with Fallback Generator
const HeroPortrait = ({ hero }: { hero: Hero }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="w-24 h-24 rounded-lg overflow-hidden border-2 border-white/10 bg-slate-800 relative group flex-shrink-0">
      {!hasError ? (
        <img 
          src={hero.imgUrl} 
          alt={hero.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center relative overflow-hidden">
          {/* Procedural Pattern Fallback */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '12px 12px' }} />
          <span className="font-display font-bold text-2xl text-white z-10 tracking-wider">
            {hero.name.substring(0, 2).toUpperCase()}
          </span>
        </div>
      )}
      <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent" />
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [format, setFormat] = useState<Format>(5);
  const [limits, setLimits] = useState<RoleLimits>({ tank: 1, dps: 2, support: 2 });
  const [mirrorMode, setMirrorMode] = useState(false);
  const [bannedHeroes, setBannedHeroes] = useState<Set<string>>(new Set());
  
  // Roster States
  const [blueTeam, setBlueTeam] = useState<string[]>(Array(5).fill(''));
  const [redTeam, setRedTeam] = useState<string[]>(Array(5).fill(''));
  
  // Match Results
  const [matchResults, setMatchResults] = useState<{blue: PlayerResult[], red: PlayerResult[]} | null>(null);

  // Validation Engine
  const isLogicValid = limits.tank + limits.dps + limits.support === format;

  // Handlers
  const handleFormatChange = (newFormat: Format) => {
    setFormat(newFormat);
    setBlueTeam(Array(newFormat).fill(''));
    setRedTeam(Array(newFormat).fill(''));
    if (newFormat === 4) setLimits({ tank: 1, dps: 1, support: 2 });
    if (newFormat === 5) setLimits({ tank: 1, dps: 2, support: 2 });
    if (newFormat === 6) setLimits({ tank: 2, dps: 2, support: 2 });
  };

  const toggleBan = (id: string) => {
    const newBans = new Set(bannedHeroes);
    if (newBans.has(id)) newBans.delete(id);
    else newBans.add(id);
    setBannedHeroes(newBans);
  };

  // The Core Generator Algorithm
  const generateMatch = () => {
    if (!isLogicValid) return;

    const available = HEROES.filter(h => !bannedHeroes.has(h.id));
    
    // Helper to pick N random distinct items
    const pickRandom = (arr: Hero[], n: number) => {
      const shuffled = [...arr].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, n);
    };

    const getTeamComp = () => {
      const tanks = pickRandom(available.filter(h => h.role === 'tank'), limits.tank);
      const dps = pickRandom(available.filter(h => h.role === 'dps'), limits.dps);
      const supports = pickRandom(available.filter(h => h.role === 'support'), limits.support);
      return [...tanks, ...dps, ...supports].sort(() => 0.5 - Math.random());
    };

    // Ensure we have enough heroes left to fulfill limits (edge case protection)
    const tCount = available.filter(h => h.role === 'tank').length;
    const dCount = available.filter(h => h.role === 'dps').length;
    const sCount = available.filter(h => h.role === 'support').length;
    
    if (tCount < limits.tank || dCount < limits.dps || sCount < limits.support) {
      alert("Not enough heroes available in the pool to meet role limits due to bans!");
      return;
    }

    const blueComp = getTeamComp();
    const blueAssignments = blueTeam.map((name, i) => ({
      playerName: name || `Blue Player ${i + 1}`,
      hero: blueComp[i]
    }));

    let redAssignments;
    if (mirrorMode) {
      const mirroredComp = [...blueComp].sort(() => 0.5 - Math.random());
      redAssignments = redTeam.map((name, i) => ({
        playerName: name || `Red Player ${i + 1}`,
        hero: mirroredComp[i]
      }));
    } else {
      const redComp = getTeamComp();
      redAssignments = redTeam.map((name, i) => ({
        playerName: name || `Red Player ${i + 1}`,
        hero: redComp[i]
      }));
    }

    setMatchResults({ blue: blueAssignments, red: redAssignments });
  };

  return (
    <div className="min-h-screen bg-gg-dark text-slate-200 font-sans selection:bg-gg-blue selection:text-white relative overflow-hidden flex flex-col items-center py-12 px-6">
      
      {/* Background Ambience / WebGL-esque effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gg-blue/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-gg-red/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Header Overlay */}
      <header className="mb-12 text-center z-10">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gg-blue via-white to-gg-red drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
        >
          GRAND GAMING
        </motion.h1>
        <p className="text-slate-400 mt-2 text-lg tracking-widest uppercase text-sm font-semibold">Season 2 // Summit Randomizer</p>
      </header>

      <main className="w-full max-w-6xl z-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Controls & Logic */}
        <section className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Format Panel */}
          <div className="bg-gg-panel backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl">
            <h2 className="font-display text-xl font-semibold mb-4 text-white flex items-center gap-2"><Users size={20}/> Match Format</h2>
            <div className="flex gap-2 bg-black/40 p-1 rounded-lg">
              {[4, 5, 6].map(f => (
                <button
                  key={f}
                  onClick={() => handleFormatChange(f as Format)}
                  className={`flex-1 py-2 rounded-md font-bold transition-all duration-300 ${format === f ? 'bg-white text-black shadow-neon-blue' : 'text-slate-400 hover:text-white'}`}
                >
                  {f}v{f}
                </button>
              ))}
            </div>
          </div>

          {/* Role Validation Engine */}
          <div className="bg-gg-panel backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <h2 className="font-display text-xl font-semibold mb-4 text-white">Role Engine Limits</h2>
            <div className="space-y-4">
              {(['tank', 'dps', 'support'] as const).map(role => (
                <div key={role} className="flex items-center justify-between">
                  <span className="uppercase text-xs font-bold tracking-widest text-slate-400 flex items-center gap-2">
                    {role === 'tank' && <Shield size={14}/>}
                    {role === 'dps' && <Crosshair size={14}/>}
                    {role === 'support' && <Plus size={14}/>}
                    {role}
                  </span>
                  <div className="flex items-center gap-3 bg-black/40 rounded-lg px-2 py-1">
                    <button onClick={() => setLimits(l => ({...l, [role]: Math.max(0, l[role] - 1)}))} className="text-slate-400 hover:text-white">-</button>
                    <span className="w-4 text-center font-bold text-white">{limits[role]}</span>
                    <button onClick={() => setLimits(l => ({...l, [role]: l[role] + 1}))} className="text-slate-400 hover:text-white">+</button>
                  </div>
                </div>
              ))}
            </div>
            
            {!isLogicValid && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg flex items-start gap-2 text-red-200 text-sm">
                <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                <p>Invalid logic. Roles ({limits.tank + limits.dps + limits.support}) must exactly equal format size ({format}).</p>
              </motion.div>
            )}
          </div>

          {/* Settings */}
          <div className="bg-gg-panel backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl">
             <label className="flex items-center justify-between cursor-pointer group">
               <div className="flex flex-col">
                  <span className="font-display text-lg font-semibold text-white">Mirror Mode</span>
                  <span className="text-xs text-slate-400">Red inherits exact Blue comp</span>
               </div>
               <div className={`w-12 h-6 rounded-full transition-colors duration-300 relative ${mirrorMode ? 'bg-gg-blue' : 'bg-slate-700'}`} onClick={() => setMirrorMode(!mirrorMode)}>
                 <motion.div 
                   layout 
                   className="w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-md"
                   initial={false}
                   animate={{ left: mirrorMode ? '26px' : '2px' }}
                   transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                 />
               </div>
             </label>
          </div>

          {/* Global Ban Pool */}
          <div className="bg-gg-panel backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl flex-1 overflow-hidden flex flex-col">
            <h2 className="font-display text-xl font-semibold mb-2 text-white">Global Ban Pool</h2>
            <p className="text-xs text-slate-400 mb-4">Click heroes to remove from draft</p>
            <div className="flex flex-wrap gap-2 overflow-y-auto max-h-[300px] pb-2 custom-scrollbar">
              {HEROES.map(h => {
                const isBanned = bannedHeroes.has(h.id);
                return (
                  <button 
                    key={h.id} 
                    onClick={() => toggleBan(h.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border ${
                      isBanned 
                        ? 'bg-red-500/20 border-red-500/50 text-red-300' 
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {isBanned && <X size={12} className="inline mr-1 mb-0.5" />}
                    {h.name}
                  </button>
                )
              })}
            </div>
          </div>

        </section>

        {/* RIGHT COLUMN: Rosters & Results */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Roster Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Blue Team */}
            <div className="bg-gradient-to-b from-blue-900/20 to-slate-900/40 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6">
               <h3 className="font-display text-2xl font-bold text-gg-blue mb-4 uppercase tracking-wider">Team Blue</h3>
               <div className="space-y-3">
                 {blueTeam.map((p, i) => (
                   <input 
                     key={`blue-${i}`}
                     type="text"
                     placeholder={`Blue Player ${i + 1}`}
                     value={p}
                     onChange={(e) => {
                       const newTeam = [...blueTeam];
                       newTeam[i] = e.target.value;
                       setBlueTeam(newTeam);
                     }}
                     className="w-full bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-gg-blue focus:ring-1 focus:ring-gg-blue transition-all"
                   />
                 ))}
               </div>
            </div>

            {/* Red Team */}
            <div className="bg-gradient-to-b from-red-900/20 to-slate-900/40 backdrop-blur-xl border border-red-500/20 rounded-2xl p-6">
               <h3 className="font-display text-2xl font-bold text-gg-red mb-4 uppercase tracking-wider">Team Red</h3>
               <div className="space-y-3">
                 {redTeam.map((p, i) => (
                   <input 
                     key={`red-${i}`}
                     type="text"
                     placeholder={`Red Player ${i + 1}`}
                     value={p}
                     onChange={(e) => {
                       const newTeam = [...redTeam];
                       newTeam[i] = e.target.value;
                       setRedTeam(newTeam);
                     }}
                     className="w-full bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-gg-red focus:ring-1 focus:ring-gg-red transition-all"
                   />
                 ))}
               </div>
            </div>
          </div>

          {/* Action Trigger */}
          <motion.button
            whileHover={isLogicValid ? { scale: 1.02 } : {}}
            whileTap={isLogicValid ? { scale: 0.98 } : {}}
            onClick={generateMatch}
            disabled={!isLogicValid}
            className={`w-full py-6 rounded-2xl font-display font-bold text-2xl tracking-widest uppercase transition-all duration-300 shadow-xl flex items-center justify-center gap-3
              ${isLogicValid 
                ? 'bg-white text-black hover:bg-slate-200 shadow-[0_0_30px_rgba(255,255,255,0.2)]' 
                : 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'
              }
            `}
          >
            <RefreshCw size={24} className={isLogicValid ? 'animate-spin-slow' : ''} />
            Initialize Summit Match
          </motion.button>

          {/* Visual Results Data Presentation */}
          <AnimatePresence>
            {matchResults && (
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4"
              >
                {/* Blue Results */}
                <div className="space-y-3">
                  {matchResults.blue.map((result, i) => (
                    <motion.div 
                      key={`res-blue-${i}`} 
                      initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}
                      className="bg-gradient-to-r from-blue-900/40 to-transparent border border-blue-500/20 rounded-xl p-3 flex items-center gap-4"
                    >
                      <HeroPortrait hero={result.hero} />
                      <div>
                        <p className="text-sm text-slate-400 font-semibold">{result.playerName}</p>
                        <p className="font-display text-2xl text-white font-bold tracking-wide">{result.hero.name}</p>
                        <p className="text-xs uppercase tracking-widest text-blue-400">{result.hero.role}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Red Results */}
                <div className="space-y-3">
                  {matchResults.red.map((result, i) => (
                    <motion.div 
                      key={`res-red-${i}`} 
                      initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}
                      className="bg-gradient-to-l from-red-900/40 to-transparent border border-red-500/20 rounded-xl p-3 flex items-center gap-4 flex-row-reverse text-right"
                    >
                      <HeroPortrait hero={result.hero} />
                      <div>
                        <p className="text-sm text-slate-400 font-semibold">{result.playerName}</p>
                        <p className="font-display text-2xl text-white font-bold tracking-wide">{result.hero.name}</p>
                        <p className="text-xs uppercase tracking-widest text-red-400">{result.hero.role}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </section>
      </main>
      
      {/* Global styles for custom scrollbar inserted via JSX */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
        .animate-spin-slow { animation: spin 4s linear infinite; }
      `}</style>
    </div>
  );
}