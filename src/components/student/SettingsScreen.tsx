import { Button } from '../ui/button';
import { User, Lock, HelpCircle, Info, LogOut, ChevronRight } from 'lucide-react';

interface SettingsScreenProps {
  onLogout: () => void;
}

export function SettingsScreen({ onLogout }: SettingsScreenProps) {
  return (
    <div className="min-h-screen p-6 pt-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1">Settings</h1>
        <p className="text-gray-500">Manage your account and preferences</p>
      </div>

      {/* Profile Section */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="bg-blue-100 p-4 rounded-full">
            <User className="size-8 text-blue-600" />
          </div>
          <div className="flex-1">
            <p className="text-gray-900">Alex Johnson</p>
            <p className="text-sm text-gray-500">alex.johnson@university.edu</p>
          </div>
          <button className="text-blue-600 hover:text-blue-700 text-sm">
            Edit
          </button>
        </div>
      </div>

      {/* Settings Options */}
      <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100 mb-6">
        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-3">
            <div className="bg-gray-100 p-2 rounded-lg">
              <User className="size-5 text-gray-600" />
            </div>
            <div className="text-left">
              <p className="text-gray-900">Profile Information</p>
              <p className="text-sm text-gray-500">Update your personal details</p>
            </div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-3">
            <div className="bg-gray-100 p-2 rounded-lg">
              <Lock className="size-5 text-gray-600" />
            </div>
            <div className="text-left">
              <p className="text-gray-900">Change Password</p>
              <p className="text-sm text-gray-500">Update your security credentials</p>
            </div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-3">
            <div className="bg-gray-100 p-2 rounded-lg">
              <HelpCircle className="size-5 text-gray-600" />
            </div>
            <div className="text-left">
              <p className="text-gray-900">Help & Support</p>
              <p className="text-sm text-gray-500">Get help or contact support</p>
            </div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-3">
            <div className="bg-gray-100 p-2 rounded-lg">
              <Info className="size-5 text-gray-600" />
            </div>
            <div className="text-left">
              <p className="text-gray-900">About App</p>
              <p className="text-sm text-gray-500">Version 1.0.0</p>
            </div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>
      </div>

      {/* App Info */}
      <div className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-100">
        <div className="flex items-start gap-3">
          <Info className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-blue-900 mb-1">Need Help?</p>
            <p className="text-sm text-blue-700">
              Contact your hostel warden or email support@hams.edu
            </p>
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <Button
        onClick={onLogout}
        variant="outline"
        className="w-full border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
      >
        <LogOut className="size-4 mr-2" />
        Logout
      </Button>
    </div>
  );
}
