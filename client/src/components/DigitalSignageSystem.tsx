import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Monitor, 
  Shield, 
  ShieldAlert, 
  ShieldX, 
  Wifi,
  WifiOff,
  AlertTriangle,
  Zap,
  RotateCcw
} from 'lucide-react';

interface DigitalSign {
  id: string;
  name: string;
  location: string;
  status: 'normal' | 'hacked' | 'offline';
  content: string;
  lastUpdate: string;
}

export default function DigitalSignageSystem() {
  const [selectedSign, setSelectedSign] = useState<string | null>(null);

  // Fetch all digital signs
  const { data: signs = [], isLoading } = useQuery<DigitalSign[]>({
    queryKey: ['/api/digital-signs'],
    refetchInterval: 5000, // Refresh every 5 seconds for real-time updates
  });

  // Mutation to update sign status
  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status, content }: { id: string; status: string; content?: string }) => {
      const response = await apiRequest('POST', `/api/digital-signs/${id}/status`, { status, content });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/digital-signs'] });
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-cybersec-safe border-cybersec-safe';
      case 'hacked': return 'text-cybersec-attack border-cybersec-attack animate-pulse';
      case 'offline': return 'text-muted-foreground border-muted-foreground';
      default: return 'text-cybersec-neutral border-cybersec-neutral';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'normal': return Shield;
      case 'hacked': return ShieldX;
      case 'offline': return WifiOff;
      default: return ShieldAlert;
    }
  };

  const handleStatusChange = (signId: string, newStatus: string) => {
    let content: string | undefined;
    
    if (newStatus === 'hacked') {
      const hackedMessages = [
        'SYSTEM COMPROMISED - UNAUTHORIZED ACCESS DETECTED',
        'WARNING: MALWARE DETECTED - CONTACT SECURITY',
        'HACKED BY ANONYMOUS - YOUR SECURITY IS WEAK',
        'ERROR 404: SECURITY NOT FOUND',
        'ALL YOUR BASE ARE BELONG TO US'
      ];
      content = hackedMessages[Math.floor(Math.random() * hackedMessages.length)];
    } else if (newStatus === 'offline') {
      content = 'SYSTEM OFFLINE - PLEASE CONTACT TECHNICAL SUPPORT';
    }
    
    updateStatusMutation.mutate({ id: signId, status: newStatus, content });
    console.log(`${newStatus === 'hacked' ? 'Hacked' : newStatus === 'offline' ? 'Taken offline' : 'Restored'} digital sign ${signId}`);
  };

  if (isLoading) {
    return (
      <div className="space-y-4" data-testid="digital-signage-loading">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="digital-signage-system">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Smart City Digital Signage</h2>
          <p className="text-muted-foreground">
            Monitor and control digital displays across the city
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cybersec-safe"></div>
            <span className="text-sm">Normal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cybersec-attack animate-pulse"></div>
            <span className="text-sm">Hacked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-muted-foreground"></div>
            <span className="text-sm">Offline</span>
          </div>
        </div>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Monitor className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{signs.length}</p>
                <p className="text-sm text-muted-foreground">Total Signs</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-cybersec-safe" />
              <div>
                <p className="text-2xl font-bold text-cybersec-safe">
                  {signs.filter(s => s.status === 'normal').length}
                </p>
                <p className="text-sm text-muted-foreground">Secure</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <ShieldX className="w-8 h-8 text-cybersec-attack" />
              <div>
                <p className="text-2xl font-bold text-cybersec-attack">
                  {signs.filter(s => s.status === 'hacked').length}
                </p>
                <p className="text-sm text-muted-foreground">Compromised</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <WifiOff className="w-8 h-8 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold text-muted-foreground">
                  {signs.filter(s => s.status === 'offline').length}
                </p>
                <p className="text-sm text-muted-foreground">Offline</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Digital Signs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {signs.map((sign) => {
            const StatusIcon = getStatusIcon(sign.status);
            
            return (
              <motion.div
                key={sign.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <Card 
                  className={`hover-elevate cursor-pointer ${
                    selectedSign === sign.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedSign(selectedSign === sign.id ? null : sign.id)}
                  data-testid={`digital-sign-${sign.id}`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Monitor className="w-5 h-5" />
                        <CardTitle className="text-lg">{sign.name}</CardTitle>
                      </div>
                      <Badge
                        className={`${getStatusColor(sign.status)} capitalize`}
                        data-testid={`sign-status-${sign.id}`}
                      >
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {sign.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{sign.location}</p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Digital Display Simulation */}
                    <div 
                      className={`p-4 rounded-md bg-black text-green-400 font-mono text-sm min-h-[80px] flex items-center justify-center text-center border-2 ${
                        sign.status === 'hacked' ? 'border-cybersec-attack text-cybersec-attack animate-pulse' : 
                        sign.status === 'offline' ? 'border-muted text-muted-foreground' : 
                        'border-cybersec-safe'
                      }`}
                      data-testid={`sign-display-${sign.id}`}
                    >
                      {sign.status === 'offline' ? (
                        <div className="flex items-center gap-2">
                          <WifiOff className="w-4 h-4" />
                          <span>OFFLINE</span>
                        </div>
                      ) : (
                        <div className={sign.status === 'hacked' ? 'animate-pulse' : ''}>
                          {sign.content}
                        </div>
                      )}
                    </div>

                    {/* Control Buttons */}
                    {selectedSign === sign.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="grid grid-cols-2 gap-2 pt-2 border-t"
                      >
                        <Button
                          size="sm"
                          variant={sign.status === 'normal' ? 'default' : 'outline'}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStatusChange(sign.id, 'normal');
                          }}
                          disabled={updateStatusMutation.isPending}
                          data-testid={`button-restore-${sign.id}`}
                        >
                          <Shield className="w-4 h-4 mr-1" />
                          Restore
                        </Button>
                        
                        <Button
                          size="sm"
                          variant={sign.status === 'hacked' ? 'destructive' : 'outline'}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStatusChange(sign.id, 'hacked');
                          }}
                          disabled={updateStatusMutation.isPending}
                          data-testid={`button-hack-${sign.id}`}
                        >
                          <ShieldX className="w-4 h-4 mr-1" />
                          Simulate Hack
                        </Button>
                        
                        <Button
                          size="sm"
                          variant={sign.status === 'offline' ? 'secondary' : 'outline'}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStatusChange(sign.id, 'offline');
                          }}
                          disabled={updateStatusMutation.isPending}
                          data-testid={`button-offline-${sign.id}`}
                        >
                          <WifiOff className="w-4 h-4 mr-1" />
                          Take Offline
                        </Button>
                        
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            queryClient.invalidateQueries({ queryKey: ['/api/digital-signs'] });
                          }}
                          data-testid={`button-refresh-${sign.id}`}
                        >
                          <RotateCcw className="w-4 h-4 mr-1" />
                          Refresh
                        </Button>
                      </motion.div>
                    )}

                    <div className="text-xs text-muted-foreground">
                      Last updated: {new Date(sign.lastUpdate).toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {signs.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Monitor className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg font-medium text-muted-foreground mb-2">
              No Digital Signs Found
            </p>
            <p className="text-sm text-muted-foreground">
              Digital signage system is initializing...
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}