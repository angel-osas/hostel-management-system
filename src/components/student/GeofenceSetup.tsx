import { Button } from '../ui/button';
import { MapPin, Info } from 'lucide-react';
import { motion } from 'motion/react';

interface GeofenceSetupProps {
  onComplete: () => void;
}

export function GeofenceSetup({ onComplete }: GeofenceSetupProps) {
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
              <MapPin className="size-12 text-blue-600" />
            </div>
          </div>

          <h2 className="text-center text-gray-900 mb-2">Enable Location Access</h2>
          <p className="text-center text-gray-500 mb-8">
            We need your location to verify you're inside the hostel zone
          </p>

          {/* Map visualization */}
          <div className="relative mb-6 rounded-2xl overflow-hidden border-2 border-gray-200">
            <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                {/* Geofence circle */}
                <div className="w-48 h-48 rounded-full border-4 border-blue-400 border-dashed bg-blue-100/50 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-blue-200/50 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-blue-400 flex items-center justify-center">
                      <MapPin className="size-8 text-white" />
                    </div>
                  </div>
                </div>
                
                {/* Pulsing animation */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 w-48 h-48 rounded-full border-4 border-blue-400"
                />
              </motion.div>
            </div>
          </div>

          {/* Info tooltip */}
          <div className="bg-blue-50 rounded-xl p-4 mb-6 flex gap-3">
            <Info className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700">
              You must be inside the hostel zone to check in. Your location data is only used for attendance verification.
            </p>
          </div>

          <Button
            onClick={onComplete}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            Enable Location Access
          </Button>

          <button
            onClick={onComplete}
            className="w-full text-sm text-gray-500 mt-3 hover:text-gray-700"
          >
            Skip for now
          </button>
        </div>
      </motion.div>
    </div>
  );
}
