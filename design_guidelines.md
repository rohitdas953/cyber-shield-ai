# CyberShield Design Guidelines

## Design Approach
**System-Based Approach**: Using a hybrid of Material Design and custom cybersecurity aesthetics. This utility-focused application requires clear information hierarchy, real-time data visualization, and professional credibility for enterprise security teams.

## Core Design Elements

### Color Palette
**Dark Mode Primary** (recommended for security operations):
- Background: 220 25% 8% (deep blue-gray)
- Surface: 220 20% 12% (elevated panels)
- Primary: 210 100% 65% (bright blue for safe status)
- Danger: 0 85% 60% (red for threats/attacks)
- Warning: 45 100% 55% (amber for suspicious activity)
- Success: 140 70% 50% (green for secure systems)
- Text Primary: 220 15% 95%
- Text Secondary: 220 10% 70%

**Light Mode Alternative**:
- Background: 220 25% 97%
- Surface: 0 0% 100%
- Maintain same hue relationships with adjusted lightness

### Typography
- **Primary**: Inter (via Google Fonts CDN)
- **Monospace**: JetBrains Mono (for logs, data, and technical details)
- **Hierarchy**: text-xs through text-3xl, font weights 400-700

### Layout System
**Tailwind Spacing Units**: Standardized on 2, 4, 6, 8, 12, 16
- Small gaps/padding: p-2, m-2, gap-2
- Medium spacing: p-4, m-4, gap-4  
- Large sections: p-8, m-8, gap-8
- Container spacing: px-6, py-12

### Component Library

**Dashboard Layout**:
- Full-screen grid layout with sidebar navigation
- Main content area divided into responsive cards
- Real-time status indicators using colored dots and badges

**Smart City Map**:
- Interactive SVG-based city layout
- Device icons with status-colored borders (green/yellow/red)
- Tooltip overlays showing device details on hover
- Clickable zones revealing detailed logs panel

**Threat Detection Cards**:
- Elevated cards with subtle shadows
- Color-coded left borders indicating threat level
- Confidence percentage displays with progress bars
- Timestamp and device ID in monospace font

**Data Visualization**:
- Recharts integration with consistent color theming
- Real-time updating line charts for threat trends
- Donut charts for attack type distribution
- Metric cards with large numbers and trend indicators

**Incident Response Panel**:
- Expandable accordion sections for each incident
- Action buttons with clear CTAs
- Immutable log display in terminal-style formatting
- Status badges for response actions

**Navigation**:
- Collapsible sidebar with icon + label structure
- Active state highlighting with primary color
- Dashboard, Map, Threats, Analytics, Settings sections

### Interaction Patterns
- Subtle hover states on interactive elements
- Loading skeletons for real-time data updates
- Toast notifications for system alerts
- Modal overlays for detailed device information

### Webcam Integration Ready
- Dedicated CCTV panel within smart city map
- Placeholder video containers with loading states
- Status indicators for camera feed connectivity
- Full-screen video modal capability

### Visual Hierarchy
- High contrast for critical alerts and threats
- Subdued styling for background data
- Progressive disclosure for detailed information
- Clear separation between monitoring zones

**No Hero Image**: This is a utility dashboard focused on data display and real-time monitoring rather than marketing appeal.