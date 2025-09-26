import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Map, 
  Navigation, 
  MapPin, 
  Eye,
  Zap,
  Camera,
  Wifi,
  Building,
  Car,
  Shield,
  AlertTriangle,
  Activity
} from 'lucide-react';

interface MapDevice {
  id: string;
  type: 'camera' | 'traffic' | 'power' | 'wifi' | 'building' | 'emergency';
  name: string;
  coordinates: [number, number];
  status: 'online' | 'warning' | 'critical' | 'offline';
  alerts: number;
  lastPing: string;
}

// Mock device data for the interactive city map
const cityDevices: MapDevice[] = [
  { id: '1', type: 'camera', name: 'Downtown CCTV Hub', coordinates: [40.7589, -73.9851], status: 'critical', alerts: 3, lastPing: '30s ago' },
  { id: '2', type: 'traffic', name: 'Main St Traffic Control', coordinates: [40.7614, -73.9776], status: 'warning', alerts: 1, lastPing: '45s ago' },
  { id: '3', type: 'power', name: 'Grid Station Alpha', coordinates: [40.7505, -73.9934], status: 'online', alerts: 0, lastPing: '12s ago' },
  { id: '4', type: 'wifi', name: 'Public WiFi Network', coordinates: [40.7549, -73.9840], status: 'warning', alerts: 2, lastPing: '1m ago' },
  { id: '5', type: 'building', name: 'City Hall Complex', coordinates: [40.7127, -74.0059], status: 'online', alerts: 0, lastPing: '8s ago' },
  { id: '6', type: 'emergency', name: 'Emergency Response Unit', coordinates: [40.7282, -73.9942], status: 'online', alerts: 0, lastPing: '5s ago' }
];

const getDeviceIcon = (type: string) => {
  switch (type) {
    case 'camera': return Camera;
    case 'traffic': return Car;
    case 'power': return Zap;
    case 'wifi': return Wifi;
    case 'building': return Building;
    case 'emergency': return Shield;
    default: return MapPin;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'online': return 'bg-cybersec-safe';
    case 'warning': return 'bg-cybersec-suspicious';
    case 'critical': return 'bg-cybersec-attack animate-pulse';
    case 'offline': return 'bg-muted-foreground';
    default: return 'bg-muted';
  }
};

export default function CityMap() {
  const [selectedDevice, setSelectedDevice] = useState<MapDevice | null>(null);
  const [viewMode, setViewMode] = useState<'satellite' | 'street' | 'security'>('security');
  const [realTimeMode, setRealTimeMode] = useState(true);

  const criticalDevices = cityDevices.filter(d => d.status === 'critical').length;
  const warningDevices = cityDevices.filter(d => d.status === 'warning').length;
  const onlineDevices = cityDevices.filter(d => d.status === 'online').length;
  const totalAlerts = cityDevices.reduce((sum, d) => sum + d.alerts, 0);

  useEffect(() => {
    if (realTimeMode) {
      const interval = setInterval(() => {
        console.log('Refreshing city map data...');
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [realTimeMode]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 p-6 max-w-7xl"
      data-testid="city-map-page"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Map className="w-8 h-8 text-primary" />
            Smart City Infrastructure Map
          </h1>
          <p className="text-muted-foreground">
            Real-time monitoring of connected city devices and security systems
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant={realTimeMode ? "default" : "outline"}
            onClick={() => setRealTimeMode(!realTimeMode)}
            data-testid="button-realtime-toggle"
          >
            <Activity className={`w-4 h-4 mr-2 ${realTimeMode ? 'animate-pulse' : ''}`} />
            {realTimeMode ? 'Live' : 'Static'}
          </Button>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-cybersec-attack animate-pulse"></div>
              <div>
                <p className="text-2xl font-bold text-cybersec-attack">{criticalDevices}</p>
                <p className="text-sm text-muted-foreground">Critical</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-cybersec-suspicious"></div>
              <div>
                <p className="text-2xl font-bold text-cybersec-suspicious">{warningDevices}</p>
                <p className="text-sm text-muted-foreground">Warning</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-cybersec-safe"></div>
              <div>
                <p className="text-2xl font-bold text-cybersec-safe">{onlineDevices}</p>
                <p className="text-sm text-muted-foreground">Online</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-destructive" />
              <div>
                <p className="text-2xl font-bold text-destructive">{totalAlerts}</p>
                <p className="text-sm text-muted-foreground">Active Alerts</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Interactive Map */}
        <div className="xl:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="w-5 h-5" />
                  City Infrastructure Overview
                </CardTitle>
                <div className="flex gap-2">
                  {(['satellite', 'street', 'security'] as const).map((mode) => (
                    <Button
                      key={mode}
                      size="sm"
                      variant={viewMode === mode ? "default" : "outline"}
                      onClick={() => setViewMode(mode)}
                      data-testid={`button-view-${mode}`}
                    >
                      {mode === 'satellite' && <Eye className="w-4 h-4 mr-1" />}
                      {mode === 'street' && <Map className="w-4 h-4 mr-1" />}
                      {mode === 'security' && <Shield className="w-4 h-4 mr-1" />}
                      {mode.charAt(0).toUpperCase() + mode.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div 
                className="relative w-full h-[600px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-lg overflow-hidden"
                data-testid="interactive-city-map"
              >
                {/* Map Background */}
                <div className="absolute inset-0 opacity-20">
                  <svg viewBox="0 0 800 600" className="w-full h-full">
                    <defs>
                      <pattern id="cityGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#cityGrid)" />
                    
                    {/* City blocks */}
                    <rect x="100" y="100" width="150" height="80" fill="currentColor" opacity="0.3" />
                    <rect x="300" y="150" width="120" height="100" fill="currentColor" opacity="0.3" />
                    <rect x="500" y="80" width="180" height="120" fill="currentColor" opacity="0.3" />
                    <rect x="50" y="300" width="200" height="150" fill="currentColor" opacity="0.3" />
                    <rect x="350" y="350" width="160" height="120" fill="currentColor" opacity="0.3" />
                    
                    {/* Roads */}
                    <path d="M 0 250 L 800 250" stroke="currentColor" strokeWidth="8" opacity="0.4" />
                    <path d="M 400 0 L 400 600" stroke="currentColor" strokeWidth="8" opacity="0.4" />
                  </svg>
                </div>

                {/* Device Markers */}
                {cityDevices.map((device, index) => {
                  const DeviceIcon = getDeviceIcon(device.type);
                  const x = 100 + (index % 3) * 250 + Math.sin(index) * 50;
                  const y = 100 + Math.floor(index / 3) * 200 + Math.cos(index) * 30;
                  
                  return (
                    <motion.div
                      key={device.id}
                      className="absolute cursor-pointer"
                      style={{ left: x, top: y }}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedDevice(device)}
                      data-testid={`map-device-${device.id}`}
                    >
                      <div className={`relative w-12 h-12 rounded-full ${getStatusColor(device.status)} flex items-center justify-center border-2 border-white shadow-lg`}>
                        <DeviceIcon className="w-6 h-6 text-white" />
                        {device.alerts > 0 && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-white text-xs rounded-full flex items-center justify-center font-bold">
                            {device.alerts}
                          </div>
                        )}
                      </div>
                      <div className="absolute top-14 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                        {device.name}
                      </div>
                    </motion.div>
                  );
                })}

                {/* View Mode Overlay */}
                <div className="absolute top-4 left-4 bg-black bg-opacity-60 text-white px-3 py-2 rounded-md text-sm">
                  📡 {viewMode.charAt(0).toUpperCase() + viewMode.slice(1)} View
                  {realTimeMode && <span className="ml-2 text-cybersec-safe">● LIVE</span>}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Device Details Panel */}
        <div className="space-y-6">
          <Card data-testid="device-details-panel">
            <CardHeader>
              <CardTitle>Device Details</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedDevice ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    {(() => {
                      const DeviceIcon = getDeviceIcon(selectedDevice.type);
                      return (
                        <>
                          <div className={`w-8 h-8 rounded-full ${getStatusColor(selectedDevice.status)} flex items-center justify-center`}>
                            <DeviceIcon className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold" data-testid={`selected-device-name`}>
                              {selectedDevice.name}
                            </h4>
                            <p className="text-sm text-muted-foreground capitalize">
                              {selectedDevice.type} Device
                            </p>
                          </div>
                        </>
                      );
                    })()}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Status:</span>
                      <Badge 
                        variant={selectedDevice.status === 'online' ? 'default' : 'destructive'}
                        className="capitalize"
                      >
                        {selectedDevice.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Active Alerts:</span>
                      <span className={`font-mono ${selectedDevice.alerts > 0 ? 'text-destructive' : 'text-muted-foreground'}`}>
                        {selectedDevice.alerts}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Last Ping:</span>
                      <span className="text-sm font-mono">{selectedDevice.lastPing}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Coordinates:</span>
                      <span className="text-sm font-mono">
                        {selectedDevice.coordinates.join(', ')}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-4">
                    <Button size="sm" variant="outline" data-testid="button-device-scan">
                      <Eye className="w-4 h-4 mr-1" />
                      Deep Scan
                    </Button>
                    <Button size="sm" variant="outline" data-testid="button-device-isolate">
                      <Shield className="w-4 h-4 mr-1" />
                      Isolate
                    </Button>
                    <Button size="sm" variant="outline" data-testid="button-device-restart">
                      <Activity className="w-4 h-4 mr-1" />
                      Restart
                    </Button>
                    <Button size="sm" variant="outline" data-testid="button-device-logs">
                      <Eye className="w-4 h-4 mr-1" />
                      View Logs
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Map className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Click on a device in the map to view details</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" data-testid="button-emergency-lockdown">
                <Shield className="w-4 h-4 mr-2" />
                Emergency Lockdown
              </Button>
              <Button variant="outline" className="w-full justify-start" data-testid="button-system-scan">
                <Activity className="w-4 h-4 mr-2" />
                Full System Scan
              </Button>
              <Button variant="outline" className="w-full justify-start" data-testid="button-generate-report">
                <Eye className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}