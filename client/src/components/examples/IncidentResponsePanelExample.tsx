import IncidentResponsePanel from '../IncidentResponsePanel';

// todo: remove mock functionality - replace with real incident data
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
  },
  {
    id: '2',
    title: 'Malware Detection in IoT Hub',
    severity: 'high' as const,
    status: 'investigating' as const,
    timestamp: '2024-01-15 13:45:12',
    affectedDevices: ['WiFi-Hub-Central'],
    description: 'Malware signature detected in WiFi hub traffic. Potential data exfiltration attempt identified.',
    automatedActions: [
      'Quarantine infected device',
      'Scan adjacent systems',
      'Update antivirus signatures'
    ],
    manualActions: [
      'Forensic analysis',
      'Check data integrity',
      'Update security patches'
    ],
    logs: [
      '[2024-01-15 13:45:12] WARN: Suspicious executable detected in network traffic',
      '[2024-01-15 13:45:15] INFO: Device quarantine initiated',
      '[2024-01-15 13:45:18] INFO: Security scan in progress'
    ]
  }
];

export default function IncidentResponsePanelExample() {
  return <IncidentResponsePanel incidents={mockIncidents} />;
}