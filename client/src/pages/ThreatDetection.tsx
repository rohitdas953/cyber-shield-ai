import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ShieldAlert, 
  Brain,
  Radar,
  Zap,
  Eye,
  AlertTriangle,
  Shield,
  TrendingUp,
  Activity,
  Search,
  Filter,
  Clock
} from 'lucide-react';

interface AIThreatModel {
  name: string;
  accuracy: number;
  status: 'active' | 'training' | 'disabled';
  lastUpdate: string;
  detectedThreats: number;
}

interface ThreatPattern {
  id: string;
  pattern: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  frequency: number;
  lastSeen: string;
  sources: string[];
}

const aiModels: AIThreatModel[] = [
  { name: 'DeepNet Anomaly Detector', accuracy: 94.2, status: 'active', lastUpdate: '2 mins ago', detectedThreats: 127 },
  { name: 'Behavioral Analysis Engine', accuracy: 91.8, status: 'active', lastUpdate: '30 secs ago', detectedThreats: 89 },
  { name: 'Network Traffic Analyzer', accuracy: 96.1, status: 'training', lastUpdate: '1 hour ago', detectedThreats: 203 },
  { name: 'Malware Signature Scanner', accuracy: 99.1, status: 'active', lastUpdate: '5 mins ago', detectedThreats: 45 },
  { name: 'IoT Device Monitor', accuracy: 88.7, status: 'active', lastUpdate: '45 secs ago', detectedThreats: 156 }
];

const threatPatterns: ThreatPattern[] = [
  { id: '1', pattern: 'Rapid Sequential Login Attempts', severity: 'high', frequency: 47, lastSeen: '12 mins ago', sources: ['192.168.1.105', '10.0.0.23'] },
  { id: '2', pattern: 'Unusual Port Scanning Activity', severity: 'medium', frequency: 23, lastSeen: '8 mins ago', sources: ['External'] },
  { id: '3', pattern: 'Elevated Privilege Escalation', severity: 'critical', frequency: 8, lastSeen: '3 mins ago', sources: ['Internal', 'Admin Panel'] },
  { id: '4', pattern: 'Anomalous Data Transfer Volumes', severity: 'high', frequency: 15, lastSeen: '6 mins ago', sources: ['Database Server'] },
  { id: '5', pattern: 'Suspicious DNS Queries', severity: 'medium', frequency: 34, lastSeen: '1 min ago', sources: ['Multiple Endpoints'] }
];

export default function ThreatDetection() {
  const [selectedModel, setSelectedModel] = useState<AIThreatModel | null>(null);
  const [analysisMode, setAnalysisMode] = useState<'realtime' | 'historical'>('realtime');
  const [scanIntensity, setScanIntensity] = useState(75);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-cybersec-attack border-l-cybersec-attack';
      case 'high': return 'text-destructive border-l-destructive';
      case 'medium': return 'text-cybersec-suspicious border-l-cybersec-suspicious';
      case 'low': return 'text-cybersec-safe border-l-cybersec-safe';
      default: return 'text-muted-foreground border-l-muted';
    }
  };

  const getModelStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-cybersec-safe';
      case 'training': return 'bg-cybersec-suspicious';
      case 'disabled': return 'bg-muted-foreground';
      default: return 'bg-muted';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 p-6 max-w-7xl"
      data-testid="threat-detection-page"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Brain className="w-8 h-8 text-primary" />
            AI Threat Detection Center
          </h1>
          <p className="text-muted-foreground">
            Advanced machine learning models for real-time cybersecurity threat analysis
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant={analysisMode === 'realtime' ? "default" : "outline"}
            onClick={() => {
              setAnalysisMode('realtime');
              console.log('🔴 Switched to Real-time threat analysis mode');
              console.log('⚡ Live monitoring activated');
            }}
            data-testid="button-realtime-analysis"
          >
            <Activity className="w-4 h-4 mr-2" />
            Real-time
          </Button>
          <Button
            variant={analysisMode === 'historical' ? "default" : "outline"}
            onClick={() => {
              setAnalysisMode('historical');
              console.log('📊 Switched to Historical threat analysis mode');
              console.log('🔍 Analyzing past security data');
            }}
            data-testid="button-historical-analysis"
          >
            <Clock className="w-4 h-4 mr-2" />
            Historical
          </Button>
        </div>
      </div>

      <Tabs defaultValue="models" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="models">AI Models</TabsTrigger>
          <TabsTrigger value="patterns">Threat Patterns</TabsTrigger>
          <TabsTrigger value="scanner">Deep Scanner</TabsTrigger>
          <TabsTrigger value="analytics">Intelligence</TabsTrigger>
        </TabsList>

        <TabsContent value="models" className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* AI Models Grid */}
            <div className="xl:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">AI Detection Models</h2>
                <Badge variant="outline" className="text-cybersec-safe">
                  {aiModels.filter(m => m.status === 'active').length} Active
                </Badge>
              </div>
              
              {aiModels.map((model) => (
                <motion.div
                  key={model.name}
                  whileHover={{ scale: 1.02 }}
                  className="cursor-pointer"
                  onClick={() => {
                    setSelectedModel(model);
                    console.log(`🤖 AI Model selected: ${model.name}`);
                    console.log(`📊 Model type: ${model.type}`);
                    console.log(`📈 Accuracy: ${model.accuracy}%`);
                    console.log(`⚡ Status: ${model.status}`);
                  }}
                >
                  <Card className={`hover-elevate ${selectedModel?.name === model.name ? 'ring-2 ring-primary' : ''}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${getModelStatusColor(model.status)}`}></div>
                          <div>
                            <h3 className="font-semibold">{model.name}</h3>
                            <p className="text-sm text-muted-foreground capitalize">{model.status}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="font-mono">
                          {model.accuracy}%
                        </Badge>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Accuracy</span>
                            <span className="font-mono">{model.accuracy}%</span>
                          </div>
                          <Progress value={model.accuracy} className="h-2" />
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Threats Detected:</span>
                            <p className="font-semibold text-cybersec-attack">{model.detectedThreats}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Last Update:</span>
                            <p className="font-mono">{model.lastUpdate}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Model Details Panel */}
            <div>
              <Card data-testid="model-details-panel">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Radar className="w-5 h-5" />
                    Model Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedModel ? (
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">{selectedModel.name}</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Status:</span>
                            <Badge variant={selectedModel.status === 'active' ? 'default' : 'secondary'}>
                              {selectedModel.status}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Accuracy:</span>
                            <span className="font-mono">{selectedModel.accuracy}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Threats Found:</span>
                            <span className="font-mono text-cybersec-attack">{selectedModel.detectedThreats}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Last Training:</span>
                            <span className="font-mono">{selectedModel.lastUpdate}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <Button size="sm" variant="outline" data-testid="button-retrain-model">
                          <Brain className="w-4 h-4 mr-1" />
                          Retrain
                        </Button>
                        <Button size="sm" variant="outline" data-testid="button-configure-model">
                          <Eye className="w-4 h-4 mr-1" />
                          Configure
                        </Button>
                        <Button size="sm" variant="outline" data-testid="button-export-model">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          Export
                        </Button>
                        <Button size="sm" variant="outline" data-testid="button-model-logs">
                          <Activity className="w-4 h-4 mr-1" />
                          View Logs
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Brain className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Select an AI model to view details</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Detected Threat Patterns</h2>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" data-testid="button-filter-patterns">
                <Filter className="w-4 h-4 mr-1" />
                Filter
              </Button>
              <Button size="sm" variant="outline" data-testid="button-search-patterns">
                <Search className="w-4 h-4 mr-1" />
                Search
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {threatPatterns.map((pattern) => (
              <Card key={pattern.id} className={`border-l-4 ${getSeverityColor(pattern.severity)}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <AlertTriangle className={`w-5 h-5 ${getSeverityColor(pattern.severity).split(' ')[0]}`} />
                        <h3 className="font-semibold">{pattern.pattern}</h3>
                        <Badge 
                          variant={pattern.severity === 'critical' ? 'destructive' : 'secondary'}
                          className="capitalize"
                        >
                          {pattern.severity}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Frequency:</span>
                          <p className="font-semibold">{pattern.frequency} events</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Last Seen:</span>
                          <p className="font-mono">{pattern.lastSeen}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Sources:</span>
                          <p className="font-mono">{pattern.sources.length} locations</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Status:</span>
                          <p className="text-cybersec-attack font-semibold">Active</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 ml-4">
                      <Button size="sm" variant="outline" data-testid={`button-analyze-${pattern.id}`}>
                        <Eye className="w-4 h-4 mr-1" />
                        Analyze
                      </Button>
                      <Button size="sm" variant="destructive" data-testid={`button-block-${pattern.id}`}>
                        <Shield className="w-4 h-4 mr-1" />
                        Block
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="scanner" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Deep Security Scanner
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Scan Intensity</span>
                    <span className="font-mono">{scanIntensity}%</span>
                  </div>
                  <Progress value={scanIntensity} className="h-3" />
                  <div className="flex justify-between mt-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => {
                        setScanIntensity(25);
                        console.log('🔍 Scan intensity set to Light (25%)');
                        console.log('⚡ Quick scan mode activated');
                      }}
                      data-testid="button-scan-light"
                    >
                      Light
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => {
                        setScanIntensity(75);
                        console.log('🔍 Scan intensity set to Deep (75%)');
                        console.log('🕵️ Thorough analysis mode activated');
                      }}
                      data-testid="button-scan-deep"
                    >
                      Deep
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => {
                        setScanIntensity(100);
                        console.log('🔍 Scan intensity set to Aggressive (100%)');
                        console.log('🚀 Maximum forensic analysis mode activated');
                        console.log('⚠️ High resource usage mode');
                      }}
                      data-testid="button-scan-aggressive"
                    >
                      Aggressive
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button className="h-16 flex-col" data-testid="button-quick-scan">
                    <Radar className="w-6 h-6 mb-1" />
                    Quick Scan
                  </Button>
                  <Button className="h-16 flex-col" variant="secondary" data-testid="button-full-scan">
                    <Zap className="w-6 h-6 mb-1" />
                    Full Scan
                  </Button>
                  <Button className="h-16 flex-col" variant="outline" data-testid="button-network-scan">
                    <Activity className="w-6 h-6 mb-1" />
                    Network Scan
                  </Button>
                  <Button className="h-16 flex-col" variant="outline" data-testid="button-endpoint-scan">
                    <Shield className="w-6 h-6 mb-1" />
                    Endpoint Scan
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Scan Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Radar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No active scans</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Start a security scan to view results
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-8 h-8 text-cybersec-safe mx-auto mb-3" />
                <p className="text-2xl font-bold text-cybersec-safe">97.3%</p>
                <p className="text-sm text-muted-foreground">Detection Rate</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="w-8 h-8 text-cybersec-suspicious mx-auto mb-3" />
                <p className="text-2xl font-bold text-cybersec-suspicious">2.1s</p>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Shield className="w-8 h-8 text-cybersec-attack mx-auto mb-3" />
                <p className="text-2xl font-bold text-cybersec-attack">1,247</p>
                <p className="text-sm text-muted-foreground">Threats Blocked</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Intelligence Feed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                  <div className="w-2 h-2 rounded-full bg-cybersec-attack animate-pulse"></div>
                  <span className="font-mono text-sm">New botnet C&C server detected: 198.51.100.42</span>
                  <span className="text-xs text-muted-foreground ml-auto">2m ago</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                  <div className="w-2 h-2 rounded-full bg-cybersec-suspicious"></div>
                  <span className="font-mono text-sm">Unusual encryption pattern in network traffic</span>
                  <span className="text-xs text-muted-foreground ml-auto">5m ago</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                  <div className="w-2 h-2 rounded-full bg-cybersec-safe"></div>
                  <span className="font-mono text-sm">Threat signature database updated (45,621 new entries)</span>
                  <span className="text-xs text-muted-foreground ml-auto">12m ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}