import { useState } from 'react';
import { AdminLogin } from './admin/AdminLogin';
import { DashboardOverview } from './admin/DashboardOverview';
import { StudentManagement } from './admin/StudentManagement';
import { AttendanceLogs } from './admin/AttendanceLogs';
import { GeofenceManagement } from './admin/GeofenceManagement';
import { NotificationsManagement } from './admin/NotificationsManagement';
import { AuditLogs } from './admin/AuditLogs';
import { ReportsAnalytics } from './admin/ReportsAnalytics';
import {
  LayoutDashboard,
  Users,
  FileText,
  MapPin,
  Bell,
  FileCheck,
  BarChart3,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

type AdminScreen = 'login' | 'dashboard' | 'students' | 'attendance' | 'geofence' | 'notifications' | 'audit' | 'reports';

export function AdminDashboard() {
  const [currentScreen, setCurrentScreen] = useState<AdminScreen>('login');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (currentScreen === 'login') {
    return <AdminLogin onLogin={() => setCurrentScreen('dashboard')} />;
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'attendance', label: 'Attendance Logs', icon: FileText },
    { id: 'geofence', label: 'Geofence', icon: MapPin },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'audit', label: 'Audit Logs', icon: FileCheck },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ];

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'students':
        return <StudentManagement />;
      case 'attendance':
        return <AttendanceLogs />;
      case 'geofence':
        return <GeofenceManagement />;
      case 'notifications':
        return <NotificationsManagement />;
      case 'audit':
        return <AuditLogs />;
      case 'reports':
        return <ReportsAnalytics />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`bg-[#1a2332] text-white transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="p-4 flex items-center justify-between border-b border-gray-700">
          {sidebarOpen && <h2 className="text-white">HAMS Admin</h2>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.id as AdminScreen)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <Icon className="size-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700">
          <button
            onClick={() => setCurrentScreen('login')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
          >
            <LogOut className="size-5 flex-shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {renderScreen()}
      </main>
    </div>
  );
}
