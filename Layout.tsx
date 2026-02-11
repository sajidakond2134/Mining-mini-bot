
import React from 'react';
import { useApp } from '../context/AppContext';
import { NavPage } from '../types';
import { 
  ShoppingBag, 
  CheckSquare, 
  Pickaxe, 
  Users, 
  Wallet
} from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentPage, setPage } = useApp();

  const navItems = [
    { id: NavPage.STORE, label: 'STORE', icon: ShoppingBag },
    { id: NavPage.TASK, label: 'TASK', icon: CheckSquare },
    { id: NavPage.MINE, label: 'MINE', icon: Pickaxe },
    { id: NavPage.FRIENDS, label: 'FRIENDS', icon: Users },
    { id: NavPage.WALLET, label: 'WALLET', icon: Wallet },
  ];

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto relative select-none bg-[#0a0a0a] overflow-hidden">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-28 px-6 pt-4">
        {children}
      </main>

      {/* Bottom Navigation - Premium Glassmorphism */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#0d0d0d]/90 backdrop-blur-xl border-t border-white/5 pb-8 pt-3 z-50">
        <div className="max-w-md mx-auto flex justify-around items-center px-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`flex flex-col items-center gap-1.5 min-w-[64px] transition-all duration-300 ${
                currentPage === item.id ? 'text-lime-400 scale-110' : 'text-gray-600 hover:text-gray-400'
              }`}
            >
              <div className={`p-2 rounded-xl transition-colors duration-300 ${currentPage === item.id ? 'bg-lime-400/10' : 'bg-transparent'}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className="text-[9px] font-black uppercase tracking-tighter">{item.label}</span>
              {currentPage === item.id && (
                <div className="w-5 h-0.5 bg-lime-400 rounded-full shadow-[0_0_10px_#a3e635]" />
              )}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
