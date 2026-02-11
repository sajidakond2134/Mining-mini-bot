
import React from 'react';
import { Trophy, Medal } from 'lucide-react';
import CubicCoin from './CubicCoin';

const LeaderboardPage: React.FC = () => {
  const leaders = [
    { name: 'CubicTitan', score: 2450000, rank: 1, avatar: 't1' },
    { name: 'PirateLord', score: 1820000, rank: 2, avatar: 't2' },
    { name: 'GoldDigger', score: 1250000, rank: 3, avatar: 't3' },
    { name: 'Oxxmi', score: 1100000, rank: 4, avatar: 't4' },
    { name: 'BlockMaster', score: 980000, rank: 5, avatar: 't5' },
    { name: 'CryptoDave', score: 850000, rank: 6, avatar: 't6' },
  ];

  return (
    <div className="flex flex-col pt-4 pb-12">
      <div className="flex flex-col items-center mb-10 text-center">
        <div className="relative mb-6">
          <div className="w-20 h-20 bg-lime-400/20 rounded-[28px] flex items-center justify-center border border-lime-400/30 shadow-[0_0_30px_rgba(163,230,53,0.1)]">
             <Trophy className="w-10 h-10 text-lime-400" />
          </div>
          <div className="absolute -top-2 -right-2 bg-yellow-400 text-black text-[10px] font-black px-2 py-0.5 rounded-full border border-black">GLOBAL</div>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">HALL OF FAME</h1>
        <p className="text-gray-500 text-sm font-medium mt-1">Join the elite rank of pirate miners.</p>
      </div>

      <div className="space-y-3.5">
        {leaders.map((leader) => (
          <div 
            key={leader.rank}
            className={`flex items-center justify-between p-4.5 rounded-[24px] border transition-all duration-300 ${
              leader.rank === 4 ? 'bg-lime-400/10 border-lime-400/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)] scale-[1.03]' : 'bg-[#111] border-white/5 hover:border-white/10'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-8 flex justify-center">
                {leader.rank <= 3 ? (
                  <Medal className={`w-6 h-6 ${
                    leader.rank === 1 ? 'text-yellow-400' : 
                    leader.rank === 2 ? 'text-gray-300' : 
                    'text-orange-500'
                  }`} />
                ) : <span className="text-xs font-black text-gray-500">#{leader.rank}</span>}
              </div>
              <div className="relative">
                <img src={`https://picsum.photos/seed/${leader.avatar}/100/100`} alt="user" className="w-11 h-11 rounded-2xl object-cover border border-white/5" />
                {leader.rank <= 3 && (
                  <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full border border-black flex items-center justify-center text-[8px] font-black ${
                    leader.rank === 1 ? 'bg-yellow-400' : 'bg-gray-400'
                  }`}>
                    ★
                  </div>
                )}
              </div>
              <div className="flex flex-col">
                <span className={`font-bold text-sm ${leader.rank === 4 ? 'text-lime-400' : 'text-white'}`}>{leader.name}</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Level 12 Elite</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full border border-white/5">
               <span className="text-sm font-black tracking-tight text-white">{leader.score.toLocaleString()}</span>
               <CubicCoin size="xs" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-gradient-to-r from-lime-400/10 to-transparent rounded-[28px] border border-lime-400/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Trophy className="w-24 h-24" />
        </div>
        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-3">Your Current Standing</p>
        <div className="flex items-end justify-between">
           <div className="flex flex-col">
              <span className="text-3xl font-black text-lime-400 tracking-tighter">#24,812</span>
              <span className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">TOP 15% WORLDWIDE</span>
           </div>
           <button className="text-[10px] font-black text-white bg-white/5 px-4 py-2 rounded-xl border border-white/10 hover:bg-white/10 transition-all uppercase tracking-widest">
             Share Rank
           </button>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
