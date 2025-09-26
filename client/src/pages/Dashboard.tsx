import { motion } from 'framer-motion';
import SmartCityMap from '@/components/SmartCityMap';
import ThreatDetectionCard from '@/components/ThreatDetectionCard';
import StatsOverview from '@/components/StatsOverview';
import IncidentResponsePanel from '@/components/IncidentResponsePanel';
import DigitalSignageMonitor from '@/components/DigitalSignageMonitor';

// todo: remove mock functionality - replace with real-time API data
const mockStats = {
  totalDevices: 24,
  safeDevices: 18,
  suspiciousDevices: 3,
  compromisedDevices: 3,
  systemUptime: '99.7%',
  threatsBlocked: 147,
  responseTime: '2.3s',
};

const mockThreats = [
  {
    id: '1',
    deviceName: 'CCTV-North-01',
    threatType: 'DDoS Attack Detected',
    severity: 'attack' as const,
    confidence: 95,
    timestamp: '2 mins ago',
    description: 'Unusual traffic patterns detected from multiple IP addresses targeting camera feed endpoints.',
    sourceIP: '192.168.1.105',
    targetPort: 8080,
    status: 'active' as const,
  },
  {
    id: '2', 
    deviceName: 'Traffic-Main-St',
    threatType: 'Anomalous Network Activity',
    severity: 'suspicious' as const,
    confidence: 75,
    timestamp: '5 mins ago',
    description: 'Traffic light control system showing irregular communication patterns.',
    status: 'investigating' as const,
  },
  {
    id: '3',
    deviceName: 'WiFi-Hub-Central', 
    threatType: 'Malware Signature Match',
    severity: 'attack' as const,
    confidence: 88,
    timestamp: '15 secs ago',
    description: 'Known malware signature detected in network traffic. Immediate action required.',
    sourceIP: '10.0.0.45',
    targetPort: 443,
    status: 'active' as const,
  }
];

const mockIncidents = [
  {
    id: '1',
    title: 'Critical DDoS Attack on CCTV Network',
    severity: 'critical' as const,
    status: 'active' as const,
    timestamp: '2024-01-15 14:30:25',
    affectedDevices: ['CCTV-North-01', 'CCTV-South-02', 'CCTV-East-03'],
    description: 'Multiple CCTV cameras experiencing coordinated DDoS attack from botnet. Traffic overwhelming network bandwidth and causing service disruption.',
    automatedActions: [
      'Block suspicious IP ranges',
      'Increase rate limiting',
      'Activate DDoS protection',
      'Isolate affected network segment'
    ],
    manualActions: [
      'Contact ISP for upstream filtering',
      'Review firewall rules',
      'Update security policies',
      'Notify stakeholders'
    ],
    logs: [
      '[2024-01-15 14:30:25] ALERT: High traffic volume detected from 192.168.1.105',
      '[2024-01-15 14:30:26] INFO: Automated rate limiting activated',
      '[2024-01-15 14:30:28] WARN: Device CCTV-North-01 response time degraded',
      '[2024-01-15 14:30:30] CRIT: Service availability below 90% threshold',
      '[2024-01-15 14:30:32] INFO: DDoS protection filters deployed'
    ]
  }
];

export default function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8 p-6 max-w-7xl"
      data-testid="dashboard-page"
    >
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          CyberShield Command Center
        </h1>
        <p className="text-muted-foreground">
          Real-time monitoring and threat detection for smart city infrastructure
        </p>
      </div>

      {/* Stats Overview */}
      <StatsOverview stats={mockStats} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Left Column - Map and Threats */}
        <div className="space-y-8">
          <SmartCityMap />
          <ThreatDetectionCard threats={mockThreats} />
          <DigitalSignageMonitor />
        </div>

        {/* Right Column - Incident Response */}
        <div>
          <IncidentResponsePanel incidents={mockIncidents} />
        </div>
      </div>

      {/* Webcam Integration Placeholder */}
      <div className="mt-8 p-6 border-2 border-dashed border-border rounded-lg text-center bg-muted/20">
        <h3 className="text-lg font-semibold mb-2">Webcam Integration Ready</h3>
        <p className="text-muted-foreground mb-4">
          Connect your friend's webcam API endpoint here for live video analysis
        </p>
        <div className="bg-muted p-4 rounded-md font-mono text-sm">
          // Endpoint: /api/webcam/connect<br />
          // Status: Awaiting integration
        </div>
      </div>
    </motion.div>
  );
}