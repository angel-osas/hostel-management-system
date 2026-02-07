import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { CheckCircle2, Clock, MapPin, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function CheckInScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCheckIn = () => {
    setIsCheckedIn(true);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const formattedDate = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen p-6 pt-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-1">Welcome back, Alex</h1>
        <p className="text-gray-500">Sunrise Hostel - Room 201</p>
      </div>

      {/* Status Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-100 p-3 rounded-xl">
            <Clock className="size-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Current Time</p>
            <p className="text-gray-900">{formattedTime}</p>
          </div>
        </div>
        <p className="text-sm text-gray-500">{formattedDate}</p>
      </div>

      {/* Check-in active period */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="size-5" />
          <p>Active Check-in Period</p>
        </div>
        <p className="text-2xl">10:00 PM - 11:00 PM</p>
        <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
          <div className="bg-white h-full w-2/3 rounded-full"></div>
        </div>
        <p className="text-sm mt-2 text-blue-100">40 minutes remaining</p>
      </div>

      {/* Location Status */}
      <div className="bg-green-50 rounded-2xl p-4 mb-8 flex items-center gap-3 border border-green-200">
        <MapPin className="size-5 text-green-600" />
        <div>
          <p className="text-sm text-green-900">Inside Hostel Zone</p>
          <p className="text-xs text-green-700">You can check in now</p>
        </div>
      </div>

      {/* Check-in Button */}
      <div className="flex justify-center mb-6">
        <AnimatePresence mode="wait">
          {!isCheckedIn ? (
            <motion.div
              key="checkin-button"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <button
                onClick={handleCheckIn}
                className="relative w-48 h-48 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 shadow-2xl hover:shadow-3xl transition-all hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 rounded-full border-4 border-blue-400 opacity-50"></div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full border-4 border-blue-300 opacity-30"
                />
                <div className="relative flex flex-col items-center justify-center h-full text-white">
                  <User className="size-12 mb-2" />
                  <span className="text-xl">Check In</span>
                </div>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-48 h-48 rounded-full bg-gradient-to-br from-green-500 to-green-600 shadow-2xl flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              >
                <CheckCircle2 className="size-24 text-white" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Success Message */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-green-50 rounded-2xl p-4 border border-green-200"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="size-6 text-green-600" />
              <div>
                <p className="text-green-900">Check-in Successful!</p>
                <p className="text-sm text-green-700">Recorded at {formattedTime}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status if checked in */}
      {isCheckedIn && !showSuccess && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-green-100 p-3 rounded-xl">
              <CheckCircle2 className="size-6 text-green-600" />
            </div>
            <div>
              <p className="text-gray-900">Today's Status</p>
              <p className="text-sm text-gray-500">Present</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-1">Check-in Time</p>
              <p className="text-sm text-gray-900">{formattedTime}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-1">Location</p>
              <p className="text-sm text-gray-900">Verified</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
