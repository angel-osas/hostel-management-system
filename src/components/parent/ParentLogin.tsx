import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Users } from 'lucide-react';
import { motion } from 'motion/react';

interface ParentLoginProps {
  onLogin: () => void;
}

export function ParentLogin({ onLogin }: ParentLoginProps) {
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 p-4 rounded-2xl">
              <Users className="size-12 text-green-600" />
            </div>
          </div>

          <h2 className="text-center text-gray-900 mb-2">Parent Portal</h2>
          <p className="text-center text-gray-500 mb-8">Monitor your child's attendance</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="phoneOrEmail">Phone Number or Email</Label>
              <Input
                id="phoneOrEmail"
                type="text"
                placeholder="Enter phone or email"
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
              />
            </div>

            <div className="flex items-center justify-between">
              <button type="button" className="text-sm text-green-600 hover:underline">
                Forgot Password?
              </button>
            </div>

            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
              Sign In
            </Button>

            <div className="text-center">
              <button type="button" className="text-sm text-gray-600">
                Need help?{' '}
                <span className="text-green-600 hover:underline">Contact Support</span>
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
