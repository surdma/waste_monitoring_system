export type UserRole = "Admin" | "Staff" | "Guest";
export type AlertPriority = "Critical" | "High" | "Medium" | "Low";
export type RobotStatus =
  | "Active"
  | "Idle"
  | "Maintenance"
  | "Charging"
  | "Emergency";
export type ViewMode = "3D" | "Camera" | "Map" | "Analytics";
export type AirQualityStatus =
  | "Excellent"
  | "Good"
  | "Moderate"
  | "Poor"
  | "Hazardous";
export type BinStatus =
  | "Empty"
  | "Low"
  | "Medium"
  | "High"
  | "Critical"
  | "Overflow";
export type CollectionPriority =
  | "Low"
  | "Medium"
  | "High"
  | "Critical"
  | "Emergency";
export type DisinfectantStatus = "Full" | "Good" | "Low" | "Critical" | "Empty";
export type DisinfectantConcentration =
  | "High"
  | "Adequate"
  | "Low"
  | "Depleted";
export type SensorType =
  | "waste_level_percent"
  | "aqi"
  | "disinfectant_level"
  | "alcohol_ppm"
  | "benzene_ppm"
  | "co2_ppm"
  | "co_ppm"
  | "h2s_ppm"
  | "hydrogen_ppm"
  | "nh3_ppm"
  | "ppm"
  | "smoke_ppm";
