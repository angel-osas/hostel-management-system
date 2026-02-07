import { useState } from 'react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Calendar, CheckCircle2, XCircle, Clock } from 'lucide-react';

type AttendanceRecord = {
  id: string;
  date: string;
  time: string;
  status: 'present' | 'missed' | 'late';
};

const mockAttendance: AttendanceRecord[] = [
  { id: '1', date: 'Nov 16, 2025', time: '10:23 PM', status: 'present' },
  { id: '2', date: 'Nov 15, 2025', time: '10:45 PM', status: 'late' },
  { id: '3', date: 'Nov 14, 2025', time: '10:15 PM', status: 'present' },
  { id: '4', date: 'Nov 13, 2025', time: '-', status: 'missed' },
  { id: '5', date: 'Nov 12, 2025', time: '10:30 PM', status: 'present' },
  { id: '6', date: 'Nov 11, 2025', time: '10:20 PM', status: 'present' },
  { id: '7', date: 'Nov 10, 2025', time: '10:55 PM', status: 'late' },
  { id: '8', date: 'Nov 9, 2025', time: '10:18 PM', status: 'present' },
];

export function AttendanceHistory() {
  const [filter, setFilter] = useState<'all' | 'week' | 'month'>('week');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present':
        return <CheckCircle2 className="size-5 text-green-600" />;
      case 'missed':
        return <XCircle className="size-5 text-red-600" />;
      case 'late':
        return <Clock className="size-5 text-yellow-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Present</Badge>;
      case 'missed':
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Missed</Badge>;
      case 'late':
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Late</Badge>;
      default:
        return null;
    }
  };

  const presentCount = mockAttendance.filter((r) => r.status === 'present').length;
  const missedCount = mockAttendance.filter((r) => r.status === 'missed').length;
  const attendancePercentage = Math.round((presentCount / mockAttendance.length) * 100);

  return (
    <div className="min-h-screen p-6 pt-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1">Attendance History</h1>
        <p className="text-gray-500">Track your check-in records</p>
      </div>

      {/* Stats Card */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-6 mb-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Calendar className="size-8" />
          <div>
            <p className="text-blue-100">Overall Attendance</p>
            <p className="text-3xl">{attendancePercentage}%</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
            <p className="text-xs text-blue-100 mb-1">Present</p>
            <p className="text-xl">{presentCount}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
            <p className="text-xs text-blue-100 mb-1">Missed</p>
            <p className="text-xl">{missedCount}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
            <p className="text-xs text-blue-100 mb-1">Late</p>
            <p className="text-xl">{mockAttendance.length - presentCount - missedCount}</p>
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-4">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('all')}
        >
          All Time
        </Button>
        <Button
          variant={filter === 'week' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('week')}
          className={filter === 'week' ? 'bg-blue-600' : ''}
        >
          This Week
        </Button>
        <Button
          variant={filter === 'month' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('month')}
          className={filter === 'month' ? 'bg-blue-600' : ''}
        >
          This Month
        </Button>
      </div>

      {/* Attendance List */}
      <div className="space-y-3">
        {mockAttendance.map((record) => (
          <div
            key={record.id}
            className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3">
              <div className="bg-gray-100 p-2 rounded-lg">
                {getStatusIcon(record.status)}
              </div>
              <div>
                <p className="text-gray-900">{record.date}</p>
                <p className="text-sm text-gray-500">{record.time}</p>
              </div>
            </div>
            {getStatusBadge(record.status)}
          </div>
        ))}
      </div>
    </div>
  );
}
