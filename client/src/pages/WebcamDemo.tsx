import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Camera, 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  Zap,
  Eye,
  Settings
} from "lucide-react";

export default function WebcamDemo() {
  const [feedUrl, setFeedUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [threatDetected, setThreatDetected] = useState(false);
  const [fixApplied, setFixApplied] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);

  const analysisSteps = [
    "Connecting to webcam feed...",
    "Analyzing video stream...",
    "Scanning for security threats...",
    "Threat detected: Suspicious activity",
    "Applying AI-powered fix...",
    "Fix successfully applied!"
  ];

  // Auto-start analysis when webcam URL is provided
  useEffect(() => {
    if (feedUrl && feedUrl.includes("webcam") || feedUrl.includes("camera") || feedUrl.includes("obs")) {
      console.log('🎯 Auto-detecting webcam URL, starting analysis in 1.5 seconds...');
      setTimeout(() => {
        console.log('🤖 Auto-starting webcam analysis...');
        startAnalysis();
      }, 1500);
    }
  }, [feedUrl]);

  const startAnalysis = () => {
    console.log('🚀 Starting webcam analysis...');
    setIsAnalyzing(true);
    setThreatDetected(false);
    setFixApplied(false);
    setAnalysisStep(0);

    // Simulate the analysis process
    const stepInterval = setInterval(() => {
      setAnalysisStep(prev => {
        const next = prev + 1;
        console.log(`📊 Analysis step ${next}: ${analysisSteps[next] || 'Complete'}`);
        
        if (next === 3) {
          setThreatDetected(true);
          console.log('⚠️ THREAT DETECTED: Suspicious activity identified');
        }
        
        if (next === 5) {
          setFixApplied(true);
          setIsAnalyzing(false);
          console.log('✅ FIX APPLIED: System is now protected');
          clearInterval(stepInterval);
        }
        
        return next;
      });
    }, 2000);
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('🔗 Webcam URL submitted:', feedUrl);
    if (feedUrl) {
      console.log('📹 Initiating webcam monitoring...');
      startAnalysis();
    } else {
      console.warn('⚠️ No URL provided');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Camera className="w-6 h-6 text-blue-500" />
        <h1 className="text-2xl font-bold">Webcam Security Monitor</h1>
        <Badge variant={fixApplied ? "default" : "secondary"}>
          {fixApplied ? "Protected" : "Demo Mode"}
        </Badge>
      </div>

      {/* URL Input Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Connect Webcam Feed
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUrlSubmit} className="space-y-4">
            <div>
              <Label htmlFor="webcam-url">Webcam Feed URL</Label>
              <Input
                id="webcam-url"
                type="url"
                placeholder="https://obs.ninja/view?id=YOUR_ROOM_ID or paste webcam URL here"
                value={feedUrl}
                onChange={(e) => setFeedUrl(e.target.value)}
              />
            </div>
            <Button type="submit" disabled={!feedUrl || isAnalyzing}>
              <Eye className="w-4 h-4 mr-2" />
              Start Monitoring
            </Button>
          </form>
          
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
            <h4 className="font-semibold mb-2">Quick Demo Setup:</h4>
            <ol className="text-sm space-y-1">
              <li>1. Go to <a href="https://obs.ninja/" target="_blank" className="text-blue-600 underline">obs.ninja</a></li>
              <li>2. Click "Add your Camera" and allow webcam access</li>
              <li>3. Copy the "View Link" that's generated</li>
              <li>4. Paste it above and click "Start Monitoring"</li>
            </ol>
          </div>
        </CardContent>
      </Card>

      {/* Webcam Feed Display */}
      {feedUrl && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Live Webcam Feed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                {feedUrl.includes("obs.ninja") ? (
                  <iframe
                    src={feedUrl}
                    className="w-full h-full border-0"
                    allow="camera; microphone"
                    title="Webcam Feed"
                  />
                ) : feedUrl.includes("http") ? (
                  <video 
                    src={feedUrl} 
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    controls={false}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    <div className="text-center">
                      <Camera className="w-12 h-12 mx-auto mb-2" />
                      <p>Webcam feed will appear here</p>
                    </div>
                  </div>
                )}
                
                {/* Threat Detection Overlay */}
                {threatDetected && !fixApplied && (
                  <div className="absolute inset-0 border-4 border-red-500 animate-pulse">
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                      THREAT DETECTED
                    </div>
                  </div>
                )}
                
                {/* Fix Applied Overlay */}
                {fixApplied && (
                  <div className="absolute inset-0 border-4 border-green-500">
                    <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-sm font-bold flex items-center gap-1">
                      <Shield className="w-4 h-4" />
                      PROTECTED
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Analysis Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                AI Security Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Analysis Progress */}
              {analysisSteps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                    index <= analysisStep
                      ? index === 3
                        ? "bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800"
                        : index === 5
                        ? "bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800"
                        : "bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800"
                      : "bg-gray-50 dark:bg-gray-800/50"
                  }`}
                >
                  {index <= analysisStep ? (
                    index === 3 ? (
                      <AlertTriangle className="w-5 h-5 text-red-500" />
                    ) : index === 5 ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <Zap className="w-5 h-5 text-blue-500" />
                    )
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                  )}
                  <span className={index <= analysisStep ? "font-medium" : "text-gray-500"}>
                    {step}
                  </span>
                  {index === analysisStep && index < 5 && (
                    <div className="ml-auto">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500" />
                    </div>
                  )}
                </div>
              ))}

              {/* Final Status */}
              {fixApplied && (
                <Alert className="border-green-200 dark:border-green-800">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <AlertDescription>
                    <strong>Success!</strong> CyberShieldAI has automatically detected and neutralized the security threat. Your system is now protected.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}