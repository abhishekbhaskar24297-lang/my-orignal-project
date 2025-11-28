import React, { useState } from 'react';
import { Login } from './components/Login';
import { UserDashboard } from './components/UserDashboard';
import { OwnerDashboard } from './components/OwnerDashboard';
import { Shop } from './types';
import { MOCK_SHOPS } from './constants';

function App() {
  const [currentView, setCurrentView] = useState<'login' | 'user-dash' | 'owner-dash'>('login');
  const [shops, setShops] = useState<Shop[]>(MOCK_SHOPS);
  const [currentShopId, setCurrentShopId] = useState<string | null>(null);

  const handleUserLogin = () => {
    setCurrentView('user-dash');
  };

  const handleOwnerLogin = (shopId?: string) => {
    // If an ID is passed, use it. Otherwise, default to the first shop for demo purposes.
    const idToUse = shopId || shops[0].id;
    setCurrentShopId(idToUse);
    setCurrentView('owner-dash');
  };

  const handleRegisterShop = (newShop: Shop) => {
    setShops(prev => [...prev, newShop]);
    setCurrentShopId(newShop.id);
    setCurrentView('owner-dash');
  };

  const handleUpdateShop = (updatedShop: Shop) => {
    setShops(prev => prev.map(s => s.id === updatedShop.id ? updatedShop : s));
  };

  const handleLogout = () => {
    setCurrentView('login');
    setCurrentShopId(null);
  };

  const currentShop = shops.find(s => s.id === currentShopId) || null;

  return (
    <div className="antialiased text-gray-900">
      {currentView === 'login' && (
        <Login 
          onUserLogin={handleUserLogin} 
          onOwnerLogin={handleOwnerLogin}
          onRegisterShop={handleRegisterShop}
          shops={shops}
        />
      )}
      {currentView === 'user-dash' && (
        <UserDashboard 
          onLogout={handleLogout} 
          shops={shops} 
        />
      )}
      {currentView === 'owner-dash' && (
        <OwnerDashboard 
          onLogout={handleLogout} 
          shop={currentShop} 
          onUpdateShop={handleUpdateShop}
        />
      )}
    </div>
  );
}

export default App;