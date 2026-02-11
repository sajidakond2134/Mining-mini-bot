export enum NavPage {
  STORE = 'STORE',
  TASK = 'TASK',
  MINE = 'MINE',
  FRIENDS = 'FRIENDS',
  WALLET = 'WALLET',
  LEADERBOARD = 'LEADERBOARD'
}

export interface UserStats {
  balance: number;
  energy: number;
  knives: number;
  miningSessionStartTime: number | null;
  isMining: boolean;
  totalMined: number;
  totalWithdrawn: number;
  referralEarnings: number;
  isWalletConnected: boolean;
  completedTaskIds: string[];
  claimedTaskIds: string[];
}

export interface Task {
  id: string;
  title: string;
  reward: number;
  completed: boolean;
  icon: string;
}

export interface Friend {
  id: string;
  name: string;
  earned: number;
}