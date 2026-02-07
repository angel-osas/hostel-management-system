import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Download, Filter, Calendar } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';

type AttendanceLog = {
  id: string;
  studentId: string;
  name: string;
  hostel: string;
  date: string;
  checkInTime: string;
  status: 'present' | 'absent' | 'late';
};

const mockLogs: AttendanceLog[] = [
  { id: '1', studentId: 'ST001', name: 'Alex Johnson', hostel: 'Sunrise', date: 'Nov 16, 2025', checkInTime: '10:23 PM', status: 'present' },
  { id: '2', studentId: 'ST002', name: 'Sarah Williams', hostel: 'Moonlight', date: 'Nov 16, 2025', checkInTime: '10:18 PM', status: 'present' },
  { id: '3', studentId: 'ST003', name: 'Mike Chen', hostel: 'Valley', date: 'Nov 16, 2025', checkInTime: '10:55 PM', status: 'late' },
  { id: '4', studentId: 'ST004', name: 'Emma Davis', hostel: 'Mountain', date: 'Nov 16, 2025', checkInTime: '10:12 PM', status: 'present' },
  { id: '5', studentId: 'ST005', name: 'James Wilson', hostel: 'Sunrise', date: 'Nov 16, 2025', checkInTime: '10:10 PM', status: 'present' },
  { id: '6', studentId: 'ST006', name: 'Lisa Brown', hostel: 'Moonlight', date: 'Nov 16, 2025', checkInTime: '-', status: 'absent' },
  { id: '7', studentId: 'ST001', name: 'Alex Johnson', hostel: 'Sunrise', date: 'Nov 15, 2025', checkInTime: '10:45 PM', status: 'late' },
  { id: '8', studentId: 'ST002', name: 'Sarah Williams', hostel: 'Moonlight', date: 'Nov 15, 2025', checkInTime: '10:25 PM', status: 'present' },
];

export function AttendanceLogs() {
  const [dateRange, setDateRange] = useState('today');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Present</Badge>;
      case 'absent':
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Absent</Badge>;
      case 'late':
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Late</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Attendance Logs</h1>
        <p className="text-gray-500">View and manage attendance records</p>
      </div>

      {/* Filters and Export */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
              <Input
                type="date"
                className="pl-10"
                placeholder="Select date range"
              />
            </div>
          </div>
          <div className="min-w-[150px]">
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
              <option>All Hostels</option>
              <option>Sunrise</option>
              <option>Moonlight</option>
              <option>Valley</option>
              <option>Mountain</option>
            </select>
          </div>
          <div className="min-w-[150px]">
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
              <option>All Statuses</option>
              <option>Present</option>
              <option>Absent</option>
              <option>Late</option>
            </select>
          </div>
          <Button variant="outline">
            <Filter className="size-4 mr-2" />
            Apply Filters
          </Button>
          <Button className="bg-green-600 hover:bg-green-700">
            <Download className="size-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline">
            <Download className="size-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-500 mb-1">Total Entries</p>
          <p className="text-2xl text-gray-900">{mockLogs.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-500 mb-1">Present</p>
          <p className="text-2xl text-green-600">
            {mockLogs.filter(log => log.status === 'present').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-500 mb-1">Absent</p>
          <p className="text-2xl text-red-600">
            {mockLogs.filter(log => log.status === 'absent').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-500 mb-1">Late</p>
          <p className="text-2xl text-yellow-600">
            {mockLogs.filter(log => log.status === 'late').length}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Hostel</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Check-in Time</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell>{log.studentId}</TableCell>
                <TableCell>{log.name}</TableCell>
                <TableCell>{log.hostel}</TableCell>
                <TableCell>{log.date}</TableCell>
                <TableCell>{log.checkInTime}</TableCell>
                <TableCell>{getStatusBadge(log.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
