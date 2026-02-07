import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { UserCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ProfileSetupProps {
  onComplete: () => void;
}

export function ProfileSetup({ onComplete }: ProfileSetupProps) {
  const [name, setName] = useState('');
  const [hostelName, setHostelName] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [parentContact, setParentContact] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-3xl shadow-xl p-8">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-4 rounded-2xl">
              <UserCircle className="size-12 text-blue-600" />
            </div>
          </div>

          <h2 className="text-center text-gray-900 mb-2">Complete Your Profile</h2>
          <p className="text-center text-gray-500 mb-8">Help us set up your account</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="hostelName">Hostel Name</Label>
              <Input
                id="hostelName"
                type="text"
                placeholder="e.g., Sunrise Hostel"
                value={hostelName}
                onChange={(e) => setHostelName(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="roomNumber">Room Number</Label>
              <Input
                id="roomNumber"
                type="text"
                placeholder="e.g., 201"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="parentContact">Parent Contact Number</Label>
              <Input
                id="parentContact"
                type="tel"
                placeholder="+1 234 567 8900"
                value={parentContact}
                onChange={(e) => setParentContact(e.target.value)}
                className="mt-1"
              />
            </div>

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Save and Continue
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
