import ThreatDetectionCard from '../ThreatDetectionCard';

// todo: remove mock functionality - replace with real threat data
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

export default function ThreatDetectionCardExample() {
  return <ThreatDetectionCard threats={mockThreats} />;
}