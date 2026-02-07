import { Bell, MessageSquare, AlertTriangle, Info } from 'lucide-react';
import { Badge } from '../ui/badge';

type Notification = {
  id: string;
  type: 'message' | 'alert' | 'info';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
};

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'alert',
    title: 'Check-in Reminder',
    message: 'Don\'t forget to check in tonight between 10:00 PM - 11:00 PM',
    time: '2 hours ago',
    isRead: false,
  },
  {
    id: '2',
    type: 'message',
    title: 'New Announcement from Warden',
    message: 'Hostel maintenance scheduled for Sunday. Please cooperate.',
    time: '5 hours ago',
    isRead: false,
  },
  {
    id: '3',
    type: 'info',
    title: 'Attendance Report Generated',
    message: 'Your weekly attendance report is ready. You have 95% attendance this week.',
    time: '1 day ago',
    isRead: true,
  },
  {
    id: '4',
    type: 'alert',
    title: 'Missed Check-in',
    message: 'You missed check-in on Nov 13, 2025. Please contact the warden if this was a mistake.',
    time: '3 days ago',
    isRead: true,
  },
  {
    id: '5',
    type: 'message',
    title: 'Welcome to HAMS',
    message: 'Your account has been successfully set up. Start checking in daily!',
    time: '1 week ago',
    isRead: true,
  },
];

export function NotificationsScreen() {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'message':
        return <MessageSquare className="size-5 text-blue-600" />;
      case 'alert':
        return <AlertTriangle className="size-5 text-yellow-600" />;
      case 'info':
        return <Info className="size-5 text-green-600" />;
      default:
        return <Bell className="size-5 text-gray-600" />;
    }
  };

  const getNotificationBg = (type: string) => {
    switch (type) {
      case 'message':
        return 'bg-blue-100';
      case 'alert':
        return 'bg-yellow-100';
      case 'info':
        return 'bg-green-100';
      default:
        return 'bg-gray-100';
    }
  };

  const unreadCount = mockNotifications.filter((n) => !n.isRead).length;

  return (
    <div className="min-h-screen p-6 pt-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">Notifications</h1>
          <p className="text-gray-500">Stay updated with alerts</p>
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
              !notification.isRead ? 'border-l-4 border-blue-600' : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`${getNotificationBg(notification.type)} p-2 rounded-lg flex-shrink-0`}>
                {getNotificationIcon(notification.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className={`text-gray-900 ${!notification.isRead ? '' : ''}`}>
                    {notification.title}
                  </p>
                  {!notification.isRead && (
                    <div className="size-2 bg-blue-600 rounded-full flex-shrink-0 mt-1.5"></div>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                <p className="text-xs text-gray-400">{notification.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State (hidden when there are notifications) */}
      {mockNotifications.length === 0 && (
        <div className="text-center py-12">
          <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bell className="size-8 text-gray-400" />
          </div>
          <p className="text-gray-500 mb-1">No notifications yet</p>
          <p className="text-sm text-gray-400">We'll notify you when something arrives</p>
        </div>
      )}
    </div>
  );
}
