import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { MapPin, Save, Edit } from 'lucide-react';

export function GeofenceManagement() {
  const [isEditing, setIsEditing] = useState(false);
  const [radius, setRadius] = useState('500');

  const hostels = [
    { id: '1', name: 'Sunrise Hostel', lat: '40.7128', lng: '-74.0060', radius: '500' },
    { id: '2', name: 'Moonlight Hostel', lat: '40.7589', lng: '-73.9851', radius: '500' },
    { id: '3', name: 'Valley Hostel', lat: '40.7614', lng: '-73.9776', radius: '500' },
    { id: '4', name: 'Mountain Hostel', lat: '40.7489', lng: '-73.9680', radius: '500' },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">Geofence Management</h1>
        <p className="text-gray-500">Configure hostel zone boundaries for attendance verification</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map Panel */}
        <Card>
          <CardHeader>
            <CardTitle>Geofence Map</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-square bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center relative overflow-hidden border-2 border-blue-200">
              {/* Simulated Map */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTBlN2ZmIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50"></div>
              
              {/* Geofence Circle */}
              <div className="relative z-10">
                <div className="w-64 h-64 rounded-full border-4 border-blue-500 border-dashed bg-blue-200/30 flex items-center justify-center backdrop-blur-sm">
                  <div className="w-32 h-32 rounded-full bg-blue-300/40 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center shadow-lg">
                      <MapPin className="size-8 text-white" />
                    </div>
                  </div>
                </div>
                
                {/* Radius indicator */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full flex items-center justify-center pointer-events-none">
                  <div className="bg-white px-3 py-1 rounded-full shadow-md border border-blue-300 text-sm text-blue-700">
                    Radius: {radius}m
                  </div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-4 space-y-3">
              <div>
                <Label htmlFor="radius">Geofence Radius (meters)</Label>
                <Input
                  id="radius"
                  type="number"
                  value={radius}
                  onChange={(e) => setRadius(e.target.value)}
                  className="mt-1"
                  disabled={!isEditing}
                />
              </div>
              <div className="flex gap-2">
                {!isEditing ? (
                  <Button onClick={() => setIsEditing(true)} className="flex-1">
                    <Edit className="size-4 mr-2" />
                    Edit Geofence
                  </Button>
                ) : (
                  <>
                    <Button onClick={() => setIsEditing(false)} variant="outline" className="flex-1">
                      Cancel
                    </Button>
                    <Button onClick={() => setIsEditing(false)} className="flex-1 bg-blue-600 hover:bg-blue-700">
                      <Save className="size-4 mr-2" />
                      Save Changes
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Hostel List */}
        <Card>
          <CardHeader>
            <CardTitle>Configured Hostels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {hostels.map((hostel) => (
                <div
                  key={hostel.id}
                  className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="size-5 text-blue-600" />
                      <h3 className="text-gray-900">{hostel.name}</h3>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Edit className="size-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-gray-500">Latitude</p>
                      <p className="text-gray-900">{hostel.lat}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Longitude</p>
                      <p className="text-gray-900">{hostel.lng}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-gray-500">Radius</p>
                      <p className="text-gray-900">{hostel.radius} meters</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="outline" className="w-full mt-4">
              Add New Hostel Zone
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Info Section */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>How Geofencing Works</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• Students must be within the defined geofence radius to successfully check in</p>
            <p>• The system uses GPS coordinates to verify student location in real-time</p>
            <p>• Recommended radius: 200-500 meters depending on hostel size</p>
            <p>• Changes to geofence settings take effect immediately</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
