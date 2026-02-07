import { Users, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const attendanceTrend = [
  { date: 'Nov 10', present: 145, absent: 5 },
  { date: 'Nov 11', present: 148, absent: 2 },
  { date: 'Nov 12', present: 142, absent: 8 },
  { date: 'Nov 13', present: 146, absent: 4 },
  { date: 'Nov 14', present: 149, absent: 1 },
  { date: 'Nov 15', present: 147, absent: 3 },
  { date: 'Nov 16', present: 150, absent: 0 },
];

const hostelOccupancy = [
  { name: 'Sunrise Hostel', value: 45 },
  { name: 'Moonlight Hostel', value: 38 },
  { name: 'Valley Hostel', value: 42 },
  { name: 'Mountain Hostel', value: 25 },
];

const COLORS = ['#0052CC', '#00B87C', '#FFAB00', '#FF5630'];

export function DashboardOverview() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-500">Welcome back, Admin. Here's what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Total Students</CardTitle>
            <Users className="size-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900 mb-1">150</div>
            <p className="text-xs text-gray-500">Across 4 hostels</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Checked-In Today</CardTitle>
            <CheckCircle className="size-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900 mb-1">150</div>
            <p className="text-xs text-green-600">100% attendance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Absent Today</CardTitle>
            <XCircle className="size-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900 mb-1">0</div>
            <p className="text-xs text-gray-500">No absences</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Alerts</CardTitle>
            <AlertTriangle className="size-5 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900 mb-1">2</div>
            <p className="text-xs text-yellow-600">Requires attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Attendance Trend (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="present" stroke="#00B87C" strokeWidth={2} name="Present" />
                <Line type="monotone" dataKey="absent" stroke="#FF5630" strokeWidth={2} name="Absent" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Hostel Occupancy */}
        <Card>
          <CardHeader>
            <CardTitle>Hostel Occupancy</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={hostelOccupancy}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {hostelOccupancy.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Check-ins</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'Alex Johnson', hostel: 'Sunrise', time: '10:23 PM', status: 'present' },
              { name: 'Sarah Williams', hostel: 'Moonlight', time: '10:18 PM', status: 'present' },
              { name: 'Mike Chen', hostel: 'Valley', time: '10:15 PM', status: 'present' },
              { name: 'Emma Davis', hostel: 'Mountain', time: '10:12 PM', status: 'present' },
              { name: 'James Wilson', hostel: 'Sunrise', time: '10:10 PM', status: 'present' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <CheckCircle className="size-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">{activity.name}</p>
                    <p className="text-xs text-gray-500">{activity.hostel} Hostel</p>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
