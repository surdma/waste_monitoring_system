/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  RobotStatus,
  AlertPriority,
  ViewMode,
  AirQualityStatus,
  BinStatus,
  UserRole,
  DisinfectantConcentration,
  CollectionPriority,
  DisinfectantStatus,
  SensorType,
} from "@/types";

interface Trend {
  current: number;
  previous: number;
}

export interface RobotData {
  id: string;
  name: string;
  mode: RobotStatus;
  battery_level: number;
  batteryThreshold: number;
  current_task: string;
  last_update: Date;
  current_ward: string;
  efficiency: number;
  temperature: number;
  signal_strength: number;
  position: { x: number; y: number; floor: number };
  route: Array<{ x: number; y: number; timestamp: Date }>;
  total_distance: number;
  working_hours: number;
  collections_today: number;
  energy_saved: number;
  alerts_active: number;
  fill_rate: Trend;
  alert_frequency: Trend;
  air_quality_trend: Trend;
  connection_status: "Online" | "Offline";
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
  last_inspection: Date;
  bin_id: string;
  collection_priority: CollectionPriority;
  priority_score: number; // 0-100 score based on fill level + air quality
  location: string;
  fill_level: number; // 0-100%
  capacity: number; // liters
  last_emptied: Date;
  last_update: Date;
  status: BinStatus;
  temperature: number;
  weight: number;
  segregation_type: string;
  collections_today: number;
  estimated_full_time?: Date;
  last_maintenance: Date;
}

export interface ChartData {
  timestamp: string;
  ward: string;
  bin_id: string;
  waste_level: number;
  aqi_level: number;
  temperature: number;
  disinfectant_level: number;
}

export interface BinData {
  alcohol_ppm: number;
  aqi: number;
  benzene_ppm: number;
  bin_id: string;
  co2_ppm: number;
  co_ppm: number;
  h2s_ppm: number;
  hydrogen_ppm: number;
  nh3_ppm: number;
  ppm: number;
  smoke_ppm: number;
  spray_activated: boolean;
  timestamp: string;
  ward: string;
  waste_level_cm: number;
  waste_level_percent: number;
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
  type: "Toxin" | "Infection" | "Allergen" | "Chemical";
  level: "Low" | "Medium" | "High" | "Critical";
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
  uid?: string;
  full_name?: string;
  role?: UserRole;
  email?: string;
  avatar_url?: string;
  fcmToken?: string;
  phone?: string;
  department?: string;
  bio?: string;
}

export interface Metric {
  id: number;
  title: string;
  value: any;
  caption?: string;
  status?: string;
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
  bin_id: string;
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
  trigger: "Manual" | "Automatic" | "Scheduled";
  duration: number;
  airQualityBefore: number;
  airQualityAfter?: number;
  concentrationAfter?: number; // disinfectant concentration after spray
  user?: string;
}

export interface WardAlert {
  id: string;
  wardId: string;
  type: "Waste" | "Air" | "Safety" | "Maintenance" | "Disinfectant";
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
  type: "Toxin" | "Infection" | "Allergen" | "Chemical";
  level: "Low" | "Medium" | "High" | "Critical";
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
