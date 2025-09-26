import { motion } from 'framer-motion';
import DigitalSignageSystem from '@/components/DigitalSignageSystem';

export default function DigitalSignage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8 p-6 max-w-7xl"
      data-testid="digital-signage-page"
    >
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          Digital Signage Control Center
        </h1>
        <p className="text-muted-foreground">
          Monitor and manage smart city digital displays - simulate security compromises for testing
        </p>
      </div>

      <DigitalSignageSystem />
      
      {/* Integration Info */}
      <div className="mt-8 p-6 border border-border rounded-lg bg-muted/20">
        <h3 className="text-lg font-semibold mb-2">CyberShield Integration</h3>
        <p className="text-muted-foreground mb-4">
          This digital signage system provides API endpoints that CyberShield monitors for security threats.
        </p>
        <div className="bg-card p-4 rounded-md font-mono text-sm space-y-1">
          <div><span className="text-cybersec-safe">GET</span> /api/digital-signs/security/bulk-check</div>
          <div><span className="text-cybersec-suspicious">GET</span> /api/digital-signs/:id/security-status</div>
          <div><span className="text-muted-foreground">// Used by CyberShield for real-time threat monitoring</span></div>
        </div>
      </div>
    </motion.div>
  );
}