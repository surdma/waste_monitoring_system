import { RobotStatus, AlertPriority, ViewMode, AirQualityStatus, BinStatus, UserRole } from "@/types";


export interface RobotData {
  id: string;
  name: string;
  status: RobotStatus;
  batteryLevel: number;
  currentTask: string;
  lastUpdate: Date;
  currentWard: string;
  efficiency: number;
  temperature: number;
  signalStrength: number;
  position: { x: number; y: number; floor: number };
  route: Array<{ x: number; y: number; timestamp: Date }>;
  totalDistance: number;
  workingHours: number;
    collectionsToday: number;
  energySaved: number;
  alertsActive: number;
}

export interface ActivityLog {
  id: string;
  timestamp: Date;
  robotId: string;
  activity: string;
  status: string;
  duration?: number;
  location?: string;
  priority: AlertPriority;
}

export interface AlertItem {
  id: string;
  robotId: string;
  message: string;
  priority: AlertPriority;
  timestamp: Date;
  resolved: boolean;
  category: string;
  autoResolve?: boolean;
}

export interface HospitalStats {
  totalRobots: number;
  activeRobots: number;
  collectionsToday: number;
  efficiency: number;
  uptime: number;
  totalDistance: number;
  energySaved: number;
  alertsActive: number;
}

// Ward Monitoring Types
export interface WardData {
  id: string;
  name: string;
  floor: number;
  capacity: number;
  currentOccupancy: number;
  binCount: number;
  lastInspection: Date;
}

export interface WasteBinData {
  id: string;
  wardId: string;
  location: string;
  fillLevel: number;
  capacity: number;
  lastEmptied: Date;
  lastDrop: Date;
  status: BinStatus;
  temperature: number;
  weight: number;
  segregationType: string;
  collectionsToday: number;
}

export interface AirQualityData {
  id: string;
  wardId: string;
  status: AirQualityStatus;
  pm25: number;
  pm10: number;
  co2: number;
  humidity: number;
  temperature: number;
  voc: number;
  lastSprayTriggered?: Date;
  airChangesPerHour: number;
  qualityIndex: number;
}

export interface WardAlert {
  id: string;
  wardId: string;
  type: 'Waste' | 'Air' | 'Safety' | 'Maintenance';
  priority: AlertPriority;
  message: string;
  timestamp: Date;
  resolved: boolean;
  autoResolve: boolean;
  triggeredBy: string;
}

export interface ActivityLogEntry {
  id: string;
  timestamp: Date;
  wardId: string;
  event: string;
  details: string;
  user?: string;
  priority: AlertPriority;
  category: string;
}

export interface HealthRisk {
  id: string;
  type: 'Toxin' | 'Infection' | 'Allergen' | 'Chemical';
  level: 'Low' | 'Medium' | 'High' | 'Critical';
  description: string;
  mitigation: string;
  affectedAreas: string[];
}

export interface StatusConfig {
  color: string;
  textColor: string;
  bgColor: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  pulse: boolean;
}

export interface PriorityConfig {
  color: string;
  textColor: string;
  bgColor: string;
}

// Component Props Types
export interface RobotManagementProps {
  userRole: UserRole;
  onNavigateToWard: () => void;
}

export interface WardMonitoringProps {
  userRole: UserRole;
  onNavigateBack: () => void;
}

export interface RobotViewPort {
  title: string;
  value: ViewMode;
}
