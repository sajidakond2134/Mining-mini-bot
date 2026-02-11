
import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, Youtube, Twitter, Send, Globe, ChevronRight } from 'lucide-react';
import CubicCoin from './CubicCoin';

// Main task management page for Cubic Crew
export default function TaskPage() {
  const { stats, startTask, claimTask } = useApp();

  const tasks = [
    { id: 't1', title: 'Join Telegram Channel', reward: 50000, icon: Send, color: 'bg-blue-500' },
    { id: 't2', title: 'Follow on X (Twitter)', reward: 30000, icon: Twitter, color: 'bg-sky-400' },
    { id: 't3', title: 'Watch Daily Video', reward: 25000, icon: Youtube, color: 'bg-red-500' },
    { id: 't4', title: 'Visit Our Website', reward: 15000, icon: Globe, color: 'bg-green-500' },
    { id: 't5', title: 'Retweet Pinned Post', reward: 40000, icon: Twitter, color: 'bg-sky-400' },
  ];

  return (
    <div className="flex flex-col pt-4 pb-20">
      <div className="mb-6">
        <h1 className="text-3xl font-black mb-1 text-white">TASKS</h1>
        <p className="text-gray-500 text-sm font-medium">Complete actions to earn Cubic Coins.</p>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => {
          const isCompleted = stats.completedTaskIds.includes(task.id);
          const isClaimed = stats.claimedTaskIds.includes(task.id);

          return (
            <div 
              key={task.id}
              className={`bg-[#111] rounded-2xl p-4 flex items-center justify-between border transition-all duration-300 ${
                isClaimed ? 'border-green-500/20 opacity-60' : 'border-white/5 hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`${isClaimed ? 'bg-gray-800' : task.color} p-2.5 rounded-xl shadow-lg transition-colors`}>
                  <task.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className={`font-bold text-sm ${isClaimed ? 'text-gray-500 line-through' : 'text-white'}`}>
                    {task.title}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <CubicCoin size="xs" />
                    <span className={`text-xs font-black ${isClaimed ? 'text-gray-600' : 'text-lime-400'}`}>
                      +{task.reward.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {isClaimed ? (
                <div className="bg-green-500/10 p-2 rounded-full border border-green-500/20">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                </div>
              ) : isCompleted ? (
                <button 
                  onClick={() => claimTask(task.id, task.reward)}
                  className="bg-lime-400 text-black px-4 py-2 rounded-xl text-xs font-black transition-all hover:scale-105 active:scale-95 shadow-[0_4px_15px_rgba(163,230,53,0.3)]"
                >
                  CLAIM
                </button>
              ) : (
                <button 
                  onClick={() => startTask(task.id)}
                  className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl text-xs font-bold transition-all border border-white/5 flex items-center gap-1 group"
                >
                  GO
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
