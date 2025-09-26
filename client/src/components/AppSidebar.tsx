import { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Shield,
  Activity,
  Map,
  Monitor,
  AlertTriangle,
  BarChart3,
  Settings,
  Bell,
  Moon,
  Sun,
  Zap,
  Camera,
  TestTube
} from 'lucide-react';

interface MenuItem {
  title: string;
  url: string;
  icon: any;
  badge?: string;
  badgeVariant?: 'default' | 'destructive' | 'secondary';
}

// Navigation items for CyberShield
const menuItems: MenuItem[] = [
  {
    title: "Dashboard",
    url: "/",
    icon: Activity,
  },
  {
    title: "Digital Signage",
    url: "/digital-signage",
    icon: Monitor,
    badge: "New",
    badgeVariant: "default"
  },
  {
    title: "City Map",
    url: "/map",
    icon: Map,
    badge: "Live",
    badgeVariant: "default"
  },
  {
    title: "Threat Detection",
    url: "/threats",
    icon: AlertTriangle,
    badge: "3",
    badgeVariant: "destructive"
  },
  {
    title: "Analytics",
    url: "/analytics",
    icon: BarChart3,
  },
  {
    title: "Incident Response",
    url: "/incidents",
    icon: Shield,
    badge: "2",
    badgeVariant: "destructive"
  },
  {
    title: "Webcam Demo",
    url: "/webcam-demo",
    icon: Camera,
    badge: "Demo",
    badgeVariant: "secondary"
  },
  {
    title: "System Test",
    url: "/system-test",
    icon: TestTube,
    badge: "Debug",
    badgeVariant: "secondary"
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const [location] = useLocation();
  const [darkMode, setDarkMode] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    document.documentElement.classList.toggle('dark');
    console.log(`🌗 Sidebar theme toggle: ${newDarkMode ? 'Dark' : 'Light'} mode enabled`);
  };

  const toggleNotifications = () => {
    const newNotifications = !notificationsEnabled;
    setNotificationsEnabled(newNotifications);
    console.log(`🔔 Notifications ${newNotifications ? 'enabled' : 'disabled'} via sidebar`);
  };

  const handleEmergencyLockdown = () => {
    console.log('🚨 EMERGENCY LOCKDOWN INITIATED!');
    console.log('🔒 All systems locked, threat response activated');
    console.log('📞 Emergency services notified');
    console.log('🛡️ CyberShieldAI protection protocols engaged');
    
    // You could add actual emergency functionality here
    alert('🚨 Emergency Lockdown Initiated!\n\n• All systems locked\n• Threat response activated\n• Emergency services notified');
  };

  return (
    <Sidebar data-testid="app-sidebar">
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center"
          >
            <Shield className="w-6 h-6 text-primary-foreground" />
          </motion.div>
          <div>
            <h2 className="font-bold text-lg text-sidebar-foreground">CyberShield</h2>
            <p className="text-sm text-muted-foreground">Smart City Security</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="flex-1">
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = location === item.url;
                
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild
                      className={isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground' : ''}
                      data-testid={`nav-${item.title.toLowerCase().replace(' ', '-')}`}
                    >
                      <a href={item.url} className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-3">
                          <item.icon className="w-5 h-5" />
                          <span>{item.title}</span>
                        </div>
                        {item.badge && (
                          <Badge 
                            variant={item.badgeVariant || 'default'} 
                            className="text-xs"
                            data-testid={`badge-${item.title.toLowerCase().replace(' ', '-')}`}
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* System Status */}
        <SidebarGroup>
          <SidebarGroupLabel>System Status</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="px-3 py-2 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Security Level</span>
                <Badge variant="default" className="bg-cybersec-safe text-white">High</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Active Threats</span>
                <Badge variant="destructive">3</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">System Health</span>
                <Badge variant="default" className="bg-cybersec-safe text-white">95%</Badge>
              </div>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="space-y-3">
          {/* Quick Actions */}
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleNotifications}
              className="flex-1 justify-start"
              data-testid="button-notifications"
            >
              <Bell className={`w-4 h-4 mr-2 ${notificationsEnabled ? 'text-cybersec-safe' : 'text-muted-foreground'}`} />
              Alerts
            </Button>
            <Button
              variant="ghost" 
              size="sm"
              onClick={toggleDarkMode}
              className="flex-1 justify-start"
              data-testid="button-theme-toggle"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 mr-2" />
              ) : (
                <Moon className="w-4 h-4 mr-2" />
              )}
              {darkMode ? 'Light' : 'Dark'}
            </Button>
          </div>

          {/* Emergency Response */}
          <Button
            variant="destructive"
            size="sm"
            className="w-full"
            onClick={handleEmergencyLockdown}
            data-testid="button-emergency"
          >
            <Zap className="w-4 h-4 mr-2" />
            Emergency Lockdown
          </Button>

          {/* Current User Status */}
          <div className="flex items-center gap-3 p-2 rounded-md bg-sidebar-accent/50">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-sm font-bold text-primary-foreground">SO</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                Security Officer
              </p>
              <p className="text-xs text-muted-foreground">Online</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-cybersec-safe"></div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}