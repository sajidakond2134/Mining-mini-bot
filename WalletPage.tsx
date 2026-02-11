
import React from 'react';
import { useApp } from '../context/AppContext';
import { Wallet, ShieldCheck, ArrowUpRight, History, CreditCard, ExternalLink } from 'lucide-react';
import CubicCoin from './CubicCoin';

const WalletPage: React.FC = () => {
  const { stats, connectWallet, withdrawCoins } = useApp();

  const handleWithdraw = () => {
    if (!stats.isWalletConnected) {
      alert("Please connect your wallet first!");
      return;
    }
    if (stats.balance < 100000) {
      alert("Minimum withdrawal is 100,000 CC");
      return;
    }
    const amount = Math.floor(stats.balance);
    if (confirm(`Are you sure you want to withdraw ${amount.toLocaleString()} CC?`)) {
      withdrawCoins(amount);
    }
  };

  return (
    <div className="flex flex-col pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col items-center text-center mb-10">
        <div className={`w-20 h-20 rounded-[28px] flex items-center justify-center mb-6 transition-all duration-1000 ${
          stats.isWalletConnected 
          ? 'bg-lime-400/20 border border-lime-400/50 shadow-[0_0_40px_rgba(163,230,53,0.1)]' 
          : 'bg-white/5 border border-white/10'
        }`}>
          <Wallet className={`w-10 h-10 ${stats.isWalletConnected ? 'text-lime-400' : 'text-white/20'}`} />
        </div>
        <h1 className="text-3xl font-black mb-1 text-white tracking-tight">CRYPTO WALLET</h1>
        <p className="text-gray-500 text-sm font-medium">Safe and secure Cubic Coin transactions.</p>
      </div>

      {/* Balance Card */}
      <div className="bg-[#111] rounded-[40px] p-8 border border-white/10 mb-6 relative overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)] group">
        <div className="absolute -top-10 -right-10 p-12 opacity-[0.02] transition-transform group-hover:scale-110 group-hover:-rotate-12">
           <CreditCard className="w-48 h-48" />
        </div>
        <div className="relative z-10">
          <span className="text-gray-500 text-[10px] font-black uppercase tracking-[0.25em]">Available Balance</span>
          <div className="flex items-center gap-4 mt-3">
            <CubicCoin size="lg" animate />
            <span className="text-5xl font-black tracking-tighter text-white [font-variant-numeric:tabular-nums]">
              {stats.balance.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-8 text-lime-400 text-[9px] font-black bg-lime-400/5 w-fit px-4 py-1.5 rounded-full border border-lime-400/20 uppercase tracking-widest shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            TON NETWORK VERIFIED
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <div className="px-5 py-4 bg-white/5 rounded-[22px] border border-white/5">
           <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest block mb-1.5">Total Withdrawn</span>
           <div className="flex items-center gap-2">
              <span className="text-lg font-black text-white">{stats.totalWithdrawn.toLocaleString()}</span>
              <CubicCoin size="xs" className="opacity-40" />
           </div>
        </div>
        <div className="px-5 py-4 bg-white/5 rounded-[22px] border border-white/5">
           <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest block mb-1.5">Network Fee</span>
           <div className="flex items-center gap-2">
              <span className="text-lg font-black text-lime-400">0.0%</span>
              <span className="text-[8px] text-gray-600 font-bold">LTD TIME</span>
           </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4">
        <button 
          onClick={connectWallet}
          className={`w-full py-5 rounded-[24px] font-black flex items-center justify-center gap-3 transition-all duration-500 ${
            stats.isWalletConnected 
            ? 'bg-lime-400 text-black shadow-[0_12px_40px_rgba(132,204,22,0.3)]' 
            : 'bg-white text-black hover:scale-[1.01] active:scale-95'
          }`}
        >
          {stats.isWalletConnected ? (
            <>
              <ShieldCheck className="w-5 h-5" />
              WALLET CONNECTED
            </>
          ) : (
            <>
              <ExternalLink className="w-5 h-5" />
              CONNECT TON WALLET
            </>
          )}
        </button>

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={handleWithdraw}
            disabled={!stats.isWalletConnected || stats.balance < 100000}
            className={`py-5 rounded-[24px] font-black text-[10px] tracking-widest uppercase flex flex-col items-center gap-2 transition-all ${
              stats.isWalletConnected && stats.balance >= 100000
              ? 'bg-[#1a1a1a] text-white hover:bg-white/10 border border-white/10 active:scale-95'
              : 'bg-white/5 text-gray-600 cursor-not-allowed border border-white/5 opacity-40'
            }`}
          >
            <ArrowUpRight className="w-5 h-5 mb-0.5" />
            WITHDRAW
          </button>
          <button className="bg-white/5 border border-white/5 py-5 rounded-[24px] font-black text-[10px] tracking-widest uppercase flex flex-col items-center gap-2 opacity-20 cursor-not-allowed">
            <History className="w-5 h-5 mb-0.5" />
            HISTORY
          </button>
        </div>
      </div>

      <div className="mt-10 p-6 bg-white/[0.02] rounded-[32px] border border-white/5 text-center">
        <p className="text-gray-500 text-[10px] leading-relaxed font-bold uppercase tracking-wider">
          Assets secured by TON. Withdrawals processed <span className="text-lime-400">instantly</span> after verification.
        </p>
      </div>
    </div>
  );
};

export default WalletPage;
