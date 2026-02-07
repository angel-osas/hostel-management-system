import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Send, Bell, Users } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';

type Notification = {
  id: string;
  title: string;
  message: string;
  recipient: string;
  date: string;
  status: 'sent' | 'scheduled';
};

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Check-in Reminder',
    message: 'Don\'t forget to check in tonight between 10:00 PM - 11:00 PM',
    recipient: 'All Students',
    date: 'Nov 16, 2025 6:00 PM',
    status: 'sent',
  },
  {
    id: '2',
    title: 'Maintenance Notice',
    message: 'Hostel maintenance scheduled for Sunday. Please cooperate.',
    recipient: 'All Students',
    date: 'Nov 16, 2025 12:00 PM',
    status: 'sent',
  },
  {
    id: '3',
    title: 'Weekly Report',
    message: 'Your weekly attendance report is ready.',
    recipient: 'All Students',
    date: 'Nov 15, 2025 9:00 AM',
    status: 'sent',
  },
];

export function NotificationsManagement() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Notifications Management</h1>
          <p className="text-gray-500">Send messages and alerts to students</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Send className="size-4 mr-2" />
              Compose Message
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Send Notification</DialogTitle>
              <DialogDescription>
                Compose and send a message to students
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="recipient">Send To</Label>
                <select id="recipient" className="w-full px-3 py-2 border border-gray-300 rounded-lg mt-1">
                  <option>All Students</option>
                  <option>Sunrise Hostel</option>
                  <option>Moonlight Hostel</option>
                  <option>Valley Hostel</option>
                  <option>Mountain Hostel</option>
                  <option>Custom Group</option>
                </select>
              </div>
              <div>
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="Enter notification title" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Enter your message..."
                  className="mt-1 min-h-[120px]"
                />
              </div>
              <div>
                <Label htmlFor="schedule">Schedule (Optional)</Label>
                <Input id="schedule" type="datetime-local" className="mt-1" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setIsDialogOpen(false)}>
                <Send className="size-4 mr-2" />
                Send Now
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Bell className="size-6 text-blue-600" />
              </div>
              <div>
                <p className="text-gray-900 mb-1">Daily Reminder</p>
                <p className="text-sm text-gray-500">Send check-in reminder</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-lg">
                <Users className="size-6 text-green-600" />
              </div>
              <div>
                <p className="text-gray-900 mb-1">Broadcast Alert</p>
                <p className="text-sm text-gray-500">Send to all students</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Send className="size-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-gray-900 mb-1">Absence Alert</p>
                <p className="text-sm text-gray-500">Notify absent students</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockNotifications.map((notification) => (
              <div
                key={notification.id}
                className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-gray-900">{notification.title}</h3>
                      <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded">
                        {notification.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>To: {notification.recipient}</span>
                      <span>•</span>
                      <span>{notification.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
