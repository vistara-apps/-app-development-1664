import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import TokenCreator from './components/TokenCreator';
import NFTCreator from './components/NFTCreator';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen">
        <Sidebar activeView={activeView} setActiveView={setActiveView} />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 overflow-auto p-6">
            {activeView === 'dashboard' && <Dashboard setActiveView={setActiveView} />}
            {activeView === 'tokens' && <TokenCreator />}
            {activeView === 'nfts' && <NFTCreator />}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;