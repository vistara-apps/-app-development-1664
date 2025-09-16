import React from 'react';
import { Plus, Coins, Image, Shield } from 'lucide-react';

const QuickActions = ({ setActiveView }) => {
  const actions = [
    {
      title: 'Create Token',
      description: 'Launch your custom fungible token',
      icon: Coins,
      action: () => setActiveView('tokens'),
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Create NFT Collection',
      description: 'Mint unique digital collectibles',
      icon: Image,
      action: () => setActiveView('nfts'),
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Token Gating',
      description: 'Set up exclusive access controls',
      icon: Shield,
      action: () => setActiveView('gating'),
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="glass-card rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4 gradient-text">Quick Actions</h3>
      <div className="space-y-4">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={action.action}
              className="w-full p-4 rounded-lg bg-gradient-to-r from-accent/50 to-accent/30 hover:from-accent/70 hover:to-accent/50 transition-all duration-300 text-left group"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${action.gradient} bg-opacity-20`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium group-hover:text-primary transition-colors">
                    {action.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {action.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;