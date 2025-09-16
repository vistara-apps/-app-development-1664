import React from 'react';
import { 
  TrendingUp, 
  Coins, 
  Image, 
  Users, 
  ArrowUp, 
  ArrowDown,
  Plus,
  Zap
} from 'lucide-react';
import StatsCard from './StatsCard';
import ActivityFeed from './ActivityFeed';
import QuickActions from './QuickActions';

const Dashboard = ({ setActiveView }) => {
  const stats = [
    {
      title: 'Total Tokens Created',
      value: '24',
      change: '+12%',
      trend: 'up',
      icon: Coins,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'NFT Collections',
      value: '8',
      change: '+25%',
      trend: 'up',
      icon: Image,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Total Holders',
      value: '1,247',
      change: '+8%',
      trend: 'up',
      icon: Users,
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Trading Volume',
      value: '$12,450',
      change: '-3%',
      trend: 'down',
      icon: TrendingUp,
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="glass-card rounded-lg p-6 neon-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold gradient-text mb-2">
              Welcome to TokenEase
            </h2>
            <p className="text-muted-foreground">
              Your Web3 Creation Studio: Mint, Distribute & Monetize Tokens Effortlessly
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary/20 to-blue-500/20 flex items-center justify-center">
              <Zap className="w-12 h-12 text-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <QuickActions setActiveView={setActiveView} />
        </div>

        {/* Activity Feed */}
        <div className="lg:col-span-2">
          <ActivityFeed />
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Token Performance</h3>
          <div className="h-48 flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Chart will appear here</p>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Holder Distribution</h3>
          <div className="h-48 flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Distribution chart will appear here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;