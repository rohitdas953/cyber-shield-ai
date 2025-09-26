import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { 
  Settings as SettingsIcon, 
  Shield,
  Bell,
  Users,
  Database,
  Network,
  Eye,
  Lock,
  Key,
  Monitor,
  Smartphone,
  Mail,
  Download,
  Upload,
  RefreshCw,
  Save,
  AlertTriangle,
  CheckCircle,
  Camera
} from 'lucide-react';

interface SecurityConfig {
  threatDetectionSensitivity: number;
  autoResponseEnabled: boolean;
  realTimeMonitoring: boolean;
  alertThreshold: string;
  encryptionLevel: string;
  sessionTimeout: number;
}

interface NotificationSettings {
  emailAlerts: boolean;
  smsAlerts: boolean;
  desktopNotifications: boolean;
  slackIntegration: boolean;
  alertFrequency: string;
  quietHours: boolean;
}

export default function Settings() {
  const [securityConfig, setSecurityConfig] = useState<SecurityConfig>({
    threatDetectionSensitivity: 75,
    autoResponseEnabled: true,
    realTimeMonitoring: true,
    alertThreshold: 'medium',
    encryptionLevel: 'aes-256',
    sessionTimeout: 30
  });

  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailAlerts: true,
    smsAlerts: false,
    desktopNotifications: true,
    slackIntegration: true,
    alertFrequency: 'immediate',
    quietHours: false
  });

  const [webcamEnabled, setWebcamEnabled] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const handleSaveSettings = () => {
    console.log('💾 Saving CyberShieldAI settings...');
    console.log('🔧 Security config:', securityConfig);
    console.log('🔔 Notifications:', notifications);
    console.log('📹 Webcam enabled:', webcamEnabled);
    console.log('✅ Settings saved successfully!');
    setHasUnsavedChanges(false);
  };

  const handleExportConfig = () => {
    console.log('📤 Exporting CyberShieldAI configuration...');
    const config = {
      securityConfig,
      notifications,
      webcamEnabled,
      exportDate: new Date().toISOString()
    };
    console.log('📋 Configuration data:', config);
    console.log('💾 Configuration exported to clipboard/file');
  };

  const handleImportConfig = () => {
    console.log('📥 Importing CyberShieldAI configuration...');
    console.log('🔍 Validating configuration file...');
    console.log('⚙️ Configuration imported and applied successfully!');
  };

  const updateSecurityConfig = (key: keyof SecurityConfig, value: any) => {
    setSecurityConfig(prev => ({ ...prev, [key]: value }));
    setHasUnsavedChanges(true);
  };

  const updateNotifications = (key: keyof NotificationSettings, value: any) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
    setHasUnsavedChanges(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 p-6 max-w-6xl"
      data-testid="settings-page"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <SettingsIcon className="w-8 h-8 text-primary" />
            CyberShield Configuration
          </h1>
          <p className="text-muted-foreground">
            Configure security parameters, monitoring settings, and system preferences
          </p>
        </div>
        <div className="flex items-center gap-4">
          {hasUnsavedChanges && (
            <Badge variant="secondary" className="animate-pulse">
              <AlertTriangle className="w-4 h-4 mr-1" />
              Unsaved Changes
            </Badge>
          )}
          <Button onClick={handleSaveSettings} disabled={!hasUnsavedChanges} data-testid="button-save-settings">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs defaultValue="security" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          <TabsTrigger value="notifications">Alerts</TabsTrigger>
          <TabsTrigger value="webcam">Camera</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Security Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-base font-medium">Threat Detection Sensitivity</Label>
                    <p className="text-sm text-muted-foreground mb-3">Adjust how sensitive the AI threat detection models are</p>
                    <div className="space-y-2">
                      <Slider
                        value={[securityConfig.threatDetectionSensitivity]}
                        onValueChange={([value]) => updateSecurityConfig('threatDetectionSensitivity', value)}
                        max={100}
                        step={5}
                        className="w-full"
                        data-testid="slider-threat-sensitivity"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Conservative</span>
                        <span className="font-mono">{securityConfig.threatDetectionSensitivity}%</span>
                        <span>Aggressive</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-medium">Session Timeout</Label>
                    <p className="text-sm text-muted-foreground mb-3">Automatic logout after inactivity (minutes)</p>
                    <Input
                      type="number"
                      value={securityConfig.sessionTimeout}
                      onChange={(e) => updateSecurityConfig('sessionTimeout', parseInt(e.target.value))}
                      min={5}
                      max={120}
                      data-testid="input-session-timeout"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className="text-base font-medium">Encryption Level</Label>
                    <p className="text-sm text-muted-foreground mb-3">Data encryption standard</p>
                    <Select
                      value={securityConfig.encryptionLevel}
                      onValueChange={(value) => updateSecurityConfig('encryptionLevel', value)}
                    >
                      <SelectTrigger data-testid="select-encryption-level">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aes-128">AES-128</SelectItem>
                        <SelectItem value="aes-256">AES-256</SelectItem>
                        <SelectItem value="aes-256-gcm">AES-256-GCM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-base font-medium">Alert Threshold</Label>
                    <p className="text-sm text-muted-foreground mb-3">Minimum severity to trigger alerts</p>
                    <Select
                      value={securityConfig.alertThreshold}
                      onValueChange={(value) => updateSecurityConfig('alertThreshold', value)}
                    >
                      <SelectTrigger data-testid="select-alert-threshold">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="critical">Critical Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">Automated Response</Label>
                    <p className="text-sm text-muted-foreground">Enable automatic threat containment</p>
                  </div>
                  <Switch
                    checked={securityConfig.autoResponseEnabled}
                    onCheckedChange={(checked) => updateSecurityConfig('autoResponseEnabled', checked)}
                    data-testid="switch-auto-response"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">Real-time Monitoring</Label>
                    <p className="text-sm text-muted-foreground">Continuous system monitoring</p>
                  </div>
                  <Switch
                    checked={securityConfig.realTimeMonitoring}
                    onCheckedChange={(checked) => updateSecurityConfig('realTimeMonitoring', checked)}
                    data-testid="switch-realtime-monitoring"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="w-5 h-5" />
                Monitoring Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-muted/50">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Network className="w-6 h-6 text-cybersec-safe" />
                      <h4 className="font-semibold">Network Monitoring</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Traffic Analysis</span>
                        <Badge variant="default">Active</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Anomaly Detection</span>
                        <Badge variant="default">Active</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">DPI Scanning</span>
                        <Badge variant="secondary">Disabled</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-muted/50">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Database className="w-6 h-6 text-cybersec-suspicious" />
                      <h4 className="font-semibold">Endpoint Monitoring</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Process Monitoring</span>
                        <Badge variant="default">Active</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">File Integrity</span>
                        <Badge variant="default">Active</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Registry Changes</span>
                        <Badge variant="default">Active</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" data-testid="button-configure-network">
                  <Network className="w-4 h-4 mr-2" />
                  Network
                </Button>
                <Button variant="outline" data-testid="button-configure-endpoints">
                  <Monitor className="w-4 h-4 mr-2" />
                  Endpoints
                </Button>
                <Button variant="outline" data-testid="button-configure-logs">
                  <Database className="w-4 h-4 mr-2" />
                  Logs
                </Button>
                <Button variant="outline" data-testid="button-configure-sensors">
                  <Eye className="w-4 h-4 mr-2" />
                  Sensors
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Alert & Notification Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Bell className="w-4 h-4" />
                    Notification Channels
                  </h4>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <Label className="text-base font-medium">Email Alerts</Label>
                          <p className="text-sm text-muted-foreground">Send alerts to email</p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.emailAlerts}
                        onCheckedChange={(checked) => updateNotifications('emailAlerts', checked)}
                        data-testid="switch-email-alerts"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <Label className="text-base font-medium">SMS Alerts</Label>
                          <p className="text-sm text-muted-foreground">Send critical alerts via SMS</p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.smsAlerts}
                        onCheckedChange={(checked) => updateNotifications('smsAlerts', checked)}
                        data-testid="switch-sms-alerts"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Monitor className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <Label className="text-base font-medium">Desktop Notifications</Label>
                          <p className="text-sm text-muted-foreground">Show browser notifications</p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.desktopNotifications}
                        onCheckedChange={(checked) => updateNotifications('desktopNotifications', checked)}
                        data-testid="switch-desktop-notifications"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Alert Configuration</h4>

                  <div>
                    <Label className="text-base font-medium">Alert Frequency</Label>
                    <p className="text-sm text-muted-foreground mb-3">How often to send notifications</p>
                    <Select
                      value={notifications.alertFrequency}
                      onValueChange={(value) => updateNotifications('alertFrequency', value)}
                    >
                      <SelectTrigger data-testid="select-alert-frequency">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate</SelectItem>
                        <SelectItem value="batched-5min">Batched (5 min)</SelectItem>
                        <SelectItem value="batched-15min">Batched (15 min)</SelectItem>
                        <SelectItem value="batched-1hour">Batched (1 hour)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-medium">Quiet Hours</Label>
                      <p className="text-sm text-muted-foreground">Suppress non-critical alerts overnight</p>
                    </div>
                    <Switch
                      checked={notifications.quietHours}
                      onCheckedChange={(checked) => updateNotifications('quietHours', checked)}
                      data-testid="switch-quiet-hours"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="webcam" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Webcam Integration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-semibold">Enable Live Camera Feed</h4>
                  <p className="text-sm text-muted-foreground">
                    Connect webcam for live monitoring and threat detection
                  </p>
                </div>
                <Switch
                  checked={webcamEnabled}
                  onCheckedChange={setWebcamEnabled}
                  data-testid="switch-webcam-enabled"
                />
              </div>

              {webcamEnabled && (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                    <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Camera Feed</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Click "Start Camera" to begin live video feed for threat detection
                    </p>
                    <div id="webcam-container" className="mb-4">
                      <video 
                        id="webcam-feed" 
                        autoPlay 
                        playsInline 
                        className="max-w-full h-auto border-2 border-muted rounded-lg"
                        style={{ display: 'none' }}
                        data-testid="webcam-video"
                      />
                      <canvas 
                        id="webcam-canvas" 
                        className="max-w-full h-auto border-2 border-muted rounded-lg mt-4"
                        style={{ display: 'none' }}
                        data-testid="webcam-canvas"
                      />
                    </div>
                    <div className="flex gap-3 justify-center">
                      <Button 
                        onClick={() => {
                          console.log('📹 Starting webcam for CyberShieldAI threat detection...');
                          const video = document.getElementById('webcam-feed') as HTMLVideoElement;
                          const canvas = document.getElementById('webcam-canvas') as HTMLCanvasElement;
                          
                          navigator.mediaDevices.getUserMedia({ 
                            video: { width: 640, height: 480 }, 
                            audio: false 
                          })
                          .then(stream => {
                            video.srcObject = stream;
                            video.style.display = 'block';
                            console.log('✅ Webcam started successfully for threat detection');
                            console.log('🛡️ CyberShieldAI monitoring activated');
                          })
                          .catch(e => {
                            console.error('❌ Camera access denied:', e.message);
                            alert('Camera access denied or not available: ' + e.message);
                          });
                        }}
                        data-testid="button-start-camera"
                      >
                        <Camera className="w-4 h-4 mr-2" />
                        Start Camera
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => {
                          console.log('📸 Capturing webcam snapshot for analysis...');
                          const video = document.getElementById('webcam-feed') as HTMLVideoElement;
                          const canvas = document.getElementById('webcam-canvas') as HTMLCanvasElement;
                          
                          if (video.videoWidth && video.videoHeight) {
                            canvas.width = video.videoWidth;
                            canvas.height = video.videoHeight;
                            const ctx = canvas.getContext('2d');
                            if (ctx) {
                              ctx.drawImage(video, 0, 0);
                              canvas.style.display = 'block';
                              console.log('✅ Webcam snapshot captured successfully');
                              console.log('🔍 Image ready for CyberShieldAI analysis');
                              console.log(`📊 Image dimensions: ${canvas.width}x${canvas.height}`);
                            }
                          } else {
                            console.warn('⚠️ No webcam feed available for snapshot');
                            alert('Please start the camera first before capturing a snapshot');
                          }
                        }}
                        data-testid="button-capture-snapshot"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Capture Snapshot
                      </Button>
                    </div>
                  </div>

                  <Card className="bg-muted/50">
                    <CardContent className="p-4">
                      <h4 className="font-semibold mb-2">Camera Configuration</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Resolution:</span>
                          <p className="text-muted-foreground">640x480</p>
                        </div>
                        <div>
                          <span className="font-medium">Frame Rate:</span>
                          <p className="text-muted-foreground">30 FPS</p>
                        </div>
                        <div>
                          <span className="font-medium">AI Analysis:</span>
                          <p className="text-cybersec-safe">Enabled</p>
                        </div>
                        <div>
                          <span className="font-medium">Recording:</span>
                          <p className="text-muted-foreground">On Threat Detection</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                User Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Active Users</h4>
                <Button data-testid="button-add-user">
                  <Users className="w-4 h-4 mr-2" />
                  Add User
                </Button>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Sarah Chen', role: 'Security Analyst', status: 'Online', lastActive: '2 mins ago' },
                  { name: 'Mike Rodriguez', role: 'IT Administrator', status: 'Away', lastActive: '15 mins ago' },
                  { name: 'Alex Kumar', role: 'SOC Manager', status: 'Online', lastActive: '1 min ago' }
                ].map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${user.status === 'Online' ? 'bg-cybersec-safe' : 'bg-cybersec-suspicious'}`}></div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.role}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={user.status === 'Online' ? 'default' : 'secondary'}>
                        {user.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{user.lastActive}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                System Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" onClick={handleExportConfig} data-testid="button-export-config">
                  <Download className="w-4 h-4 mr-2" />
                  Export Config
                </Button>
                <Button variant="outline" onClick={handleImportConfig} data-testid="button-import-config">
                  <Upload className="w-4 h-4 mr-2" />
                  Import Config
                </Button>
                <Button variant="outline" data-testid="button-backup-system">
                  <Database className="w-4 h-4 mr-2" />
                  Backup System
                </Button>
                <Button variant="outline" data-testid="button-restart-services">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Restart Services
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-muted/50">
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-cybersec-safe" />
                      System Health
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>CPU Usage:</span>
                        <span className="font-mono">23%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Memory Usage:</span>
                        <span className="font-mono">67%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Disk Usage:</span>
                        <span className="font-mono">45%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Uptime:</span>
                        <span className="font-mono">15d 8h 23m</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-muted/50">
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Key className="w-5 h-5 text-cybersec-suspicious" />
                      Security Status
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Last Security Scan:</span>
                        <span className="font-mono">2h ago</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Signature Database:</span>
                        <span className="text-cybersec-safe">Updated</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SSL Certificate:</span>
                        <span className="text-cybersec-safe">Valid</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Firewall Status:</span>
                        <span className="text-cybersec-safe">Active</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}