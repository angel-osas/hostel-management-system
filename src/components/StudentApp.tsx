import { useState } from 'react';
import { SplashScreen } from './student/SplashScreen';
import { StudentLogin } from './student/StudentLogin';
import { ProfileSetup } from './student/ProfileSetup';
import { GeofenceSetup } from './student/GeofenceSetup';
import { CheckInScreen } from './student/CheckInScreen';
import { AttendanceHistory } from './student/AttendanceHistory';
import { NotificationsScreen } from './student/NotificationsScreen';
import { SettingsScreen } from './student/SettingsScreen';
import { Home, History, Bell, Settings } from 'lucide-react';

type StudentScreen = 'splash' | 'login' | 'profile-setup' | 'geofence-setup' | 'check-in' | 'history' | 'notifications' | 'settings';

export function StudentApp() {
  const [currentScreen, setCurrentScreen] = useState<StudentScreen>('splash');
  const [activeTab, setActiveTab] = useState<'home' | 'history' | 'notifications' | 'settings'>('home');

  // Show splash for 3 seconds then go to login
  if (currentScreen === 'splash') {
    return <SplashScreen onComplete={() => setCurrentScreen('login')} />;
  }

  if (currentScreen === 'login') {
    return <StudentLogin onLogin={() => setCurrentScreen('profile-setup')} />;
  }

  if (currentScreen === 'profile-setup') {
    return <ProfileSetup onComplete={() => setCurrentScreen('geofence-setup')} />;
  }

  if (currentScreen === 'geofence-setup') {
    return <GeofenceSetup onComplete={() => setCurrentScreen('check-in')} />;
  }

  // Main app with bottom navigation
  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <CheckInScreen />;
      case 'history':
        return <AttendanceHistory />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'settings':
        return <SettingsScreen onLogout={() => setCurrentScreen('login')} />;
      default:
        return <CheckInScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white pb-20">
      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {renderScreen()}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-md mx-auto flex justify-around items-center py-3">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'home' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <Home className="size-6" />
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'history' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <History className="size-6" />
            <span className="text-xs">History</span>
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'notifications' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <Bell className="size-6" />
            <span className="text-xs">Alerts</span>
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'settings' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <Settings className="size-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
