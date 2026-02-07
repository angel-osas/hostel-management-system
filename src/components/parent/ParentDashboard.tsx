import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { CheckCircle, XCircle, Clock, TrendingUp, User, Building2, Phone } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const weeklyData = [
  { day: 'Mon', status: 1 },
  { day: 'Tue', status: 1 },
  { day: 'Wed', status: 1 },
  { day: 'Thu', status: 0 },
  { day: 'Fri', status: 1 },
  { day: 'Sat', status: 1 },
  { day: 'Sun', status: 1 },
];

const recentActivity = [
  { date: 'Nov 16, 2025', time: '10:23 PM', status: 'present' },
  { date: 'Nov 15, 2025', time: '10:45 PM', status: 'late' },
  { date: 'Nov 14, 2025', time: '10:15 PM', status: 'present' },
  { date: 'Nov 13, 2025', time: '-', status: 'missed' },
  { date: 'Nov 12, 2025', time: '10:30 PM', status: 'present' },
];

export function ParentDashboard() {
  const presentCount = recentActivity.filter((r) => r.status === 'present').length;
  const attendancePercentage = Math.round((presentCount / recentActivity.length) * 100);

  return (
    <div className="p-6 pt-20 md:pt-24">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1">Welcome, Parent</h1>
        <p className="text-gray-500">Monitor your child's hostel attendance</p>
      </div>

      {/* Student Info Card */}
      <Card className="mb-6 border-2 border-green-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-4 rounded-full">
              <User className="size-8 text-green-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-gray-900 mb-1">Alex Johnson</h2>
              <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Building2 className="size-4" />
                  <span>Sunrise Hostel - Room 201</span>
                </div>
                <div className="flex items-center gap-1">
                  <Phone className="size-4" />
                  <span>+1 234 567 8900</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Today's Status</CardTitle>
            <CheckCircle className="size-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900 mb-1">Checked In</div>
            <p className="text-xs text-green-600">At 10:23 PM</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">This Week</CardTitle>
            <TrendingUp className="size-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900 mb-1">6 / 7 Days</div>
            <p className="text-xs text-gray-500">85% attendance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Overall</CardTitle>
            <CheckCircle className="size-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900 mb-1">{attendancePercentage}%</div>
            <p className="text-xs text-green-600">Excellent performance</p>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Chart */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Weekly Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis domain={[0, 1]} ticks={[0, 1]} stroke="#6b7280" />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white p-2 border border-gray-200 rounded shadow-lg">
                        <p className="text-sm">
                          {payload[0].value === 1 ? '✓ Present' : '✗ Absent'}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Line type="stepAfter" dataKey="status" stroke="#00B87C" strokeWidth={3} dot={{ fill: '#00B87C', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Check-ins</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => {
              const getStatusDisplay = () => {
                switch (activity.status) {
                  case 'present':
                    return {
                      icon: <CheckCircle className="size-5 text-green-600" />,
                      badge: <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Present</Badge>,
                      bg: 'bg-green-50',
                    };
                  case 'missed':
                    return {
                      icon: <XCircle className="size-5 text-red-600" />,
                      badge: <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Missed</Badge>,
                      bg: 'bg-red-50',
                    };
                  case 'late':
                    return {
                      icon: <Clock className="size-5 text-yellow-600" />,
                      badge: <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Late</Badge>,
                      bg: 'bg-yellow-50',
                    };
                  default:
                    return {
                      icon: <CheckCircle className="size-5 text-gray-600" />,
                      badge: <Badge>Unknown</Badge>,
                      bg: 'bg-gray-50',
                    };
                }
              };

              const statusDisplay = getStatusDisplay();

              return (
                <div
                  key={index}
                  className={`${statusDisplay.bg} rounded-lg p-4 flex items-center justify-between`}
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-white p-2 rounded-lg">
                      {statusDisplay.icon}
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">{activity.date}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                  {statusDisplay.badge}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
