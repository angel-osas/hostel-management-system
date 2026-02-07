import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Shield, UserPlus, Edit, Trash2, Send, MapPin } from 'lucide-react';

type AuditLog = {
  id: string;
  action: string;
  admin: string;
  details: string;
  timestamp: string;
  type: 'create' | 'update' | 'delete' | 'send' | 'config';
};

const mockAuditLogs: AuditLog[] = [
  {
    id: '1',
    action: 'Sent Notification',
    admin: 'John Doe',
    details: 'Sent "Check-in Reminder" to All Students',
    timestamp: 'Nov 16, 2025 6:00 PM',
    type: 'send',
  },
  {
    id: '2',
    action: 'Updated Geofence',
    admin: 'John Doe',
    details: 'Modified Sunrise Hostel geofence radius to 500m',
    timestamp: 'Nov 16, 2025 3:30 PM',
    type: 'config',
  },
  {
    id: '3',
    action: 'Added Student',
    admin: 'Jane Smith',
    details: 'Created new student record: Alex Johnson (ST001)',
    timestamp: 'Nov 16, 2025 2:15 PM',
    type: 'create',
  },
  {
    id: '4',
    action: 'Updated Student',
    admin: 'Jane Smith',
    details: 'Modified room number for Sarah Williams (ST002)',
    timestamp: 'Nov 16, 2025 11:45 AM',
    type: 'update',
  },
  {
    id: '5',
    action: 'Exported Report',
    admin: 'John Doe',
    details: 'Exported attendance logs (CSV) for Nov 1-15, 2025',
    timestamp: 'Nov 16, 2025 10:00 AM',
    type: 'config',
  },
  {
    id: '6',
    action: 'Sent Notification',
    admin: 'John Doe',
    details: 'Sent "Maintenance Notice" to All Students',
    timestamp: 'Nov 16, 2025 9:00 AM',
    type: 'send',
  },
  {
    id: '7',
    action: 'Deleted Student',
    admin: 'Jane Smith',
    details: 'Removed student record: Michael Brown (ST099)',
    timestamp: 'Nov 15, 2025 4:20 PM',
    type: 'delete',
  },
];

export function AuditLogs() {
  const getActionIcon = (type: string) => {
    switch (type) {
      case 'create':
        return <UserPlus className="size-5 text-green-600" />;
      case 'update':
        return <Edit className="size-5 text-blue-600" />;
      case 'delete':
        return <Trash2 className="size-5 text-red-600" />;
      case 'send':
        return <Send className="size-5 text-purple-600" />;
      case 'config':
        return <MapPin className="size-5 text-yellow-600" />;
      default:
        return <Shield className="size-5 text-gray-600" />;
    }
  };

  const getActionBgColor = (type: string) => {
    switch (type) {
      case 'create':
        return 'bg-green-100';
      case 'update':
        return 'bg-blue-100';
      case 'delete':
        return 'bg-red-100';
      case 'send':
        return 'bg-purple-100';
      case 'config':
        return 'bg-yellow-100';
      default:
        return 'bg-gray-100';
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Audit Logs</h1>
        <p className="text-gray-500">Track all administrative actions and system changes</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500 mb-1">Total Actions</p>
            <p className="text-2xl text-gray-900">{mockAuditLogs.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500 mb-1">Today</p>
            <p className="text-2xl text-gray-900">6</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500 mb-1">This Week</p>
            <p className="text-2xl text-gray-900">24</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500 mb-1">Active Admins</p>
            <p className="text-2xl text-gray-900">2</p>
          </CardContent>
        </Card>
      </div>

      {/* Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle>Activity Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[22px] top-4 bottom-4 w-0.5 bg-gray-200"></div>

            {/* Activity items */}
            <div className="space-y-6">
              {mockAuditLogs.map((log, index) => (
                <div key={log.id} className="relative pl-12">
                  {/* Timeline dot */}
                  <div className={`absolute left-0 top-1 ${getActionBgColor(log.type)} p-2 rounded-lg`}>
                    {getActionIcon(log.type)}
                  </div>

                  {/* Content */}
                  <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-gray-900">{log.action}</h3>
                      <span className="text-xs text-gray-500">{log.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{log.details}</p>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">
                        {log.admin.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-xs text-gray-500">{log.admin}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
