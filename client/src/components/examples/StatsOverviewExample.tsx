import StatsOverview from '../StatsOverview';

// todo: remove mock functionality - replace with real stats data
const mockStats = {
  totalDevices: 24,
  safeDevices: 18,
  suspiciousDevices: 3,
  compromisedDevices: 3,
  systemUptime: '99.7%',
  threatsBlocked: 147,
  responseTime: '2.3s',
};

export default function StatsOverviewExample() {
  return <StatsOverview stats={mockStats} />;
}