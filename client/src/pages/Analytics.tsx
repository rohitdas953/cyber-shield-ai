import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Activity,
  Eye,
  Download,
  RefreshCw,
  Calendar,
  Filter,
  AlertTriangle,
  Shield,
  Zap,
  Users
} from 'lucide-react';

// Mock data for analytics
const threatTrendData = [
  { time: '00:00', threats: 12, blocked: 11, allowed: 1 },
  { time: '04:00', threats: 8, blocked: 7, allowed: 1 },
  { time: '08:00', threats: 25, blocked: 22, allowed: 3 },
  { time: '12:00', threats: 45, blocked: 41, allowed: 4 },
  { time: '16:00', threats: 67, blocked: 59, allowed: 8 },
  { time: '20:00', threats: 34, blocked: 31, allowed: 3 },
  { time: '24:00', threats: 18, blocked: 16, allowed: 2 }
];

const deviceStatusData = [
  { name: 'Secure', value: 156, color: 'hsl(var(--chart-2))' },
  { name: 'Warning', value: 23, color: 'hsl(var(--chart-4))' },
  { name: 'Critical', value: 8, color: 'hsl(var(--chart-3))' },
  { name: 'Offline', value: 12, color: 'hsl(var(--muted))' }
];

const attackVectorData = [
  { vector: 'DDoS', count: 45, severity: 'high' },
  { vector: 'Malware', count: 32, severity: 'critical' },
  { vector: 'Phishing', count: 28, severity: 'medium' },
  { vector: 'Brute Force', count: 19, severity: 'high' },
  { vector: 'SQL Injection', count: 15, severity: 'critical' },
  { vector: 'XSS', count: 12, severity: 'medium' }
];

const networkTrafficData = [
  { time: '00:00', inbound: 2.3, outbound: 1.8, anomalous: 0.1 },
  { time: '04:00', inbound: 1.9, outbound: 1.5, anomalous: 0.05 },
  { time: '08:00', inbound: 4.2, outbound: 3.1, anomalous: 0.3 },
  { time: '12:00', inbound: 5.8, outbound: 4.2, anomalous: 0.5 },
  { time: '16:00', inbound: 7.1, outbound: 5.3, anomalous: 0.8 },
  { time: '20:00', inbound: 3.9, outbound: 2.8, anomalous: 0.2 },
  { time: '24:00', inbound: 2.7, outbound: 2.0, anomalous: 0.1 }
];

export default function Analytics() {
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('24h');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
    console.log('Refreshing analytics data...');
  };

  const handleExport = () => {
    console.log('Exporting analytics report...');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 p-6 max-w-7xl"
      data-testid="analytics-page"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-primary" />
            Security Analytics & Intelligence
          </h1>
          <p className="text-muted-foreground">
            Comprehensive insights and metrics for cybersecurity monitoring
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-muted rounded-lg p-1">
            {(['24h', '7d', '30d'] as const).map((range) => (
              <Button
                key={range}
                size="sm"
                variant={timeRange === range ? "default" : "ghost"}
                onClick={() => setTimeRange(range)}
                data-testid={`button-timerange-${range}`}
              >
                {range}
              </Button>
            ))}
          </div>
          <Button variant="outline" onClick={handleRefresh} disabled={refreshing} data-testid="button-refresh">
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="outline" onClick={handleExport} data-testid="button-export">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Threats</p>
                <p className="text-3xl font-bold text-cybersec-attack">1,247</p>
                <p className="text-sm text-cybersec-safe flex items-center mt-1">
                  <TrendingDown className="w-4 h-4 mr-1" />
                  12% from yesterday
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-cybersec-attack" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Blocked Attacks</p>
                <p className="text-3xl font-bold text-cybersec-safe">1,185</p>
                <p className="text-sm text-cybersec-safe flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  95.0% success rate
                </p>
              </div>
              <Shield className="w-8 h-8 text-cybersec-safe" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">System Health</p>
                <p className="text-3xl font-bold text-cybersec-suspicious">87.3%</p>
                <p className="text-sm text-cybersec-suspicious flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  2.1% improvement
                </p>
              </div>
              <Activity className="w-8 h-8 text-cybersec-suspicious" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Response Time</p>
                <p className="text-3xl font-bold text-primary">2.3s</p>
                <p className="text-sm text-cybersec-safe flex items-center mt-1">
                  <TrendingDown className="w-4 h-4 mr-1" />
                  0.8s faster
                </p>
              </div>
              <Zap className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="threats" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="threats">Threat Analysis</TabsTrigger>
          <TabsTrigger value="network">Network Traffic</TabsTrigger>
          <TabsTrigger value="devices">Device Status</TabsTrigger>
          <TabsTrigger value="intelligence">Threat Intel</TabsTrigger>
        </TabsList>

        <TabsContent value="threats" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Threat Trends Over Time */}
            <Card data-testid="threat-trends-chart">
              <CardHeader>
                <CardTitle>Threat Detection Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={threatTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--popover))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px',
                        color: 'hsl(var(--foreground))'
                      }}
                    />
                    <Line type="monotone" dataKey="threats" stroke="hsl(var(--chart-3))" strokeWidth={2} name="Total Threats" />
                    <Line type="monotone" dataKey="blocked" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Blocked" />
                    <Line type="monotone" dataKey="allowed" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Allowed" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Attack Vector Distribution */}
            <Card data-testid="attack-vector-chart">
              <CardHeader>
                <CardTitle>Attack Vector Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={attackVectorData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="vector" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--popover))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px',
                        color: 'hsl(var(--foreground))'
                      }}
                    />
                    <Bar dataKey="count" fill="hsl(var(--chart-1))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Attack Vector Details */}
          <Card>
            <CardHeader>
              <CardTitle>Attack Vector Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {attackVectorData.map((vector) => (
                  <div key={vector.vector} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className={`w-5 h-5 ${
                        vector.severity === 'critical' ? 'text-cybersec-attack' :
                        vector.severity === 'high' ? 'text-destructive' :
                        'text-cybersec-suspicious'
                      }`} />
                      <div>
                        <p className="font-semibold">{vector.vector}</p>
                        <p className="text-sm text-muted-foreground capitalize">{vector.severity} severity</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={vector.severity === 'critical' ? 'destructive' : 'secondary'}>
                        {vector.count} attacks
                      </Badge>
                      <Button size="sm" variant="outline" data-testid={`button-analyze-${vector.vector.toLowerCase().replace(' ', '-')}`}>
                        <Eye className="w-4 h-4 mr-1" />
                        Analyze
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="network" className="space-y-6">
          <Card data-testid="network-traffic-chart">
            <CardHeader>
              <CardTitle>Network Traffic Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={networkTrafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px',
                      color: 'hsl(var(--foreground))'
                    }}
                  />
                  <Area type="monotone" dataKey="inbound" stackId="1" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.6} name="Inbound (GB/s)" />
                  <Area type="monotone" dataKey="outbound" stackId="2" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.6} name="Outbound (GB/s)" />
                  <Area type="monotone" dataKey="anomalous" stackId="3" stroke="hsl(var(--chart-3))" fill="hsl(var(--chart-3))" fillOpacity={0.8} name="Anomalous (GB/s)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-8 h-8 text-cybersec-safe mx-auto mb-3" />
                <p className="text-2xl font-bold">4.2 GB/s</p>
                <p className="text-sm text-muted-foreground">Peak Throughput</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <Activity className="w-8 h-8 text-cybersec-suspicious mx-auto mb-3" />
                <p className="text-2xl font-bold">0.8 GB/s</p>
                <p className="text-sm text-muted-foreground">Anomalous Traffic</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" />
                <p className="text-2xl font-bold">12,847</p>
                <p className="text-sm text-muted-foreground">Active Connections</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="devices" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card data-testid="device-status-chart">
              <CardHeader>
                <CardTitle>Device Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={deviceStatusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {deviceStatusData.map((entry, index) => (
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
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Device Health Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {deviceStatusData.map((status) => (
                  <div key={status.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full`} style={{ backgroundColor: status.color }}></div>
                      <span className="font-medium">{status.name} Devices</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{status.value}</span>
                      <Button size="sm" variant="outline" data-testid={`button-view-${status.name.toLowerCase()}`}>
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="intelligence" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Threat Intelligence Feed</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-cybersec-attack/10 border-l-4 border-cybersec-attack">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-cybersec-attack">Critical IOC Detected</span>
                    <span className="text-xs text-muted-foreground">5m ago</span>
                  </div>
                  <p className="text-sm">Malicious IP 198.51.100.42 associated with APT group</p>
                </div>
                
                <div className="p-3 rounded-lg bg-cybersec-suspicious/10 border-l-4 border-cybersec-suspicious">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-cybersec-suspicious">New Campaign Identified</span>
                    <span className="text-xs text-muted-foreground">12m ago</span>
                  </div>
                  <p className="text-sm">Phishing campaign targeting financial sector detected</p>
                </div>
                
                <div className="p-3 rounded-lg bg-cybersec-safe/10 border-l-4 border-cybersec-safe">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-cybersec-safe">Defense Update</span>
                    <span className="text-xs text-muted-foreground">18m ago</span>
                  </div>
                  <p className="text-sm">Signature database updated with 2,847 new rules</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Global Threat Landscape</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Active Threat Actors</span>
                    <Badge variant="destructive">47 Groups</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">New Vulnerabilities (24h)</span>
                    <Badge variant="secondary">23 CVEs</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Malware Families</span>
                    <Badge variant="outline">1,205 Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Global Risk Level</span>
                    <Badge variant="destructive">ELEVATED</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}