import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Download, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const weeklyData = [
  { week: 'Week 1', attendance: 92, target: 95 },
  { week: 'Week 2', attendance: 95, target: 95 },
  { week: 'Week 3', attendance: 88, target: 95 },
  { week: 'Week 4', attendance: 97, target: 95 },
];

const hostelComparison = [
  { hostel: 'Sunrise', present: 43, absent: 2 },
  { hostel: 'Moonlight', present: 37, absent: 1 },
  { hostel: 'Valley', present: 40, absent: 2 },
  { hostel: 'Mountain', present: 24, absent: 1 },
];

const dailyTrend = [
  { day: 'Mon', rate: 96 },
  { day: 'Tue', rate: 94 },
  { day: 'Wed', rate: 98 },
  { day: 'Thu', rate: 95 },
  { day: 'Fri', rate: 92 },
  { day: 'Sat', rate: 97 },
  { day: 'Sun', rate: 99 },
];

export function ReportsAnalytics() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Reports & Analytics</h1>
          <p className="text-gray-500">Comprehensive attendance insights and trends</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="size-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Overall Compliance</p>
              <TrendingUp className="size-4 text-green-600" />
            </div>
            <p className="text-2xl text-gray-900 mb-1">94.5%</p>
            <p className="text-xs text-green-600">+2.3% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Average Check-in Time</p>
              <Minus className="size-4 text-gray-600" />
            </div>
            <p className="text-2xl text-gray-900 mb-1">10:25 PM</p>
            <p className="text-xs text-gray-500">No change</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Late Check-ins</p>
              <TrendingDown className="size-4 text-green-600" />
            </div>
            <p className="text-2xl text-gray-900 mb-1">3.2%</p>
            <p className="text-xs text-green-600">-1.1% improvement</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Missed Check-ins</p>
              <TrendingDown className="size-4 text-green-600" />
            </div>
            <p className="text-2xl text-gray-900 mb-1">2.3%</p>
            <p className="text-xs text-green-600">-0.5% improvement</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Weekly Compliance */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Compliance Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="attendance" stroke="#0052CC" strokeWidth={2} name="Attendance %" />
                <Line type="monotone" dataKey="target" stroke="#00B87C" strokeWidth={2} strokeDasharray="5 5" name="Target %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Hostel Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>Hostel-wise Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hostelComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="hostel" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Bar dataKey="present" fill="#00B87C" name="Present" />
                <Bar dataKey="absent" fill="#FF5630" name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Daily Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Attendance Rate (This Week)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dailyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="rate" fill="#0052CC" name="Attendance %" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Summary Table */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Monthly Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <p className="text-sm text-green-700 mb-1">Best Performing Hostel</p>
              <p className="text-xl text-green-900">Sunrise Hostel</p>
              <p className="text-sm text-green-600 mt-1">97.8% attendance</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <p className="text-sm text-blue-700 mb-1">Most Improved</p>
              <p className="text-xl text-blue-900">Mountain Hostel</p>
              <p className="text-sm text-blue-600 mt-1">+5.2% improvement</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <p className="text-sm text-purple-700 mb-1">Perfect Attendance</p>
              <p className="text-xl text-purple-900">12 Students</p>
              <p className="text-sm text-purple-600 mt-1">100% this month</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
