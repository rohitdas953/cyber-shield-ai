import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { 
  Shield, 
  ShieldAlert, 
  ShieldX, 
  TrendingUp, 
  TrendingDown,
  Activity,
  Server,
  Users,
  Clock
} from 'lucide-react';

interface StatsData {
  totalDevices: number;
  safeDevices: number;
  suspiciousDevices: number;
  compromisedDevices: number;
  systemUptime: string;
  threatsBlocked: number;
  responseTime: string;
}

interface StatsOverviewProps {
  stats: StatsData;
}

// todo: remove mock functionality - replace with real time-series data
const mockThreatTrends = [
  { time: '00:00', threats: 2, blocked: 2 },
  { time: '04:00', threats: 1, blocked: 1 },
  { time: '08:00', threats: 5, blocked: 4 },
  { time: '12:00', threats: 8, blocked: 7 },
  { time: '16:00', threats: 12, blocked: 10 },
  { time: '20:00', threats: 6, blocked: 6 },
  { time: '24:00', threats: 3, blocked: 3 },
];

// todo: remove mock functionality - replace with real attack type data
const mockAttackTypes = [
  { name: 'DDoS', value: 35, color: 'hsl(var(--chart-1))' },
  { name: 'Malware', value: 25, color: 'hsl(var(--chart-2))' },
  { name: 'Intrusion', value: 20, color: 'hsl(var(--chart-3))' },
  { name: 'Data Breach', value: 15, color: 'hsl(var(--chart-4))' },
  { name: 'Other', value: 5, color: 'hsl(var(--chart-5))' },
];

export default function StatsOverview({ stats }: StatsOverviewProps) {
  const securityHealth = Math.round(
    ((stats.safeDevices / stats.totalDevices) * 100)
  );

  const StatCard = ({ 
    title, 
    value, 
    subtitle, 
    icon: Icon, 
    trend, 
    color = 'text-foreground',
    testId
  }: {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: any;
    trend?: 'up' | 'down';
    color?: string;
    testId: string;
  }) => (
    <Card data-testid={testId}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className={`text-2xl font-bold ${color}`} data-testid={`${testId}-value`}>
              {value}
            </p>
            {subtitle && (
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
          <div className="flex flex-col items-center gap-2">
            <Icon className={`w-8 h-8 ${color}`} />
            {trend && (
              <div className={`flex items-center ${trend === 'up' ? 'text-cybersec-safe' : 'text-cybersec-attack'}`}>
                {trend === 'up' ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6" data-testid="stats-overview">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="System Health"
          value={`${securityHealth}%`}
          subtitle="Overall Security Score"
          icon={Shield}
          trend={securityHealth > 80 ? 'up' : 'down'}
          color={securityHealth > 80 ? 'text-cybersec-safe' : 'text-cybersec-suspicious'}
          testId="card-system-health"
        />
        
        <StatCard
          title="Active Devices"
          value={stats.totalDevices}
          subtitle={`${stats.safeDevices} secure, ${stats.suspiciousDevices + stats.compromisedDevices} at risk`}
          icon={Server}
          testId="card-active-devices"
        />
        
        <StatCard
          title="Threats Blocked"
          value={stats.threatsBlocked}
          subtitle="Last 24 hours"
          icon={ShieldX}
          trend="up"
          color="text-cybersec-attack"
          testId="card-threats-blocked"
        />
        
        <StatCard
          title="Response Time"
          value={stats.responseTime}
          subtitle="Average mitigation time"
          icon={Clock}
          trend="down"
          color="text-cybersec-safe"
          testId="card-response-time"
        />
      </div>

      {/* Device Status Overview */}
      <Card data-testid="device-status-overview">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Device Status Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-4 rounded-lg bg-muted/20 hover-elevate"
              data-testid="status-safe"
            >
              <div className="w-12 h-12 rounded-full bg-cybersec-safe/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-cybersec-safe" />
              </div>
              <div>
                <p className="text-2xl font-bold text-cybersec-safe">{stats.safeDevices}</p>
                <p className="text-sm text-muted-foreground">Safe Devices</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-4 rounded-lg bg-muted/20 hover-elevate"
              data-testid="status-suspicious"
            >
              <div className="w-12 h-12 rounded-full bg-cybersec-suspicious/20 flex items-center justify-center">
                <ShieldAlert className="w-6 h-6 text-cybersec-suspicious" />
              </div>
              <div>
                <p className="text-2xl font-bold text-cybersec-suspicious">{stats.suspiciousDevices}</p>
                <p className="text-sm text-muted-foreground">Suspicious Activity</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-4 rounded-lg bg-muted/20 hover-elevate"
              data-testid="status-compromised"
            >
              <div className="w-12 h-12 rounded-full bg-cybersec-attack/20 flex items-center justify-center">
                <ShieldX className="w-6 h-6 text-cybersec-attack" />
              </div>
              <div>
                <p className="text-2xl font-bold text-cybersec-attack">{stats.compromisedDevices}</p>
                <p className="text-sm text-muted-foreground">Under Attack</p>
              </div>
            </motion.div>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Threat Trends */}
        <Card data-testid="threat-trends-chart">
          <CardHeader>
            <CardTitle>24-Hour Threat Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockThreatTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px',
                    color: 'hsl(var(--foreground))'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="threats"
                  stroke="hsl(var(--chart-3))"
                  strokeWidth={2}
                  name="Threats Detected"
                />
                <Line
                  type="monotone"
                  dataKey="blocked"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  name="Threats Blocked"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Attack Types */}
        <Card data-testid="attack-types-chart">
          <CardHeader>
            <CardTitle>Attack Type Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={mockAttackTypes}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {mockAttackTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px',
                      color: 'hsl(var(--foreground))'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Uptime */}
      <Card data-testid="system-uptime">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">System Uptime</p>
                <p className="text-2xl font-bold text-cybersec-safe" data-testid="uptime-value">
                  {stats.systemUptime}
                </p>
              </div>
            </div>
            <Badge variant="default" className="bg-cybersec-safe text-white">
              Operational
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}