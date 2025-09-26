import { useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Shield, 
  ShieldAlert, 
  ShieldX, 
  Camera, 
  Lightbulb, 
  Zap, 
  Wifi,
  Building
} from 'lucide-react';

interface Device {
  id: string;
  type: 'camera' | 'traffic_light' | 'power_grid' | 'wifi' | 'building';
  name: string;
  x: number;
  y: number;
  status: 'safe' | 'suspicious' | 'attack';
  lastUpdate: string;
  threats?: string[];
}

// todo: remove mock functionality - replace with real device data
const mockDevices: Device[] = [
  { id: '1', type: 'camera', name: 'CCTV-North-01', x: 150, y: 80, status: 'safe', lastUpdate: '2 mins ago' },
  { id: '2', type: 'camera', name: 'CCTV-South-02', x: 250, y: 300, status: 'attack', lastUpdate: '30 secs ago', threats: ['DDoS Attack', 'Unauthorized Access'] },
  { id: '3', type: 'traffic_light', name: 'Traffic-Main-St', x: 200, y: 150, status: 'suspicious', lastUpdate: '1 min ago', threats: ['Anomalous Traffic'] },
  { id: '4', type: 'power_grid', name: 'Grid-Station-A', x: 100, y: 200, status: 'safe', lastUpdate: '5 mins ago' },
  { id: '5', type: 'wifi', name: 'WiFi-Hub-Central', x: 300, y: 120, status: 'attack', lastUpdate: '15 secs ago', threats: ['Malware Detection'] },
  { id: '6', type: 'building', name: 'City Hall', x: 180, y: 180, status: 'safe', lastUpdate: '3 mins ago' },
];

const getDeviceIcon = (type: string) => {
  switch (type) {
    case 'camera': return Camera;
    case 'traffic_light': return Lightbulb;
    case 'power_grid': return Zap;
    case 'wifi': return Wifi;
    case 'building': return Building;
    default: return Shield;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'safe': return 'text-cybersec-safe border-cybersec-safe';
    case 'suspicious': return 'text-cybersec-suspicious border-cybersec-suspicious';
    case 'attack': return 'text-cybersec-attack border-cybersec-attack';
    default: return 'text-cybersec-neutral border-cybersec-neutral';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'safe': return Shield;
    case 'suspicious': return ShieldAlert;
    case 'attack': return ShieldX;
    default: return Shield;
  }
};

export default function SmartCityMap() {
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);

  const handleDeviceClick = (device: Device) => {
    setSelectedDevice(device);
    console.log(`Selected device: ${device.name}`);
  };

  return (
    <div className="space-y-4" data-testid="smart-city-map">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Smart City Infrastructure</h2>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cybersec-safe"></div>
            <span className="text-sm">Safe</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cybersec-suspicious"></div>
            <span className="text-sm">Suspicious</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cybersec-attack"></div>
            <span className="text-sm">Attack</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* City Map */}
        <div className="lg:col-span-2">
          <Card data-testid="city-map-container">
            <CardContent className="p-6">
              <svg
                viewBox="0 0 400 350"
                className="w-full h-[400px] border border-border rounded-md bg-muted/20"
                data-testid="city-svg-map"
              >
                {/* City background grid */}
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.3"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                
                {/* City roads */}
                <path d="M 50 175 L 350 175" stroke="hsl(var(--muted-foreground))" strokeWidth="4" opacity="0.6" />
                <path d="M 200 50 L 200 300" stroke="hsl(var(--muted-foreground))" strokeWidth="4" opacity="0.6" />

                {/* Devices */}
                {mockDevices.map((device) => {
                  const DeviceIcon = getDeviceIcon(device.type);
                  const StatusIcon = getStatusIcon(device.status);
                  
                  return (
                    <motion.g
                      key={device.id}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      style={{ cursor: 'pointer' }}
                      onClick={() => handleDeviceClick(device)}
                      data-testid={`device-${device.id}`}
                    >
                      {/* Device background circle */}
                      <circle
                        cx={device.x}
                        cy={device.y}
                        r="20"
                        fill="hsl(var(--card))"
                        stroke={`hsl(var(--chart-${device.status === 'safe' ? '2' : device.status === 'suspicious' ? '4' : '3'}))`}
                        strokeWidth="2"
                        className={device.status === 'attack' ? 'animate-pulse' : ''}
                      />
                      
                      {/* Status indicator */}
                      <circle
                        cx={device.x + 12}
                        cy={device.y - 12}
                        r="6"
                        fill={`hsl(var(--chart-${device.status === 'safe' ? '2' : device.status === 'suspicious' ? '4' : '3'}))`}
                        className={device.status === 'attack' ? 'animate-pulse' : ''}
                      />
                    </motion.g>
                  );
                })}
              </svg>
            </CardContent>
          </Card>
        </div>

        {/* Device Details Panel */}
        <div className="space-y-4">
          <Card data-testid="device-details-panel">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Device Details</h3>
              
              {selectedDevice ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    {(() => {
                      const DeviceIcon = getDeviceIcon(selectedDevice.type);
                      const StatusIcon = getStatusIcon(selectedDevice.status);
                      return (
                        <>
                          <DeviceIcon className="w-8 h-8" />
                          <div>
                            <h4 className="font-medium" data-testid={`device-name-${selectedDevice.id}`}>
                              {selectedDevice.name}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Last update: {selectedDevice.lastUpdate}
                            </p>
                          </div>
                        </>
                      );
                    })()}
                  </div>

                  <div className="flex items-center gap-2">
                    {(() => {
                      const StatusIcon = getStatusIcon(selectedDevice.status);
                      return (
                        <>
                          <StatusIcon className={`w-5 h-5 ${getStatusColor(selectedDevice.status)}`} />
                          <Badge
                            variant={selectedDevice.status === 'safe' ? 'default' : 'destructive'}
                            className="capitalize"
                            data-testid={`device-status-${selectedDevice.id}`}
                          >
                            {selectedDevice.status}
                          </Badge>
                        </>
                      );
                    })()}
                  </div>

                  {selectedDevice.threats && selectedDevice.threats.length > 0 && (
                    <div>
                      <h5 className="font-medium text-destructive mb-2">Active Threats:</h5>
                      <ul className="space-y-1">
                        {selectedDevice.threats.map((threat, index) => (
                          <li key={index} className="text-sm text-muted-foreground font-mono">
                            • {threat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8" data-testid="select-device-message">
                  Click on a device in the map to view details
                </p>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          {selectedDevice && (
            <Card data-testid="quick-actions-panel">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => console.log(`Scanning ${selectedDevice.name}`)}
                    className="p-2 bg-primary text-primary-foreground rounded-md text-sm hover-elevate"
                    data-testid="button-scan-device"
                  >
                    Scan Device
                  </button>
                  <button
                    onClick={() => console.log(`Isolating ${selectedDevice.name}`)}
                    className="p-2 bg-destructive text-destructive-foreground rounded-md text-sm hover-elevate"
                    data-testid="button-isolate-device"
                  >
                    Isolate
                  </button>
                  <button
                    onClick={() => console.log(`Viewing logs for ${selectedDevice.name}`)}
                    className="p-2 bg-secondary text-secondary-foreground rounded-md text-sm hover-elevate"
                    data-testid="button-view-logs"
                  >
                    View Logs
                  </button>
                  <button
                    onClick={() => console.log(`Restarting ${selectedDevice.name}`)}
                    className="p-2 bg-muted text-muted-foreground rounded-md text-sm hover-elevate"
                    data-testid="button-restart-device"
                  >
                    Restart
                  </button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}