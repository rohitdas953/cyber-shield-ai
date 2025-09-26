import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import Dashboard from "@/pages/Dashboard";
import DigitalSignage from "@/pages/DigitalSignage";
import CityMap from "@/pages/CityMap";
import ThreatDetection from "@/pages/ThreatDetection";
import Analytics from "@/pages/Analytics";
import IncidentResponse from "@/pages/IncidentResponse";
import Settings from "@/pages/Settings";
import WebcamDemo from "@/pages/WebcamDemo";
import SystemTest from "@/pages/SystemTest";
import NotFound from "@/pages/not-found";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/digital-signage" component={DigitalSignage} />
      <Route path="/map" component={CityMap} />
      <Route path="/threats" component={ThreatDetection} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/incidents" component={IncidentResponse} />
      <Route path="/webcam-demo" component={WebcamDemo} />
      <Route path="/system-test" component={SystemTest} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    document.documentElement.classList.toggle('dark');
    console.log(`🌓 Theme toggled: ${newDarkMode ? 'Dark' : 'Light'} mode activated`);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      data-testid="button-theme-toggle-header"
    >
      {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </Button>
  );
}

function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col flex-1 min-w-0">
              <header className="flex items-center justify-between p-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <SidebarTrigger data-testid="button-sidebar-toggle" />
                <ThemeToggle />
              </header>
              <main className="flex-1 overflow-auto">
                <Router />
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
