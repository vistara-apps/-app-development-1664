import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell, Search, Settings } from 'lucide-react';

const Header = () => {
  return (
    <header className="glass-card border-b border-border p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-semibold gradient-text">TokenEase</h1>
          <div className="hidden md:flex items-center space-x-2 bg-input rounded-lg px-3 py-2 min-w-[300px]">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tokens, collections..."
              className="bg-transparent border-none outline-none text-sm flex-1 text-foreground"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-lg hover:bg-accent transition-colors">
            <Bell className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="p-2 rounded-lg hover:bg-accent transition-colors">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;