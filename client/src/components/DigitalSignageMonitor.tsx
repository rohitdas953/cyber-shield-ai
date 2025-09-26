import { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Monitor, 
  Shield, 
  ShieldAlert, 
  ShieldX, 
  AlertTriangle,
  CheckCircle,
  Eye,
  Activity
} from 'lucide-react';

interface SignageSecurityStatus {
  signId: string;
  name: string;
  location: string;
  isCompromised: boolean;
  status: string;
  riskLevel: 'low' | 'medium' | 'high';
  lastUpdate: string;
  currentContent?: string;
}

interface SignageBulkSecurity {
  summary: {
    totalSigns: number;
    compromisedSigns: number;
    highRiskSigns: number;
    mediumRiskSigns: number;
    lowRiskSigns: number;
    lastScanTime: string;
  };
  signs: SignageSecurityStatus[];
}

// Convert digital signage security data to threat format for CyberShield
const convertToThreatData = (securityData: SignageSecurityStatus[]) => {
  return securityData
    .filter(sign => sign.isCompromised || sign.riskLevel === 'medium')
    .map(sign => ({
      id: `signage-${sign.signId}`,
      deviceName: sign.name,
      threatType: sign.isCompromised ? 'Digital Signage Compromise' : 'Suspicious Signage Content',
      severity: sign.riskLevel === 'high' ? 'attack' as const : 'suspicious' as const,
      confidence: sign.isCompromised ? 95 : 75,
      timestamp: new Date(sign.lastUpdate).toLocaleString(),
      description: sign.isCompromised 
        ? `Digital sign ${sign.name} at ${sign.location} has been compromised. Unauthorized content detected.`
        : `Digital sign ${sign.name} showing suspicious content that may indicate security issues.`,
      sourceIP: undefined, // Digital signs don't have traditional source IPs
      targetPort: undefined,
      status: 'active' as const,
      location: sign.location,
      currentContent: sign.currentContent
    }));
};

export default function DigitalSignageMonitor() {
  const [expandedSign, setExpandedSign] = useState<string | null>(null);

  // Fetch bulk security status for all digital signs
  const { data: bulkSecurity, isLoading, error } = useQuery<SignageBulkSecurity>({
    queryKey: ['/api/digital-signs/security/bulk-check'],
    refetchInterval: 10000, // Check every 10 seconds for security updates
  });

  const getRiskIcon = (riskLevel: string, isCompromised: boolean) => {
    if (isCompromised) return ShieldX;
    switch (riskLevel) {
      case 'high': return ShieldAlert;
      case 'medium': return AlertTriangle;
      case 'low': return Shield;
      default: return CheckCircle;
    }
  };

  const getRiskColor = (riskLevel: string, isCompromised: boolean) => {
    if (isCompromised) return 'text-cybersec-attack border-cybersec-attack';
    switch (riskLevel) {
      case 'high': return 'text-cybersec-attack border-cybersec-attack';
      case 'medium': return 'text-cybersec-suspicious border-cybersec-suspicious';
      case 'low': return 'text-cybersec-safe border-cybersec-safe';
      default: return 'text-cybersec-neutral border-cybersec-neutral';
    }
  };

  const handleInvestigateSign = (signId: string) => {
    console.log(`Investigating digital sign security incident: ${signId}`);
    // todo: remove mock functionality - implement real investigation workflow
  };

  if (isLoading) {
    return (
      <Card data-testid="signage-monitor-loading">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="w-5 h-5 animate-pulse" />
            Digital Signage Security Monitor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !bulkSecurity) {
    return (
      <Card data-testid="signage-monitor-error">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldX className="w-5 h-5 text-destructive" />
            Digital Signage Security Monitor - Connection Error
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Unable to connect to digital signage security monitoring system.
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-2"
            onClick={() => window.location.reload()}
            data-testid="button-retry-connection"
          >
            Retry Connection
          </Button>
        </CardContent>
      </Card>
    );
  }

  const { summary, signs } = bulkSecurity;
  const compromisedSigns = signs.filter(sign => sign.isCompromised);
  const suspiciousSigns = signs.filter(sign => sign.riskLevel === 'medium' && !sign.isCompromised);

  return (
    <Card data-testid="digital-signage-monitor">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Monitor className="w-6 h-6 text-primary" />
          Digital Signage Security Monitor
        </CardTitle>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>Last scan: {new Date(summary.lastScanTime).toLocaleString()}</span>
          <Badge variant="outline" className="text-xs">
            <Activity className="w-3 h-3 mr-1" />
            Auto-monitoring
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Security Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 rounded-lg bg-muted/30">
            <p className="text-2xl font-bold">{summary.totalSigns}</p>
            <p className="text-sm text-muted-foreground">Total Signs</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-cybersec-safe/10">
            <p className="text-2xl font-bold text-cybersec-safe">{summary.lowRiskSigns}</p>
            <p className="text-sm text-muted-foreground">Secure</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-cybersec-suspicious/10">
            <p className="text-2xl font-bold text-cybersec-suspicious">{summary.mediumRiskSigns}</p>
            <p className="text-sm text-muted-foreground">Suspicious</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-cybersec-attack/10">
            <p className="text-2xl font-bold text-cybersec-attack">{summary.compromisedSigns}</p>
            <p className="text-sm text-muted-foreground">Compromised</p>
          </div>
        </div>

        {/* Compromised Signs - High Priority */}
        {compromisedSigns.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-cybersec-attack flex items-center gap-2">
              <ShieldX className="w-5 h-5" />
              Critical Security Alerts ({compromisedSigns.length})
            </h3>
            {compromisedSigns.map((sign) => {
              const RiskIcon = getRiskIcon(sign.riskLevel, sign.isCompromised);
              
              return (
                <motion.div
                  key={sign.signId}
                  layout
                  className={`border-l-4 p-4 rounded-r-md bg-card ${getRiskColor(sign.riskLevel, sign.isCompromised)} animate-pulse`}
                  data-testid={`compromised-sign-${sign.signId}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <RiskIcon className={`w-5 h-5 ${getRiskColor(sign.riskLevel, sign.isCompromised).split(' ')[0]}`} />
                        <div>
                          <h4 className="font-semibold text-cybersec-attack" data-testid={`sign-name-${sign.signId}`}>
                            {sign.name} - COMPROMISED
                          </h4>
                          <p className="text-sm text-muted-foreground">{sign.location}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mb-2">
                        <Badge variant="destructive" className="animate-pulse">
                          <ShieldX className="w-3 h-3 mr-1" />
                          HACKED
                        </Badge>
                        <span className="text-sm">Risk Level: {sign.riskLevel.toUpperCase()}</span>
                      </div>

                      {expandedSign === sign.signId && sign.currentContent && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-3 p-3 bg-black text-cybersec-attack rounded-md font-mono text-sm border border-cybersec-attack"
                          data-testid={`sign-content-${sign.signId}`}
                        >
                          <p className="text-xs text-muted-foreground mb-1">Current malicious content:</p>
                          <p className="animate-pulse">{sign.currentContent}</p>
                        </motion.div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setExpandedSign(expandedSign === sign.signId ? null : sign.signId)}
                        data-testid={`button-view-content-${sign.signId}`}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        {expandedSign === sign.signId ? 'Hide' : 'View'} Content
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleInvestigateSign(sign.signId)}
                        data-testid={`button-investigate-${sign.signId}`}
                      >
                        <AlertTriangle className="w-4 h-4 mr-1" />
                        Investigate
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Suspicious Signs - Medium Priority */}
        {suspiciousSigns.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-cybersec-suspicious flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Suspicious Activity ({suspiciousSigns.length})
            </h3>
            {suspiciousSigns.map((sign) => {
              const RiskIcon = getRiskIcon(sign.riskLevel, sign.isCompromised);
              
              return (
                <div
                  key={sign.signId}
                  className={`border-l-4 p-4 rounded-r-md bg-card ${getRiskColor(sign.riskLevel, sign.isCompromised)}`}
                  data-testid={`suspicious-sign-${sign.signId}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <RiskIcon className={`w-5 h-5 ${getRiskColor(sign.riskLevel, sign.isCompromised).split(' ')[0]}`} />
                      <div>
                        <h4 className="font-semibold" data-testid={`suspicious-sign-name-${sign.signId}`}>
                          {sign.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">{sign.location}</p>
                      </div>
                      <Badge variant="secondary" className="ml-auto">
                        {sign.riskLevel.toUpperCase()} RISK
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleInvestigateSign(sign.signId)}
                      data-testid={`button-investigate-suspicious-${sign.signId}`}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Review
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* All Clear Message */}
        {compromisedSigns.length === 0 && suspiciousSigns.length === 0 && (
          <div className="text-center py-8" data-testid="all-clear-message">
            <CheckCircle className="w-12 h-12 text-cybersec-safe mx-auto mb-4" />
            <p className="text-lg font-medium text-cybersec-safe">All Digital Signs Secure</p>
            <p className="text-sm text-muted-foreground">
              No security threats detected in the digital signage network
            </p>
          </div>
        )}

        {/* Integration Status */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cybersec-safe animate-pulse"></div>
              <span className="text-muted-foreground">Connected to Digital Signage Network</span>
            </div>
            <span className="text-muted-foreground">Monitoring {summary.totalSigns} displays</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}