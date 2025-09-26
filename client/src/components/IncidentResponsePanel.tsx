import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { 
  AlertTriangle,
  CheckCircle,
  Clock,
  Play,
  Shield,
  Terminal,
  ChevronRight,
  Activity
} from 'lucide-react';

interface IncidentData {
  id: string;
  title: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'investigating' | 'mitigated' | 'resolved';
  timestamp: string;
  affectedDevices: string[];
  description: string;
  automatedActions: string[];
  manualActions: string[];
  logs: string[];
}

interface IncidentResponsePanelProps {
  incidents: IncidentData[];
}

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'low': return 'bg-cybersec-safe text-white';
    case 'medium': return 'bg-cybersec-suspicious text-black';
    case 'high': return 'bg-cybersec-attack text-white';
    case 'critical': return 'bg-destructive text-destructive-foreground animate-pulse';
    default: return 'bg-muted text-muted-foreground';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'active': return AlertTriangle;
    case 'investigating': return Activity;
    case 'mitigated': return Shield;
    case 'resolved': return CheckCircle;
    default: return Clock;
  }
};

export default function IncidentResponsePanel({ incidents }: IncidentResponsePanelProps) {
  const [executingAction, setExecutingAction] = useState<string | null>(null);

  const handleAutomatedAction = async (incidentId: string, action: string) => {
    setExecutingAction(`${incidentId}-${action}`);
    console.log(`Executing automated action: ${action} for incident ${incidentId}`);
    
    // todo: remove mock functionality - implement real automated response
    await new Promise(resolve => setTimeout(resolve, 2000));
    setExecutingAction(null);
    console.log(`Automated action completed: ${action}`);
  };

  const handleManualAction = (incidentId: string, action: string) => {
    console.log(`Manual action triggered: ${action} for incident ${incidentId}`);
    // todo: remove mock functionality - implement real manual action handling
  };

  return (
    <Card data-testid="incident-response-panel">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-destructive" />
          Incident Response Center
        </CardTitle>
      </CardHeader>
      <CardContent>
        {incidents.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-cybersec-safe mx-auto mb-4" />
            <p className="text-lg font-medium text-cybersec-safe">All Clear</p>
            <p className="text-sm text-muted-foreground">No active incidents</p>
          </div>
        ) : (
          <Accordion type="single" collapsible className="space-y-4">
            {incidents.map((incident) => {
              const StatusIcon = getStatusIcon(incident.status);
              
              return (
                <AccordionItem 
                  key={incident.id} 
                  value={incident.id}
                  className="border border-border rounded-lg"
                  data-testid={`incident-item-${incident.id}`}
                >
                  <AccordionTrigger className="px-4 py-3 hover:bg-muted/50 rounded-t-lg">
                    <div className="flex items-center gap-4 w-full">
                      <StatusIcon className="w-5 h-5 shrink-0" />
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="font-semibold" data-testid={`incident-title-${incident.id}`}>
                            {incident.title}
                          </h4>
                          <Badge 
                            className={`${getSeverityColor(incident.severity)} text-xs`}
                            data-testid={`incident-severity-${incident.id}`}
                          >
                            {incident.severity.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {incident.timestamp} • {incident.affectedDevices.length} devices affected
                        </p>
                      </div>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="px-4 pb-4">
                    <div className="space-y-6">
                      {/* Incident Details */}
                      <div>
                        <h5 className="font-medium mb-2">Description</h5>
                        <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                          {incident.description}
                        </p>
                      </div>

                      {/* Affected Devices */}
                      <div>
                        <h5 className="font-medium mb-2">Affected Devices</h5>
                        <div className="flex flex-wrap gap-2">
                          {incident.affectedDevices.map((device, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {device}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Automated Actions */}
                      <div>
                        <h5 className="font-medium mb-3 flex items-center gap-2">
                          <Play className="w-4 h-4" />
                          Automated Countermeasures
                        </h5>
                        <div className="space-y-2">
                          {incident.automatedActions.map((action, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
                              <div className="flex items-center gap-3">
                                <Terminal className="w-4 h-4" />
                                <span className="text-sm font-mono">{action}</span>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleAutomatedAction(incident.id, action)}
                                disabled={executingAction === `${incident.id}-${action}`}
                                data-testid={`button-auto-action-${incident.id}-${index}`}
                              >
                                {executingAction === `${incident.id}-${action}` ? (
                                  <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
                                  />
                                ) : (
                                  'Execute'
                                )}
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Manual Actions */}
                      <div>
                        <h5 className="font-medium mb-3 flex items-center gap-2">
                          <ChevronRight className="w-4 h-4" />
                          Manual Response Actions
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {incident.manualActions.map((action, index) => (
                            <Button
                              key={index}
                              variant="secondary"
                              size="sm"
                              onClick={() => handleManualAction(incident.id, action)}
                              className="justify-start"
                              data-testid={`button-manual-action-${incident.id}-${index}`}
                            >
                              {action}
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* Security Event Logs */}
                      <div>
                        <h5 className="font-medium mb-3 flex items-center gap-2">
                          <Terminal className="w-4 h-4" />
                          Security Event Logs (Immutable)
                        </h5>
                        <div className="bg-black text-green-400 p-4 rounded-md font-mono text-xs space-y-1 max-h-48 overflow-y-auto">
                          <AnimatePresence>
                            {incident.logs.map((log, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ delay: index * 0.1 }}
                                data-testid={`log-entry-${incident.id}-${index}`}
                              >
                                {log}
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        )}
      </CardContent>
    </Card>
  );
}