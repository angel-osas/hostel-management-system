import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Building2 } from 'lucide-react';
import { motion } from 'motion/react';

interface StudentLoginProps {
  onLogin: () => void;
}

export function StudentLogin({ onLogin }: StudentLoginProps) {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [rememberDevice, setRememberDevice] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-4 rounded-2xl">
              <Building2 className="size-12 text-blue-600" />
            </div>
          </div>

          <h2 className="text-center text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-center text-gray-500 mb-8">Sign in to your account</p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <Label htmlFor="studentId">Student ID or Email</Label>
              <Input
                id="studentId"
                type="text"
                placeholder="Enter your ID or email"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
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
              <div className="flex items-center gap-2">
                <Switch
                  id="remember"
                  checked={rememberDevice}
                  onCheckedChange={setRememberDevice}
                />
                <Label htmlFor="remember" className="text-sm cursor-pointer">
                  Remember this device
                </Label>
              </div>
              <button type="button" className="text-sm text-blue-600 hover:underline">
                Forgot Password?
              </button>
            </div>

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Login
            </Button>

            <div className="text-center">
              <button type="button" className="text-sm text-gray-600">
                Don't have an account?{' '}
                <span className="text-blue-600 hover:underline">Register</span>
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
