import React from 'react';
import { Clock, Coins, Image, Users, ExternalLink } from 'lucide-react';

const ActivityFeed = () => {
  const activities = [
    {
      id: 1,
      type: 'token_created',
      title: 'Created "CREATOR" Token',
      description: 'Successfully deployed ERC-20 token with 1M supply',
      timestamp: '2 hours ago',
      icon: Coins,
      color: 'text-blue-500'
    },
    {
      id: 2,
      type: 'nft_minted',
      title: 'Minted "Digital Art #001"',
      description: 'NFT added to "Abstract Collection"',
      timestamp: '5 hours ago',
      icon: Image,
      color: 'text-purple-500'
    },
    {
      id: 3,
      type: 'holder_joined',
      title: 'New Token Holder',
      description: '0x1234...5678 acquired 1000 CREATOR tokens',
      timestamp: '1 day ago',
      icon: Users,
      color: 'text-green-500'
    },
    {
      id: 4,
      type: 'token_transfer',
      title: 'Token Transfer',
      description: '500 CREATOR tokens transferred',
      timestamp: '2 days ago',
      icon: ExternalLink,
      color: 'text-orange-500'
    }
  ];

  return (
    <div className="glass-card rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold gradient-text">Recent Activity</h3>
        <button className="text-sm text-primary hover:underline">View All</button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-accent/20 transition-colors">
              <div className={`p-2 rounded-lg bg-gradient-to-r from-accent to-accent/50`}>
                <Icon className={`w-4 h-4 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm">{activity.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {activity.description}
                </p>
                <div className="flex items-center mt-2 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3 mr-1" />
                  {activity.timestamp}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActivityFeed;