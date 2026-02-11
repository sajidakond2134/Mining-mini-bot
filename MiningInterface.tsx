
import React from 'react';
import { useApp } from '../context/AppContext';
import { MINING_SESSION_DURATION, DISPLAY_MINING_RATE, XP_BASE } from '../constants';
import { Zap, Settings, Sword } from 'lucide-react';
import PirateCharacter from './PirateCharacter';
import CubicCoin from './CubicCoin';

const MiningInterface: React.FC = () => {
  const { stats, startMining, stopMining, timeRemaining } = useApp();

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}h ${m.toString().padStart(2, '0')}m ${s.toString().padStart(2, '0')}s`;
  };

  const currentXP = stats.totalMined;
  const currentLevel = Math.floor(Math.sqrt(currentXP / XP_BASE)) + 1;
  const nextLevel = currentLevel + 1;
  
  const xpForCurrentLevel = Math.pow(currentLevel - 1, 2) * XP_BASE;
  const xpForNextLevel = Math.pow(nextLevel - 1, 2) * XP_BASE;
  const levelProgress = ((currentXP - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100;

  // Calculate session progress based on time remaining
  // In the reference image it shows 4,500/10,000. 
  // We'll calculate a proportional value based on our session duration.
  const sessionTotal = 10000;
  const sessionElapsed = MINING_SESSION_DURATION - timeRemaining;
  const sessionCurrent = stats.isMining 
    ? Math.floor((sessionElapsed / MINING_SESSION_DURATION) * sessionTotal)
    : 0;

  const handleAction = () => {
    if (stats.isMining) stopMining();
    else startMining();
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] text-white">
      {/* 1. Header Section */}
      <div className="flex justify-between items-center mt-2 mb-8">
        {/* Profile Info */}
        <div className="flex items-center gap-2 bg-[#1a1a1a]/40 p-1.5 pr-4 rounded-xl border border-white/5">
          <div className="w-12 h-12 bg-[#222] rounded-lg overflow-hidden border border-white/10">
            <img 
              src="https://cdn.dribbble.com/userupload/16683508/file/original-8f421f22158a367974ca174834ed3bab.jpg?resize=752x&vertical=center" 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-400">Blockblade</span>
            <div className="w-20 h-1 bg-white/10 rounded-full mt-0.5 overflow-hidden">
              <div className="h-full bg-cyan-400" style={{ width: `${levelProgress}%` }} />
            </div>
            <span className="text-[8px] text-gray-500 mt-1 uppercase font-bold tracking-tighter">
              Lv.{currentLevel} <span className="text-gray-600 mx-1">EXP</span> Lv.{nextLevel}
            </span>
          </div>
        </div>

        {/* Energy & Stats */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-[#1a1a1a]/40 px-3 py-2.5 rounded-xl border border-white/5">
            <Zap className="w-4 h-4 text-yellow-500 fill-yellow-500/20" />
            <span className="text-sm font-black">{stats.energy}</span>
          </div>
          <div className="flex items-center gap-3 bg-[#1a1a1a]/40 px-3 py-2.5 rounded-xl border border-white/5">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-gray-400">{stats.knives}</span>
              <Sword className="w-3.5 h-3.5 text-gray-500 -rotate-45" />
            </div>
            <Settings className="w-4 h-4 text-gray-500 cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>
      </div>

      {/* 2. Main Balance Section */}
      <div className="flex flex-col items-center justify-center mb-6">
        <div className="flex items-center gap-4">
           <CubicCoin size="md" className="opacity-80" />
           <span className="text-5xl font-bold tracking-tighter text-white/90">
             {Math.floor(stats.balance).toLocaleString()}
           </span>
        </div>
      </div>

      {/* 3. Character Section (40% height allocated) */}
      <div className="flex-1 flex flex-col items-center justify-center -my-4 relative">
        <PirateCharacter isMining={stats.isMining} />
      </div>

      {/* 4. Dashboard Footer Section */}
      <div className="mt-auto mb-4 space-y-4">
        <div className="flex items-center gap-4 bg-[#121212] p-4 rounded-2xl border border-white/5 shadow-2xl">
          {/* MINE Button Area */}
          <div className="flex flex-col items-center justify-center bg-[#1a1a1a] p-3 rounded-xl border border-white/5 w-24">
            <span className="text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest">MINE</span>
            <button 
              onClick={handleAction}
              className={`w-12 h-12 rounded-full transition-all duration-300 flex items-center justify-center shadow-lg active:scale-90 ${
                stats.isMining 
                ? 'bg-red-500 shadow-red-500/20 animate-pulse' 
                : 'bg-[#eab308] shadow-yellow-500/40 hover:scale-105'
              }`}
            >
              <div className="w-6 h-6 bg-white/20 rounded-full blur-[2px]" />
            </button>
            <span className="text-[8px] text-gray-600 mt-2 uppercase font-bold">click here</span>
          </div>

          {/* Progress & Time */}
          <div className="flex-1 flex flex-col justify-center gap-3">
             <div className="flex items-center justify-center bg-[#1a1a1a] py-3 px-4 rounded-xl border border-white/5">
                <span className="text-xl font-bold tracking-tighter text-gray-300">
                  {sessionCurrent.toLocaleString()}<span className="text-gray-600 mx-1">/</span>{sessionTotal.toLocaleString()}
                </span>
             </div>
             
             <div className="flex gap-1.5">
                {formatTime(timeRemaining || (stats.isMining ? 0 : MINING_SESSION_DURATION)).split(' ').map((chunk, i) => (
                  <div key={i} className="flex-1 bg-[#1a1a1a] py-2 px-1 rounded-lg border border-white/5 flex flex-col items-center">
                    <span className="text-sm font-bold text-gray-300 font-mono tracking-widest">{chunk}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Bottom Info Row */}
        <div className="flex justify-between items-center px-2">
          <div className="flex items-center gap-2 text-gray-400 bg-white/5 px-3 py-1.5 rounded-full">
            <CubicCoin size="xs" className="opacity-50" />
            <span className="text-[10px] font-bold tracking-tight">
              {DISPLAY_MINING_RATE.toLocaleString()}<span className="text-gray-600 ml-1 font-medium">/hr</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-yellow-500 bg-yellow-500/5 px-3 py-1.5 rounded-full">
            <Zap className="w-3 h-3 fill-yellow-500/20" />
            <span className="text-[10px] font-black">{stats.energy}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiningInterface;
