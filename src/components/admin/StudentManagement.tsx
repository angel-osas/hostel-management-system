import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Plus, Search, Edit, Trash2, Filter } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { Label } from '../ui/label';

type Student = {
  id: string;
  name: string;
  studentId: string;
  hostel: string;
  room: string;
  status: 'active' | 'inactive';
  attendance: number;
};

const mockStudents: Student[] = [
  { id: '1', name: 'Alex Johnson', studentId: 'ST001', hostel: 'Sunrise', room: '201', status: 'active', attendance: 95 },
  { id: '2', name: 'Sarah Williams', studentId: 'ST002', hostel: 'Moonlight', room: '305', status: 'active', attendance: 98 },
  { id: '3', name: 'Mike Chen', studentId: 'ST003', hostel: 'Valley', room: '102', status: 'active', attendance: 92 },
  { id: '4', name: 'Emma Davis', studentId: 'ST004', hostel: 'Mountain', room: '401', status: 'active', attendance: 100 },
  { id: '5', name: 'James Wilson', studentId: 'ST005', hostel: 'Sunrise', room: '205', status: 'active', attendance: 88 },
  { id: '6', name: 'Lisa Brown', studentId: 'ST006', hostel: 'Moonlight', room: '310', status: 'inactive', attendance: 75 },
];

export function StudentManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [students] = useState<Student[]>(mockStudents);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Student Management</h1>
          <p className="text-gray-500">Manage student records and information</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="size-4 mr-2" />
              Add Student
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
              <DialogDescription>
                Enter student details to create a new record.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Enter full name" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="sid">Student ID</Label>
                <Input id="sid" placeholder="Enter student ID" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="hostel">Hostel</Label>
                <Input id="hostel" placeholder="Select hostel" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="room">Room Number</Label>
                <Input id="room" placeholder="Enter room number" className="mt-1" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button className="bg-blue-600 hover:bg-blue-700">Add Student</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
            <Input
              placeholder="Search by name or student ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="size-4 mr-2" />
            Filters
          </Button>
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
              <TableHead>Room No.</TableHead>
              <TableHead>Attendance</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStudents.map((student) => (
              <TableRow key={student.id}>
                <TableCell>{student.studentId}</TableCell>
                <TableCell>{student.name}</TableCell>
                <TableCell>{student.hostel}</TableCell>
                <TableCell>{student.room}</TableCell>
                <TableCell>
                  <span className={student.attendance >= 90 ? 'text-green-600' : 'text-yellow-600'}>
                    {student.attendance}%
                  </span>
                </TableCell>
                <TableCell>
                  <Badge
                    className={
                      student.status === 'active'
                        ? 'bg-green-100 text-green-700 hover:bg-green-100'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-100'
                    }
                  >
                    {student.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="size-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
