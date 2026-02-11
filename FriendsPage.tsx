
import React from 'react';
import { useApp } from '../context/AppContext';
import { Copy, Share2 } from 'lucide-react';
import CubicCoin from './CubicCoin';

const FriendsPage: React.FC = () => {
  const { stats } = useApp();

  const friends = [
    { name: 'Oxxmi', earned: 8000, avatar: '1' },
    { name: 'BitLord', earned: 12500, avatar: '2' },
    { name: 'CubicKing', earned: 6200, avatar: '3' },
    { name: 'Satoshi_X', earned: 5300, avatar: '4' },
  ];

  return (
    <div className="flex flex-col pt-4">
      <div className="flex flex-col items-center mb-10 text-center">
        <span className="text-gray-500 text-xs font-black uppercase tracking-widest mb-3">Your Earnings</span>
        <div className="flex items-center gap-4">
          <CubicCoin size="lg" animate />
          <span className="text-5xl font-black tracking-tighter">{stats.balance.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
        </div>
        <h2 className="mt-8 text-xl font-bold max-w-[200px] text-white">Grow your Pirate Crew!</h2>
        <p className="text-gray-500 text-sm mt-1 px-4">Earn a <span className="text-lime-400 font-bold">10% commission</span> from all coins mined by your recruits.</p>
      </div>

      <div className="space-y-6">
        <div className="flex flex-col gap-3">
          <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Your Referral Link:</label>
          <div className="flex gap-2">
            <div className="flex-1 bg-[#111] p-3.5 rounded-2xl border border-white/5 text-gray-400 text-xs truncate font-mono">
              http://t.me/cubiccrew_bot?start=user_{Math.floor(Math.random() * 10000)}
            </div>
            <button className="bg-white/10 p-3.5 rounded-2xl hover:bg-white/20 transition-all active:scale-90">
              <Copy className="w-5 h-5 text-lime-400" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center px-1">
             <span className="text-sm font-bold text-gray-300">Crew Earnings:</span>
             <div className="flex items-center gap-2">
               <CubicCoin size="xs" />
               <span className="text-lime-400 font-black">{stats.referralEarnings.toLocaleString()}</span>
             </div>
          </div>

          <div className="space-y-2.5">
            {friends.map((friend, i) => (
              <div key={i} className="flex items-center justify-between bg-[#111] p-3.5 rounded-2xl border border-white/5 hover:border-white/10 transition-all">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={`https://picsum.photos/seed/friend${i}/100/100`} className="w-10 h-10 rounded-xl bg-gray-800 border border-white/10" alt="avatar" />
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-lime-500 rounded-full border-2 border-black" />
                  </div>
                  <span className="text-sm font-bold text-white">{friend.name}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 font-bold bg-white/5 px-3 py-1 rounded-full">
                   <CubicCoin size="xs" className="opacity-70" />
                   <span className="text-xs tracking-tight">{friend.earned.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="w-full bg-lime-400 text-black py-4.5 rounded-[24px] font-black flex items-center justify-center gap-2 shadow-[0_12px_30px_rgba(132,204,22,0.3)] hover:scale-[1.02] active:scale-95 transition-all mt-4">
          <Share2 className="w-5 h-5" />
          INVITE CREW MEMBERS
        </button>
      </div>
    </div>
  );
};

export default FriendsPage;
