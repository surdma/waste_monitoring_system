export type UserRole = "Admin" | "Staff" | "Guest";
export type AlertPriority = "Critical" | "High" | "Medium" | "Low";
export type RobotStatus =
  | "Active"
  | "Idle"
  | "Maintenance"
  | "Offline"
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
  | "waste_level"
  | "aqi_level"
  | "disinfectant_level"
  | "temperature"
  | "humidity"
  | "co2"
  | "voc"
  | "pm2.5"
  | "pm10";