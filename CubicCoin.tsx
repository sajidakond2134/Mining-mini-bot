
import React from 'react';

interface CubicCoinProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  animate?: boolean;
}

const CubicCoin: React.FC<CubicCoinProps> = ({ size = 'md', className = '', animate = false }) => {
  const sizeClasses = {
    xs: 'w-3.5 h-3.5 text-[8px]',
    sm: 'w-5 h-5 text-[10px]',
    md: 'w-8 h-8 text-[14px]',
    lg: 'w-12 h-12 text-[20px]',
    xl: 'w-20 h-20 text-[32px]',
  };

  return (
    <div className={`relative flex-shrink-0 ${sizeClasses[size]} ${className} ${animate ? 'animate-coin-spin' : ''}`}>
      {/* 3D Coin Body */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-lime-600 via-lime-400 to-yellow-300 shadow-[0_4px_10px_rgba(132,204,22,0.4),inset_0_-2px_4px_rgba(0,0,0,0.3),inset_0_2px_4px_rgba(255,255,255,0.4)] border border-lime-500/50" />
      
      {/* Inner Ring */}
      <div className="absolute inset-[15%] rounded-full border border-black/10 bg-black/5" />
      
      {/* Center Symbol */}
      <div className="absolute inset-0 flex items-center justify-center font-black text-white drop-shadow-sm select-none">
        C
      </div>

      {/* Surface Shimmer */}
      <div className="absolute inset-0 rounded-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-coin-shimmer" />
      </div>

      <style>{`
        @keyframes coin-shimmer {
          0% { transform: translateX(-150%) skewX(-15deg); }
          20%, 100% { transform: translateX(150%) skewX(-15deg); }
        }
        @keyframes coin-spin {
          0%, 100% { transform: rotateY(0deg); }
          50% { transform: rotateY(20deg); }
        }
        .animate-coin-shimmer {
          animation: coin-shimmer 4s infinite linear;
        }
        .animate-coin-spin {
          animation: coin-spin 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default CubicCoin;
