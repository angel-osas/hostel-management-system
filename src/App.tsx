import { useState } from 'react';
import { StudentApp } from './components/StudentApp';
import { AdminDashboard } from './components/AdminDashboard';
import { ParentPortal } from './components/ParentPortal';
import { Button } from './components/ui/button';
import { Building2, Users, UserCircle } from 'lucide-react';

export default function App() {
  const [activeInterface, setActiveInterface] = useState<'student' | 'admin' | 'parent'>('student');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Interface Selector - Just for demo purposes */}
      <div className="fixed top-4 right-4 z-50 flex gap-2 bg-white p-2 rounded-lg shadow-lg border border-gray-200">
        <Button
          variant={activeInterface === 'student' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setActiveInterface('student')}
        >
          <UserCircle className="size-4 mr-1" />
          Student
        </Button>
        <Button
          variant={activeInterface === 'admin' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setActiveInterface('admin')}
        >
          <Building2 className="size-4 mr-1" />
          Admin
        </Button>
        <Button
          variant={activeInterface === 'parent' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setActiveInterface('parent')}
        >
          <Users className="size-4 mr-1" />
          Parent
        </Button>
      </div>

      {/* Render active interface */}
      {activeInterface === 'student' && <StudentApp />}
      {activeInterface === 'admin' && <AdminDashboard />}
      {activeInterface === 'parent' && <ParentPortal />}
    </div>
  );
}
