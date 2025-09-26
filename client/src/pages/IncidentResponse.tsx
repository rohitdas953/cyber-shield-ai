import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, 
  AlertTriangle,
  Clock,
  Users,
  Play,
  Pause,
  CheckCircle,
  XCircle,
  FileText,
  Phone,
  Mail,
  Zap,
  Activity,
  Eye,
  Settings
} from 'lucide-react';

interface Incident {
  id: string;
  title: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'investigating' | 'contained' | 'resolved';
  createdAt: string;
  assignee: string;
  affectedSystems: string[];
  description: string;
  timeline: TimelineEvent[];
}

interface TimelineEvent {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  type: 'system' | 'manual' | 'automated';
}

interface PlaybookStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'active' | 'completed' | 'skipped';
  automated: boolean;
  estimatedTime: string;
}

const mockIncidents: Incident[] = [
  {
    id: 'INC-2024-001',
    title: 'Ransomware Detection - City Hall Network',
    severity: 'critical',
    status: 'investigating',
    createdAt: '2024-09-26T08:15:00Z',
    assignee: 'Sarah Chen',
    affectedSystems: ['City Hall LAN', 'Public Records DB', 'Email Server'],
    description: 'Suspicious encryption activity detected across multiple city hall systems',
    timeline: [
      { id: '1', timestamp: '08:15', action: 'Automated alert triggered by anomaly detection', user: 'System', type: 'system' },
      { id: '2', timestamp: '08:17', action: 'Network segments automatically isolated', user: 'AutoResponse', type: 'automated' },
      { id: '3', timestamp: '08:20', action: 'Incident assigned to security team', user: 'Sarah Chen', type: 'manual' },
      { id: '4', timestamp: '08:25', action: 'Forensic analysis initiated', user: 'Sarah Chen', type: 'manual' }
    ]
  },
  {
    id: 'INC-2024-002',
    title: 'DDoS Attack on Traffic Management System',
    severity: 'high',
    status: 'contained',
    createdAt: '2024-09-26T07:45:00Z',
    assignee: 'Mike Rodriguez',
    affectedSystems: ['Traffic Control Center', 'Smart Traffic Lights'],
    description: 'Large-scale DDoS attack targeting traffic management infrastructure',
    timeline: [
      { id: '1', timestamp: '07:45', action: 'Traffic system performance degradation detected', user: 'System', type: 'system' },
      { id: '2', timestamp: '07:46', action: 'DDoS mitigation activated', user: 'AutoResponse', type: 'automated' },
      { id: '3', timestamp: '07:50', action: 'Attack successfully mitigated', user: 'System', type: 'automated' }
    ]
  },
  {
    id: 'INC-2024-003', 
    title: 'Unauthorized Access to CCTV System',
    severity: 'medium',
    status: 'resolved',
    createdAt: '2024-09-26T06:30:00Z',
    assignee: 'Alex Kumar',
    affectedSystems: ['Downtown CCTV Hub', 'Video Analytics Server'],
    description: 'Suspicious login attempts from unknown IP addresses',
    timeline: [
      { id: '1', timestamp: '06:30', action: 'Multiple failed login attempts detected', user: 'System', type: 'system' },
      { id: '2', timestamp: '06:32', action: 'Source IP addresses blocked', user: 'AutoResponse', type: 'automated' },
      { id: '3', timestamp: '06:45', action: 'Security patches applied', user: 'Alex Kumar', type: 'manual' },
      { id: '4', timestamp: '07:15', action: 'Incident resolved and closed', user: 'Alex Kumar', type: 'manual' }
    ]
  }
];

const playbookSteps: PlaybookStep[] = [
  { id: '1', title: 'Initial Assessment', description: 'Evaluate threat scope and severity', status: 'completed', automated: false, estimatedTime: '10 min' },
  { id: '2', title: 'Containment', description: 'Isolate affected systems', status: 'completed', automated: true, estimatedTime: '5 min' },
  { id: '3', title: 'Evidence Collection', description: 'Gather forensic evidence', status: 'active', automated: false, estimatedTime: '30 min' },
  { id: '4', title: 'Threat Analysis', description: 'Analyze attack vectors and TTPs', status: 'pending', automated: false, estimatedTime: '45 min' },
  { id: '5', title: 'Eradication', description: 'Remove threat from all systems', status: 'pending', automated: false, estimatedTime: '60 min' },
  { id: '6', title: 'Recovery', description: 'Restore normal operations', status: 'pending', automated: false, estimatedTime: '90 min' },
  { id: '7', title: 'Post-Incident Review', description: 'Document lessons learned', status: 'pending', automated: false, estimatedTime: '30 min' }
];

export default function IncidentResponse() {
  const [selectedIncident, setSelectedIncident] = useState<Incident>(mockIncidents[0]);
  const [playbookRunning, setPlaybookRunning] = useState(false);
  
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-cybersec-attack bg-cybersec-attack/10 border-cybersec-attack';
      case 'high': return 'text-destructive bg-destructive/10 border-destructive';
      case 'medium': return 'text-cybersec-suspicious bg-cybersec-suspicious/10 border-cybersec-suspicious';
      case 'low': return 'text-cybersec-safe bg-cybersec-safe/10 border-cybersec-safe';
      default: return 'text-muted-foreground bg-muted/10 border-muted';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-destructive';
      case 'investigating': return 'text-cybersec-suspicious';
      case 'contained': return 'text-cybersec-suspicious';
      case 'resolved': return 'text-cybersec-safe';
      default: return 'text-muted-foreground';
    }
  };

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-cybersec-safe" />;
      case 'active': return <Activity className="w-5 h-5 text-cybersec-suspicious animate-pulse" />;
      case 'skipped': return <XCircle className="w-5 h-5 text-muted-foreground" />;
      default: return <Clock className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const togglePlaybook = () => {
    const newRunningState = !playbookRunning;
    setPlaybookRunning(newRunningState);
    
    if (newRunningState) {
      console.log('🚀 Starting CyberShieldAI incident response playbook...');
      console.log('🛡️ Automated threat response activated');
      console.log('📋 Following security protocol checklist');
    } else {
      console.log('⏸️ Pausing incident response playbook');
      console.log('🔄 Manual intervention mode enabled');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 p-6 max-w-7xl"
      data-testid="incident-response-page"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Shield className="w-8 h-8 text-primary" />
            Incident Response Center
          </h1>
          <p className="text-muted-foreground">
            Coordinate and manage cybersecurity incident response operations
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="destructive" className="animate-pulse">
            3 Active Incidents
          </Badge>
          <Button variant="destructive" data-testid="button-emergency-alert">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Emergency Alert
          </Button>
        </div>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="incidents">Active Incidents</TabsTrigger>
          <TabsTrigger value="playbook">Response Playbook</TabsTrigger>
          <TabsTrigger value="communications">Communications</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Incidents</p>
                    <p className="text-3xl font-bold text-cybersec-attack">3</p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-cybersec-attack" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg Response Time</p>
                    <p className="text-3xl font-bold text-cybersec-suspicious">8.2m</p>
                  </div>
                  <Clock className="w-8 h-8 text-cybersec-suspicious" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Team Members</p>
                    <p className="text-3xl font-bold text-primary">12</p>
                  </div>
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                    <p className="text-3xl font-bold text-cybersec-safe">94.8%</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-cybersec-safe" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Incidents */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Incidents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockIncidents.map((incident) => (
                  <div key={incident.id} className={`p-4 rounded-lg border-l-4 ${getSeverityColor(incident.severity)}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-semibold">{incident.id}</span>
                          <Badge variant={incident.severity === 'critical' ? 'destructive' : 'secondary'}>
                            {incident.severity}
                          </Badge>
                          <Badge variant="outline" className={getStatusColor(incident.status)}>
                            {incident.status}
                          </Badge>
                        </div>
                        <h4 className="font-medium mb-1">{incident.title}</h4>
                        <p className="text-sm text-muted-foreground">{incident.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm">
                          <span><strong>Assignee:</strong> {incident.assignee}</span>
                          <span><strong>Affected:</strong> {incident.affectedSystems.length} systems</span>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setSelectedIncident(incident)}
                        data-testid={`button-view-${incident.id}`}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="incidents" className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Incident Details: {selectedIncident.id}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Severity:</span>
                      <Badge className={`ml-2 ${getSeverityColor(selectedIncident.severity)}`}>
                        {selectedIncident.severity}
                      </Badge>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Status:</span>
                      <Badge variant="outline" className={`ml-2 ${getStatusColor(selectedIncident.status)}`}>
                        {selectedIncident.status}
                      </Badge>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Assignee:</span>
                      <span className="ml-2 font-medium">{selectedIncident.assignee}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Created:</span>
                      <span className="ml-2 font-mono">{new Date(selectedIncident.createdAt).toLocaleString()}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Description</h4>
                    <p className="text-muted-foreground">{selectedIncident.description}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Affected Systems</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedIncident.affectedSystems.map((system) => (
                        <Badge key={system} variant="outline">{system}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Incident Timeline</h4>
                    <div className="space-y-3">
                      {selectedIncident.timeline.map((event) => (
                        <div key={event.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                          <div className={`w-3 h-3 rounded-full mt-1 ${
                            event.type === 'system' ? 'bg-primary' :
                            event.type === 'automated' ? 'bg-cybersec-safe' :
                            'bg-cybersec-suspicious'
                          }`}></div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-mono text-sm">{event.timestamp}</span>
                              <Badge variant="outline">{event.type}</Badge>
                            </div>
                            <p className="text-sm">{event.action}</p>
                            <p className="text-xs text-muted-foreground">by {event.user}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" data-testid="button-escalate-incident">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Escalate Incident
                  </Button>
                  <Button variant="outline" className="w-full justify-start" data-testid="button-assign-team">
                    <Users className="w-4 h-4 mr-2" />
                    Assign Team Member
                  </Button>
                  <Button variant="outline" className="w-full justify-start" data-testid="button-add-evidence">
                    <FileText className="w-4 h-4 mr-2" />
                    Add Evidence
                  </Button>
                  <Button variant="outline" className="w-full justify-start" data-testid="button-create-report">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Contact Emergency Services</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="destructive" className="w-full justify-start" data-testid="button-call-law-enforcement">
                    <Phone className="w-4 h-4 mr-2" />
                    Law Enforcement
                  </Button>
                  <Button variant="outline" className="w-full justify-start" data-testid="button-notify-stakeholders">
                    <Mail className="w-4 h-4 mr-2" />
                    Notify Stakeholders
                  </Button>
                  <Button variant="outline" className="w-full justify-start" data-testid="button-media-response">
                    <Users className="w-4 h-4 mr-2" />
                    Media Response Team
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="playbook" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Incident Response Playbook</h2>
            <div className="flex items-center gap-4">
              <Button
                variant={playbookRunning ? "destructive" : "default"}
                onClick={togglePlaybook}
                data-testid="button-toggle-playbook"
              >
                {playbookRunning ? (
                  <>
                    <Pause className="w-4 h-4 mr-2" />
                    Pause Playbook
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Start Playbook
                  </>
                )}
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Response Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Overall Progress</span>
                    <span>2 of 7 steps completed</span>
                  </div>
                  <Progress value={28.6} className="h-2" />
                </div>

                <div className="space-y-3">
                  {playbookSteps.map((step, index) => (
                    <div key={step.id} className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                          {index + 1}
                        </span>
                        {getStepIcon(step.status)}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{step.title}</h4>
                          {step.automated && <Badge variant="secondary">Automated</Badge>}
                        </div>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">Estimated: {step.estimatedTime}</p>
                      </div>

                      <div className="flex gap-2">
                        {step.status === 'pending' && (
                          <Button size="sm" variant="outline" data-testid={`button-start-step-${step.id}`}>
                            <Play className="w-4 h-4" />
                          </Button>
                        )}
                        {step.status === 'active' && (
                          <Button size="sm" variant="outline" data-testid={`button-complete-step-${step.id}`}>
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        )}
                        <Button size="sm" variant="outline" data-testid={`button-configure-step-${step.id}`}>
                          <Settings className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="communications" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Internal Communications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold">Security Team</span>
                      <span className="text-xs text-muted-foreground">5m ago</span>
                    </div>
                    <p className="text-sm">Containment phase completed. Moving to evidence collection.</p>
                  </div>
                  
                  <div className="p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold">IT Operations</span>
                      <span className="text-xs text-muted-foreground">12m ago</span>
                    </div>
                    <p className="text-sm">Network segments have been isolated. Backup systems are operational.</p>
                  </div>
                  
                  <div className="p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold">Management</span>
                      <span className="text-xs text-muted-foreground">18m ago</span>
                    </div>
                    <p className="text-sm">Incident severity confirmed as CRITICAL. All hands on deck.</p>
                  </div>
                </div>

                <Button className="w-full" data-testid="button-send-update">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Status Update
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>External Communications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" data-testid="button-notify-authorities">
                    <Phone className="w-4 h-4 mr-2" />
                    Notify Authorities
                  </Button>
                  <Button variant="outline" data-testid="button-contact-vendors">
                    <Users className="w-4 h-4 mr-2" />
                    Contact Vendors
                  </Button>
                  <Button variant="outline" data-testid="button-public-notice">
                    <FileText className="w-4 h-4 mr-2" />
                    Public Notice
                  </Button>
                  <Button variant="outline" data-testid="button-media-statement">
                    <Mail className="w-4 h-4 mr-2" />
                    Media Statement
                  </Button>
                </div>

                <Card className="bg-destructive/10 border-destructive/20">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                      <span className="font-semibold text-destructive">Critical Communication Required</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      City services may be affected. Public notification required within 30 minutes.
                    </p>
                    <Button size="sm" className="mt-3" data-testid="button-emergency-broadcast">
                      <Zap className="w-4 h-4 mr-2" />
                      Emergency Broadcast
                    </Button>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}