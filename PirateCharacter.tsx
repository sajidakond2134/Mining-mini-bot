
import React from 'react';

interface PirateCharacterProps {
  isMining: boolean;
}

const PirateCharacter: React.FC<PirateCharacterProps> = ({ isMining }) => {
  return (
    <div className="relative w-full h-[40vh] flex items-center justify-center overflow-visible select-none pointer-events-none">
      
      {/* Dynamic Ambient Glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={`absolute w-64 h-64 bg-yellow-500/5 blur-[80px] rounded-full transition-all duration-1000 ${isMining ? 'opacity-100 scale-150' : 'opacity-40 scale-100'}`} />
      </div>

      {/* Main Character Image */}
      <div className={`relative z-10 h-full flex items-center justify-center transition-all duration-500 ${isMining ? 'scale-105' : 'scale-100'}`}>
        <img 
          src="https://cdn.dribbble.com/userupload/16683508/file/original-8f421f22158a367974ca174834ed3bab.jpg?resize=752x&vertical=center" 
          alt="Cubic Pirate" 
          className={`h-full w-auto object-contain transition-all duration-500 ${
            isMining 
              ? 'animate-mining-vibe drop-shadow-[0_0_30px_rgba(234,179,8,0.3)]' 
              : 'brightness-90 opacity-95'
          }`}
          style={{ mixBlendMode: 'normal' }}
        />
      </div>

      {/* Floor Shadow */}
      <div className="absolute bottom-[5%] w-40 h-8 flex items-center justify-center">
        <div className={`w-full h-full bg-black/60 rounded-[50%] blur-xl transition-all duration-500 ${isMining ? 'scale-125 opacity-100' : 'scale-100 opacity-60'}`} />
      </div>

      <style>{`
        @keyframes mining-vibe {
          0%, 100% { transform: scale(1) translateY(0); }
          25% { transform: scale(1.01, 0.99) translateY(2px); }
          50% { transform: scale(0.99, 1.01) translateY(-3px); }
          75% { transform: scale(1.01, 0.99) translateY(1px); }
        }

        .animate-mining-vibe {
          animation: mining-vibe 0.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default PirateCharacter;
