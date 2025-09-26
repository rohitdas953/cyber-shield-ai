import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  ShieldAlert, 
  ShieldX, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface ThreatData {
  id: string;
  deviceName: string;
  threatType: string;
  severity: 'safe' | 'suspicious' | 'attack';
  confidence: number;
  timestamp: string;
  description: string;
  sourceIP?: string;
  targetPort?: number;
  status: 'active' | 'mitigated' | 'investigating';
}

interface ThreatDetectionCardProps {
  threats: ThreatData[];
}

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'safe': return 'text-cybersec-safe border-l-cybersec-safe';
    case 'suspicious': return 'text-cybersec-suspicious border-l-cybersec-suspicious';
    case 'attack': return 'text-cybersec-attack border-l-cybersec-attack';
    default: return 'text-cybersec-neutral border-l-cybersec-neutral';
  }
};

const getSeverityIcon = (severity: string) => {
  switch (severity) {
    case 'safe': return CheckCircle;
    case 'suspicious': return AlertTriangle;
    case 'attack': return XCircle;
    default: return Shield;
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'active': return ShieldX;
    case 'mitigated': return Shield;
    case 'investigating': return ShieldAlert;
    default: return Clock;
  }
};

export default function ThreatDetectionCard({ threats }: ThreatDetectionCardProps) {
  const [expandedThreat, setExpandedThreat] = useState<string | null>(null);

  const handleThreatAction = (threatId: string, action: string) => {
    console.log(`${action} threat ${threatId}`);
    // todo: remove mock functionality - implement real threat response
  };

  const toggleExpanded = (threatId: string) => {
    setExpandedThreat(expandedThreat === threatId ? null : threatId);
  };

  return (
    <Card data-testid="threat-detection-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-primary" />
          AI Threat Detection Engine
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {threats.length === 0 ? (
          <div className="text-center py-8">
            <Shield className="w-12 h-12 text-cybersec-safe mx-auto mb-4" />
            <p className="text-lg font-medium text-cybersec-safe">All Systems Secure</p>
            <p className="text-sm text-muted-foreground">No threats detected</p>
          </div>
        ) : (
          threats.map((threat) => {
            const SeverityIcon = getSeverityIcon(threat.severity);
            const StatusIcon = getStatusIcon(threat.status);
            
            return (
              <motion.div
                key={threat.id}
                layout
                className={`border-l-4 p-4 rounded-r-md bg-card ${getSeverityColor(threat.severity)}`}
                data-testid={`threat-item-${threat.id}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <SeverityIcon className={`w-5 h-5 ${getSeverityColor(threat.severity).split(' ')[0]}`} />
                      <div>
                        <h4 className="font-semibold" data-testid={`threat-type-${threat.id}`}>
                          {threat.threatType}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {threat.deviceName} • {threat.timestamp}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <Badge
                        variant={threat.severity === 'safe' ? 'default' : 'destructive'}
                        className="capitalize"
                        data-testid={`threat-severity-${threat.id}`}
                      >
                        {threat.severity}
                      </Badge>
                      <div className="flex items-center gap-2">
                        <StatusIcon className="w-4 h-4" />
                        <span className="text-sm capitalize">{threat.status}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Confidence Level</span>
                        <span className="text-sm font-mono" data-testid={`confidence-${threat.id}`}>
                          {threat.confidence}%
                        </span>
                      </div>
                      <Progress 
                        value={threat.confidence} 
                        className="h-2"
                        data-testid={`confidence-progress-${threat.id}`}
                      />
                    </div>

                    {expandedThreat === threat.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3 pt-3 border-t border-border"
                        data-testid={`threat-details-${threat.id}`}
                      >
                        <p className="text-sm text-foreground">{threat.description}</p>
                        
                        {(threat.sourceIP || threat.targetPort) && (
                          <div className="grid grid-cols-2 gap-4 text-sm font-mono">
                            {threat.sourceIP && (
                              <div>
                                <span className="text-muted-foreground">Source IP:</span>
                                <br />
                                <span className="text-cybersec-attack">{threat.sourceIP}</span>
                              </div>
                            )}
                            {threat.targetPort && (
                              <div>
                                <span className="text-muted-foreground">Target Port:</span>
                                <br />
                                <span className="text-cybersec-suspicious">{threat.targetPort}</span>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="flex gap-2 pt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleThreatAction(threat.id, 'investigate')}
                            data-testid={`button-investigate-${threat.id}`}
                          >
                            Investigate
                          </Button>
                          {threat.status === 'active' && (
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleThreatAction(threat.id, 'mitigate')}
                              data-testid={`button-mitigate-${threat.id}`}
                            >
                              Mitigate
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => handleThreatAction(threat.id, 'dismiss')}
                            data-testid={`button-dismiss-${threat.id}`}
                          >
                            Dismiss
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleExpanded(threat.id)}
                    className="ml-2 shrink-0"
                    data-testid={`button-expand-${threat.id}`}
                  >
                    {expandedThreat === threat.id ? 'Less' : 'More'}
                  </Button>
                </div>
              </motion.div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}