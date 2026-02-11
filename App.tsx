import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import MiningInterface from './components/MiningInterface';
import TaskPage from './components/TaskPage';
import FriendsPage from './components/FriendsPage';
import StorePage from './components/StorePage';
import WalletPage from './components/WalletPage';
import LeaderboardPage from './components/LeaderboardPage';
import { NavPage } from './types';

// AppContent handles conditional rendering based on current navigation page
const AppContent: React.FC = () => {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case NavPage.MINE:
        return <MiningInterface />;
      case NavPage.TASK:
        return <TaskPage />;
      case NavPage.FRIENDS:
        return <FriendsPage />;
      case NavPage.STORE:
        return <StorePage />;
      case NavPage.WALLET:
        return <WalletPage />;
      case NavPage.LEADERBOARD:
        return <LeaderboardPage />;
      default:
        return <MiningInterface />;
    }
  };

  return (
    <Layout>
      <div className="animate-in fade-in duration-500">
        {renderPage()}
      </div>
    </Layout>
  );
};

// Top level application component with provider
const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
