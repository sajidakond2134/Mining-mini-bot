import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserStats, NavPage } from '../types';
import { MINING_SESSION_DURATION, INITIAL_STATS, DISPLAY_MINING_RATE } from '../constants';

interface AppContextType {
  stats: UserStats;
  currentPage: NavPage;
  setPage: (page: NavPage) => void;
  startMining: () => void;
  stopMining: () => void;
  connectWallet: () => void;
  buyEnergy: () => void;
  buyKnife: () => void;
  startTask: (taskId: string) => void;
  claimTask: (taskId: string, reward: number) => void;
  withdrawCoins: (amount: number) => void;
  timeRemaining: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<NavPage>(NavPage.MINE);
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('cubic_crew_stats');
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        completedTaskIds: parsed.completedTaskIds || [],
        claimedTaskIds: parsed.claimedTaskIds || [],
        totalWithdrawn: parsed.totalWithdrawn || 0
      };
    }
    return {
      balance: 0,
      energy: INITIAL_STATS.DAILY_ENERGY,
      knives: INITIAL_STATS.DAILY_KNIVES,
      miningSessionStartTime: null,
      isMining: false,
      totalMined: 0,
      totalWithdrawn: 0,
      referralEarnings: 0,
      isWalletConnected: false,
      completedTaskIds: [],
      claimedTaskIds: []
    };
  });

  const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    localStorage.setItem('cubic_crew_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    let interval: number;
    if (stats.isMining && stats.miningSessionStartTime) {
      interval = window.setInterval(() => {
        const now = Date.now();
        const elapsed = Math.floor((now - stats.miningSessionStartTime!) / 1000);
        const remaining = Math.max(0, MINING_SESSION_DURATION - elapsed);
        
        setTimeRemaining(remaining);

        if (remaining <= 0) {
          stopMining();
        } else {
          // Add earnings per second
          const increment = (DISPLAY_MINING_RATE / 3600); 
          setStats(prev => ({
            ...prev,
            balance: prev.balance + increment,
            totalMined: prev.totalMined + increment
          }));
        }
      }, 1000);
    } else {
      setTimeRemaining(0);
    }
    return () => clearInterval(interval);
  }, [stats.isMining, stats.miningSessionStartTime]);

  const startMining = useCallback(() => {
    if (stats.energy <= 0) {
      alert("No energy! Buy more in the store.");
      return;
    }
    setStats(prev => ({
      ...prev,
      isMining: true,
      miningSessionStartTime: Date.now(),
      energy: Math.max(0, prev.energy - 1)
    }));
  }, [stats.energy]);

  const stopMining = useCallback(() => {
    setStats(prev => ({
      ...prev,
      isMining: false,
      miningSessionStartTime: null
    }));
  }, []);

  const connectWallet = useCallback(() => {
    setStats(prev => ({ ...prev, isWalletConnected: true }));
  }, []);

  const buyEnergy = useCallback(() => {
    const cost = 5000;
    if (stats.balance >= cost) {
      setStats(prev => ({ ...prev, balance: prev.balance - cost, energy: prev.energy + 1 }));
    }
  }, [stats.balance]);

  const buyKnife = useCallback(() => {
    const cost = 8000;
    if (stats.balance >= cost) {
      setStats(prev => ({ ...prev, balance: prev.balance - cost, knives: prev.knives + 1 }));
    }
  }, [stats.balance]);

  const startTask = useCallback((taskId: string) => {
    setStats(prev => {
      if (prev.completedTaskIds.includes(taskId)) return prev;
      return {
        ...prev,
        completedTaskIds: [...prev.completedTaskIds, taskId]
      };
    });
  }, []);

  const claimTask = useCallback((taskId: string, reward: number) => {
    setStats(prev => {
      if (prev.claimedTaskIds.includes(taskId)) return prev;
      return {
        ...prev,
        balance: prev.balance + reward,
        claimedTaskIds: [...prev.claimedTaskIds, taskId]
      };
    });
  }, []);

  const withdrawCoins = useCallback((amount: number) => {
    setStats(prev => {
      if (prev.balance < amount) {
        alert("Insufficient balance!");
        return prev;
      }
      return {
        ...prev,
        balance: prev.balance - amount,
        totalWithdrawn: prev.totalWithdrawn + amount
      };
    });
  }, []);

  const setPage = (page: NavPage) => setCurrentPage(page);

  return (
    <AppContext.Provider value={{
      stats,
      currentPage,
      setPage,
      startMining,
      stopMining,
      connectWallet,
      buyEnergy,
      buyKnife,
      startTask,
      claimTask,
      withdrawCoins,
      timeRemaining
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};