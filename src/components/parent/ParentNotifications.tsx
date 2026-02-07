import { Badge } from '../ui/badge';
import { Bell, AlertTriangle, Info, MessageSquare } from 'lucide-react';

type Notification = {
  id: string;
  type: 'alert' | 'info' | 'message';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
};

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'alert',
    title: 'Missed Check-in Alert',
    message: 'Your child missed the check-in on Nov 13, 2025. Please verify if everything is okay.',
    time: '3 days ago',
    isRead: false,
  },
  {
    id: '2',
    type: 'info',
    title: 'Late Check-in Notice',
    message: 'Your child checked in late at 10:45 PM on Nov 15, 2025.',
    time: '1 day ago',
    isRead: false,
  },
  {
    id: '3',
    type: 'message',
    title: 'Weekly Attendance Report',
    message: 'Your child has 85% attendance this week (6 out of 7 days).',
    time: '2 days ago',
    isRead: true,
  },
  {
    id: '4',
    type: 'message',
    title: 'Hostel Maintenance Notice',
    message: 'Hostel maintenance scheduled for Sunday. Students may experience brief interruptions.',
    time: '5 hours ago',
    isRead: true,
  },
  {
    id: '5',
    type: 'info',
    title: 'Check-in Successful',
    message: 'Your child successfully checked in at 10:23 PM today.',
    time: '2 hours ago',
    isRead: true,
  },
];

export function ParentNotifications() {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return <AlertTriangle className="size-5 text-red-600" />;
      case 'info':
        return <Info className="size-5 text-green-600" />;
      case 'message':
        return <MessageSquare className="size-5 text-blue-600" />;
      default:
        return <Bell className="size-5 text-gray-600" />;
    }
  };

  const getNotificationBg = (type: string) => {
    switch (type) {
      case 'alert':
        return 'bg-red-100';
      case 'info':
        return 'bg-green-100';
      case 'message':
        return 'bg-blue-100';
      default:
        return 'bg-gray-100';
    }
  };

  const unreadCount = mockNotifications.filter((n) => !n.isRead).length;

  return (
    <div className="p-6 pt-20 md:pt-24">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">Notifications & Alerts</h1>
          <p className="text-gray-500">Stay informed about your child's attendance</p>
        </div>
        {unreadCount > 0 && (
          <Badge className="bg-red-500 hover:bg-red-600">
            {unreadCount} New
          </Badge>
        )}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {mockNotifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-shadow ${
              !notification.isRead ? 'border-l-4 border-green-600' : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`${getNotificationBg(notification.type)} p-2 rounded-lg flex-shrink-0`}>
                {getNotificationIcon(notification.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="text-gray-900">{notification.title}</p>
                  {!notification.isRead && (
                    <div className="size-2 bg-green-600 rounded-full flex-shrink-0 mt-1.5"></div>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                <p className="text-xs text-gray-400">{notification.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Card */}
      <div className="mt-6 bg-green-50 rounded-xl p-4 border border-green-200">
        <div className="flex items-start gap-3">
          <Info className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-green-900 mb-1">Notification Settings</p>
            <p className="text-sm text-green-700">
              You will receive alerts for missed check-ins, late arrivals, and important announcements from the hostel administration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
