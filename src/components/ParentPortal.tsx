import { useState } from 'react';
import { ParentLogin } from './parent/ParentLogin';
import { ParentDashboard } from './parent/ParentDashboard';
import { ParentNotifications } from './parent/ParentNotifications';
import { ContactAdmin } from './parent/ContactAdmin';
import { Home, Bell, MessageSquare, LogOut } from 'lucide-react';

type ParentScreen = 'login' | 'dashboard' | 'notifications' | 'contact';

export function ParentPortal() {
  const [currentScreen, setCurrentScreen] = useState<ParentScreen>('login');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'notifications' | 'contact'>('dashboard');

  if (currentScreen === 'login') {
    return <ParentLogin onLogin={() => setCurrentScreen('dashboard')} />;
  }

  const renderScreen = () => {
    switch (activeTab) {
      case 'dashboard':
        return <ParentDashboard />;
      case 'notifications':
        return <ParentNotifications />;
      case 'contact':
        return <ContactAdmin />;
      default:
        return <ParentDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white pb-20">
      {/* Main Content */}
      <div className="max-w-4xl mx-auto">
        {renderScreen()}
      </div>

      {/* Bottom Navigation (Mobile) / Top Tabs (Desktop) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg md:top-0 md:bottom-auto md:border-b md:border-t-0">
        <div className="max-w-4xl mx-auto flex justify-around items-center py-3">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col md:flex-row items-center gap-1 md:gap-2 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'dashboard' ? 'text-green-600' : 'text-gray-500'
            }`}
          >
            <Home className="size-6 md:size-5" />
            <span className="text-xs md:text-sm">Dashboard</span>
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`flex flex-col md:flex-row items-center gap-1 md:gap-2 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'notifications' ? 'text-green-600' : 'text-gray-500'
            }`}
          >
            <Bell className="size-6 md:size-5" />
            <span className="text-xs md:text-sm">Alerts</span>
          </button>
          <button
            onClick={() => setActiveTab('contact')}
            className={`flex flex-col md:flex-row items-center gap-1 md:gap-2 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'contact' ? 'text-green-600' : 'text-gray-500'
            }`}
          >
            <MessageSquare className="size-6 md:size-5" />
            <span className="text-xs md:text-sm">Contact</span>
          </button>
          <button
            onClick={() => setCurrentScreen('login')}
            className="flex flex-col md:flex-row items-center gap-1 md:gap-2 px-4 py-2 rounded-lg text-gray-500 hover:text-red-600 transition-colors"
          >
            <LogOut className="size-6 md:size-5" />
            <span className="text-xs md:text-sm">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
