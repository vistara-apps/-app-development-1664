import React from 'react';
import { 
  LayoutDashboard, 
  Coins, 
  Image, 
  Users, 
  BarChart3, 
  Wallet, 
  Shield,
  ChevronRight
} from 'lucide-react';

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tokens', label: 'Create Tokens', icon: Coins },
  { id: 'nfts', label: 'Create NFTs', icon: Image },
  { id: 'holders', label: 'Token Holders', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'wallet', label: 'Wallet', icon: Wallet },
  { id: 'security', label: 'Security', icon: Shield },
];

const Sidebar = ({ activeView, setActiveView }) => {
  return (
    <aside className="w-64 glass-card border-r border-border p-4">
      <nav className="space-y-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-primary/20 text-primary neon-border' 
                  : 'hover:bg-accent text-muted-foreground hover:text-foreground'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4" />}
            </button>
          );
        })}
      </nav>
      
      <div className="mt-8 p-4 glass-card rounded-lg neon-border">
        <h3 className="text-sm font-semibold mb-2 gradient-text">Pro Tip</h3>
        <p className="text-xs text-muted-foreground">
          Create your first token to unlock advanced features and analytics.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;