/* eslint-disable @typescript-eslint/no-explicit-any */
import { RobotStatus, AlertPriority, ViewMode, AirQualityStatus, BinStatus, UserRole, DisinfectantConcentration, CollectionPriority, DisinfectantStatus } from "@/types";


interface Trend {
  current: number;
  previous: number;
}

export interface RobotData {
  id: string;
  name: string;
  status: RobotStatus;
  batteryLevel: number;
  batteryThreshold: number;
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
  fillRate: Trend;
  alertFrequency: Trend;
  airQualityTrend: Trend;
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
  robotId?: string;
  message: string;
  priority: AlertPriority;
  timestamp: Date;
  resolved: boolean;
  category: string;
  autoResolve?: boolean;
}


// Ward Monitoring Types

export interface WardData {
  id: string;
  name: string;
  lastInspection: Date;
  binId: string;
  collectionPriority: CollectionPriority;
  priorityScore: number; // 0-100 score based on fill level + air quality
  location: string;
  fillLevel: number; // 0-100%
  capacity: number; // liters
  lastEmptied: Date;
  lastDrop: Date;
  status: BinStatus;
  temperature: number;
  weight: number;
  segregationType: string;
  collectionsToday: number;
  estimatedFullTime?: Date;
  lastMaintenance: Date;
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


export interface User {
  full_name: string;
  role: UserRole;
  email: string;
}


export interface Metric {
  id:number,
  title: string,
  value: any,
  caption?: string,
  status?: string,
}




//  Gas pollutant concentration
export interface AirQualityData {
  id: string;
  wardId: string;
  gasPollutantIndex: number; // 0-100 Air Quality Index for gas pollutants
  status: AirQualityStatus;
  lastMeasurement: Date;
}

// Disinfectant system - tank management
export interface DisinfectantSystem {
  id: string;
  wardId: string;
  tankLevel: number; // 0-100% tank level
  status: DisinfectantStatus;
  lastRefill: Date;
  lastSpray: Date;
  sprayDuration: number; // seconds
  sprayCount: number; // today
  autoSprayEnabled: boolean;
  sprayThreshold: number; // air quality index threshold for auto-spray
  estimatedDaysRemaining: number;
}

export interface DisinfectantConcentrationData {
  id: string;
  wardId: string;
  binId: string;
  concentrationLevel: number; // 0-100% disinfectant concentration around bin
  concentrationStatus: DisinfectantConcentration;
  lastSprayTime: Date;
  effectiveDuration: number; // minutes the disinfectant remains effective
  decayRate: number; // % per minute concentration decreases
  lastMeasurement: Date;
}

export interface WardEnvironmentalData {
  wardId: string;
  airQuality: AirQualityData;
  disinfectantSystem: DisinfectantSystem;
  disinfectantConcentration: DisinfectantConcentrationData;
}

export interface SprayEvent {
  id: string;
  wardId: string;
  timestamp: Date;
  trigger: 'Manual' | 'Automatic' | 'Scheduled';
  duration: number;
  airQualityBefore: number;
  airQualityAfter?: number;
  concentrationAfter?: number; // disinfectant concentration after spray
  user?: string;
}

export interface WardAlert {
  id: string;
  wardId: string;
  type: 'Waste' | 'Air' | 'Safety' | 'Maintenance' | 'Disinfectant';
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
  icon: any;
  pulse: boolean;
}

export interface PriorityConfig {
  color: string;
  textColor: string;
  bgColor: string;
}
