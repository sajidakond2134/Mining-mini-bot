
import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Sword, Sparkles } from 'lucide-react';
import { PRICES } from '../constants';
import CubicCoin from './CubicCoin';

const StorePage: React.FC = () => {
  const { buyEnergy, buyKnife, stats } = useApp();

  const items = [
    { 
      name: 'Energy Shield', 
      desc: 'Refill 1 energy for an extra mining session.',
      price: PRICES.ENERGY_REFILL, 
      icon: Shield, 
      color: 'text-blue-400', 
      action: buyEnergy,
      id: 'shield'
    },
    { 
      name: 'Titanium Pick', 
      desc: 'Permanent boost to mining efficiency (Coming Soon).',
      price: PRICES.KNIFE_REFILL, 
      icon: Sword, 
      color: 'text-lime-400', 
      action: buyKnife,
      id: 'knife'
    },
  ];

  return (
    <div className="flex flex-col pt-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white">MARKET</h1>
          <p className="text-gray-500 text-sm font-medium">Equip your crew for success.</p>
        </div>
        <div className="bg-white/5 px-4 py-2.5 rounded-[20px] border border-white/10 backdrop-blur-md shadow-xl">
           <div className="flex items-center gap-2.5">
             <CubicCoin size="sm" animate />
             <span className="text-lime-400 font-black tracking-tight">{stats.balance.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-[#111] p-6 rounded-[32px] border border-white/5 relative overflow-hidden group hover:border-white/20 transition-all duration-500">
            <div className={`absolute -top-4 -right-4 p-8 opacity-5 transition-transform group-hover:scale-125 group-hover:rotate-12`}>
              <item.icon className="w-40 h-40" />
            </div>
            
            <div className="flex flex-col gap-5 relative z-10">
              <div className="flex items-center gap-4">
                 <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <item.icon className={`w-8 h-8 ${item.color}`} />
                 </div>
                 <div className="flex-1">
                    <h3 className="font-bold text-lg text-white">{item.name}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                 </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                 <div className="flex items-center gap-2 font-black text-xl text-white">
                    <span className="tracking-tighter">{item.price.toLocaleString()}</span>
                    <CubicCoin size="xs" />
                 </div>
                 <button 
                   onClick={item.action}
                   disabled={stats.balance < item.price}
                   className={`px-8 py-3.5 rounded-2xl font-black text-xs transition-all border backdrop-blur-md shadow-lg ${
                     stats.balance >= item.price 
                     ? 'bg-lime-400 border-lime-500 text-black hover:scale-105 active:scale-95 shadow-lime-400/20' 
                     : 'bg-white/5 text-gray-600 cursor-not-allowed border-white/5'
                   }`}
                 >
                   PURCHASE
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gradient-to-br from-[#111] to-[#0a0a0a] p-8 rounded-[32px] border border-white/10 flex flex-col items-center text-center gap-5 shadow-2xl">
         <div className="relative">
           <Sparkles className="w-12 h-12 text-lime-400 animate-pulse" />
           <div className="absolute inset-0 bg-lime-400/20 blur-xl animate-pulse" />
         </div>
         <div>
            <h4 className="font-black text-xl text-white tracking-tight uppercase">Legendary Gear</h4>
            <p className="text-gray-500 text-xs px-4 mt-1 leading-relaxed">Connect your TON wallet to participate in limited-time NFT drops and exclusive mining boosters.</p>
         </div>
         <button className="w-full bg-white/5 border border-white/10 text-gray-400 py-4 rounded-2xl font-black text-xs tracking-widest hover:text-white transition-colors">
           ANNOUNCEMENT SOON
         </button>
      </div>
    </div>
  );
};

export default StorePage;
