import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDigitalSignSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Digital Signage API Routes
  
  // Get all digital signs
  app.get('/api/digital-signs', async (req, res) => {
    try {
      const signs = await storage.getAllDigitalSigns();
      res.json(signs);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch digital signs' });
    }
  });

  // Get single digital sign
  app.get('/api/digital-signs/:id', async (req, res) => {
    try {
      const sign = await storage.getDigitalSign(req.params.id);
      if (!sign) {
        return res.status(404).json({ error: 'Digital sign not found' });
      }
      res.json(sign);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch digital sign' });
    }
  });

  // Check if digital sign is hacked (for CyberShield monitoring)
  app.get('/api/digital-signs/:id/security-status', async (req, res) => {
    try {
      const sign = await storage.getDigitalSign(req.params.id);
      if (!sign) {
        return res.status(404).json({ error: 'Digital sign not found' });
      }
      
      const isCompromised = sign.status === 'hacked';
      const content = sign.content || '';
      const suspiciousContent = content.toLowerCase().includes('hacked') || 
                               content.toLowerCase().includes('compromised') ||
                               content.toLowerCase().includes('malware');
      
      res.json({
        signId: sign.id,
        name: sign.name,
        location: sign.location,
        isCompromised,
        status: sign.status,
        riskLevel: isCompromised ? 'high' : suspiciousContent ? 'medium' : 'low',
        lastUpdate: sign.lastUpdate,
        currentContent: sign.content
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to check security status' });
    }
  });

  // Bulk security check for all digital signs (for CyberShield dashboard)
  app.get('/api/digital-signs/security/bulk-check', async (req, res) => {
    try {
      const signs = await storage.getAllDigitalSigns();
      const securityStatus = signs.map(sign => {
        const isCompromised = sign.status === 'hacked';
        const content = sign.content || '';
        const suspiciousContent = content.toLowerCase().includes('hacked') || 
                                 content.toLowerCase().includes('compromised') ||
                                 content.toLowerCase().includes('malware');
        
        return {
          signId: sign.id,
          name: sign.name,
          location: sign.location,
          isCompromised,
          status: sign.status,
          riskLevel: isCompromised ? 'high' : suspiciousContent ? 'medium' : 'low',
          lastUpdate: sign.lastUpdate,
          currentContent: sign.content
        };
      });
      
      const summary = {
        totalSigns: signs.length,
        compromisedSigns: securityStatus.filter(s => s.isCompromised).length,
        highRiskSigns: securityStatus.filter(s => s.riskLevel === 'high').length,
        mediumRiskSigns: securityStatus.filter(s => s.riskLevel === 'medium').length,
        lowRiskSigns: securityStatus.filter(s => s.riskLevel === 'low').length,
        lastScanTime: new Date().toISOString()
      };
      
      res.json({
        summary,
        signs: securityStatus
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to perform bulk security check' });
    }
  });

  // Update digital sign status (simulate hack/restore)
  app.post('/api/digital-signs/:id/status', async (req, res) => {
    try {
      const statusUpdateSchema = z.object({
        status: z.enum(["normal", "hacked", "offline"]),
        content: z.string().optional()
      });
      
      const validation = statusUpdateSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ error: 'Invalid status update data', details: validation.error });
      }
      
      const { status, content } = validation.data;
      const updatedSign = await storage.updateDigitalSignStatus(req.params.id, status, content);
      
      if (!updatedSign) {
        return res.status(404).json({ error: 'Digital sign not found' });
      }
      
      res.json(updatedSign);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update digital sign status' });
    }
  });

  // Create new digital sign
  app.post('/api/digital-signs', async (req, res) => {
    try {
      const validation = insertDigitalSignSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ error: 'Invalid digital sign data', details: validation.error });
      }
      
      const newSign = await storage.createDigitalSign(validation.data);
      res.status(201).json(newSign);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create digital sign' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
