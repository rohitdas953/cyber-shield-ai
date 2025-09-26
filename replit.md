# CyberShield - Smart City Cybersecurity Platform

## Overview

CyberShield is an AI-powered smart city cybersecurity platform that provides real-time threat detection and incident response simulation for urban infrastructure. The application monitors various smart city devices including CCTV cameras, traffic lights, power grids, WiFi hubs, and digital signage systems. It features an interactive dashboard with threat visualization, incident response panels, and a comprehensive digital signage management system that can simulate security compromises for testing purposes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript in a Vite-powered development environment
- **UI Library**: Shadcn/UI components built on Radix UI primitives with Tailwind CSS
- **Design System**: Hybrid approach combining Material Design principles with custom cybersecurity aesthetics, featuring dark mode optimization for security operations
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Animation**: Framer Motion for smooth transitions and interactive elements

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **API Design**: RESTful endpoints with JSON responses
- **Request Handling**: Standard Express middleware with custom logging and error handling
- **Development Tools**: TSX for TypeScript execution and hot reloading

### Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database interactions
- **Database**: PostgreSQL (configured via Neon serverless)
- **In-Memory Storage**: Fallback MemStorage implementation for development/testing
- **Schema Management**: Drizzle Kit for migrations and schema management

### Component Architecture
- **Dashboard Components**: SmartCityMap, ThreatDetectionCard, StatsOverview, IncidentResponsePanel
- **Digital Signage System**: Standalone management interface with security monitoring integration
- **Real-time Updates**: Query invalidation and polling for live threat detection
- **Responsive Design**: Mobile-first approach with sidebar navigation and adaptive layouts

### Security Monitoring Features
- **Device Status Tracking**: Real-time monitoring of smart city infrastructure
- **Threat Classification**: Three-tier system (safe, suspicious, attack) with confidence scoring
- **Incident Response**: Automated and manual action tracking with detailed logging
- **Digital Signage Security**: API endpoints for monitoring display compromises and content integrity

## External Dependencies

### UI Framework Dependencies
- **Radix UI**: Complete set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Consistent icon library for UI elements
- **Class Variance Authority**: Type-safe component variant management

### Data & API Dependencies
- **TanStack Query**: Server state management with caching and synchronization
- **Wouter**: Lightweight client-side routing solution
- **Framer Motion**: Animation library for enhanced user interactions

### Development Dependencies
- **Vite**: Fast build tool with HMR and TypeScript support
- **Replit Integration**: Custom plugins for development environment integration
- **TypeScript**: Type safety across frontend and backend code

### Database Dependencies
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Type-safe database toolkit with schema validation
- **Connect PG Simple**: Session store for PostgreSQL integration

### Utility Dependencies
- **Date-fns**: Date manipulation and formatting
- **Recharts**: Chart components for data visualization
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation for API contracts