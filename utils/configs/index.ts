import { StatusConfig, PriorityConfig, Metric } from "@/interfaces";
import {
  RobotStatus,
  AlertPriority,
  BinStatus,
  AirQualityStatus,
  CollectionPriority,
} from "@/types";
import {
  PlayCircle,
  PauseCircle,
  Zap,
  Wrench,
  AlertTriangle,
  AlertCircle,
  Bot,
  Battery,
  BellDot,
  LucidePersonStanding,
  Route,
  Trash2,
  TrendingUp,
  Wifi,
  Wind,
} from "lucide-react";

export const getStatusConfig = (status: RobotStatus): StatusConfig => {
  switch (status) {
    case "Active":
      return {
        color: "from-emerald-500 to-green-500",
        textColor: "text-emerald-500",
        bgColor: "bg-emerald-500/10",
        icon: PlayCircle,
        pulse: true,
      };
    case "Idle":
      return {
        color: "from-blue-500 to-indigo-500",
        textColor: "text-blue-500",
        bgColor: "bg-blue-500/10",
        icon: PauseCircle,
        pulse: false,
      };
    case "Charging":
      return {
        color: "from-yellow-500 to-amber-500",
        textColor: "text-yellow-500",
        bgColor: "bg-yellow-500/10",
        icon: Zap,
        pulse: true,
      };
    case "Maintenance":
      return {
        color: "from-purple-500 to-violet-500",
        textColor: "text-purple-500",
        bgColor: "bg-purple-500/10",
        icon: Wrench,
        pulse: false,
      };
    case "Emergency":
      return {
        color: "from-red-500 to-rose-500",
        textColor: "text-red-500",
        bgColor: "bg-red-500/10",
        icon: AlertTriangle,
        pulse: true,
      };
    case "Offline":
      return {
        color: "from-gray-500 to-slate-500",
        textColor: "text-gray-500",
        bgColor: "bg-gray-500/10",
        icon: AlertCircle,
        pulse: false,
      };
    default:
      return {
        color: "from-gray-500 to-slate-500",
        textColor: "text-gray-500",
        bgColor: "bg-gray-500/10",
        icon: Bot,
        pulse: false,
      };
  }
};

export const getPriorityConfig = (priority: AlertPriority): PriorityConfig => {
  switch (priority) {
    case "Critical":
      return {
        color: "bg-red-500",
        textColor: "text-red-500",
        bgColor: "bg-red-500/10",
      };
    case "High":
      return {
        color: "bg-orange-500",
        textColor: "text-orange-500",
        bgColor: "bg-orange-500/10",
      };
    case "Medium":
      return {
        color: "bg-yellow-500",
        textColor: "text-yellow-500",
        bgColor: "bg-yellow-500/10",
      };
    case "Low":
      return {
        color: "bg-blue-500",
        textColor: "text-blue-500",
        bgColor: "bg-blue-500/10",
      };
    default:
      return {
        color: "bg-gray-500",
        textColor: "text-gray-500",
        bgColor: "bg-gray-500/10",
      };
  }
};

export const getBinStatusConfig = (status: BinStatus): PriorityConfig => {
  switch (status) {
    case "Empty":
      return {
        color: "bg-slate-500",
        textColor: "text-slate-500",
        bgColor: "bg-slate-500/10",
      };
    case "Low":
      return {
        color: "bg-blue-500",
        textColor: "text-blue-500",
        bgColor: "bg-blue-500/10",
      };
    case "Medium":
      return {
        color: "bg-yellow-500",
        textColor: "text-yellow-500",
        bgColor: "bg-yellow-500/10",
      };
    case "High":
      return {
        color: "bg-orange-500",
        textColor: "text-orange-500",
        bgColor: "bg-orange-500/10",
      };
    case "Critical":
      return {
        color: "bg-red-500",
        textColor: "text-red-500",
        bgColor: "bg-red-500/10",
      };
    case "Overflow":
      return {
        color: "bg-purple-500",
        textColor: "text-purple-500",
        bgColor: "bg-purple-500/10",
      };
    default:
      return {
        color: "bg-gray-500",
        textColor: "text-gray-500",
        bgColor: "bg-gray-500/10",
      };
  }
};

export const getAirQualityConfig = (
  status: AirQualityStatus
): PriorityConfig => {
  switch (status) {
    case "Excellent":
      return {
        color: "bg-emerald-500",
        textColor: "text-emerald-500",
        bgColor: "bg-emerald-500/10",
      };
    case "Good":
      return {
        color: "bg-green-500",
        textColor: "text-green-500",
        bgColor: "bg-green-500/10",
      };
    case "Moderate":
      return {
        color: "bg-yellow-500",
        textColor: "text-yellow-500",
        bgColor: "bg-yellow-500/10",
      };
    case "Poor":
      return {
        color: "bg-orange-500",
        textColor: "text-orange-500",
        bgColor: "bg-orange-500/10",
      };
    case "Hazardous":
      return {
        color: "bg-red-500",
        textColor: "text-red-500",
        bgColor: "bg-red-500/10",
      };
    default:
      return {
        color: "bg-gray-500",
        textColor: "text-gray-500",
        bgColor: "bg-gray-500/10",
      };
  }
};
export const calculatePriorityScore = (
  fillLevel: number,
  airQualityIndex: number
): number => {
  // Fill level weight: 60%, Air quality weight: 40%
  const fillWeight = fillLevel * 0.6;
  const airWeight = (100 - airQualityIndex) * 0.4; // Lower air quality = higher priority
  return Math.min(100, Math.max(0, fillWeight + airWeight));
};

export const getPriorityLevel = (score: number): CollectionPriority => {
  if (score >= 90) return "Emergency";
  if (score >= 75) return "Critical";
  if (score >= 60) return "High";
  if (score >= 40) return "Medium";
  return "Low";
};


export const getBatteryColor = (level: number, isBg: boolean) => {
  if (level > 60)
    return isBg ? "from-emerald-500 to-green-400" : "text-emerald-500";
  if (level > 30)
    return isBg ? "from-amber-500 to-yellow-400" : "text-yellow-500";
  return isBg ? "from-red-500 to-rose-400" : "text-red-500";
};


export const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "empty":
      return "slate-500";
    case "low":
      return "blue-500";
    case "medium":
      return "yellow-500";
    case "high":
      return "orange-500";
    case "critical":
      return "red-500";
    case "overflow":
      return "purple-500";
    case "excellent":
      return "emerald-500";
    case "good":
      return "green-500";
    case "moderate":
      return "yellow-500";
    case "poor":
      return "orange-500";
    case "hazardous":
      return "red-500";
    case "Depleted":
      return "teal-500";
    case "adequate":
      return "blue-500";
    default:
      return "slate-500";
  }
};



export const getMetricValue = (metric: Metric) => {
  let MetricIcon = Battery;
  let color = null;
  let metric_value = "";
    // const criticalBins = currentBins.filter((bin) => bin.fillLevel > 80);

  switch (true) {
    case metric.title.toLowerCase().includes("battery"):
      MetricIcon = Battery;
      metric_value = `${metric.value} %`;
      color = null;
      break;
    case metric.title.toLowerCase().includes("efficiency"):
      MetricIcon = TrendingUp;
      metric_value = `${metric.value.toFixed(1)} %`;
      color = "purple-500";
      break;
    case metric.title.toLowerCase().includes("signal"):
      MetricIcon = Wifi;
      metric_value = `${metric.value.toFixed(1)} %`;
      color = "blue-500";
      break;
    case metric.title.toLowerCase().includes("distance"):
      MetricIcon = Route;
      metric_value = `${metric.value.toFixed(1)} km`;
      color = "emerald-500";
      break;
    case metric.title.toLowerCase().includes("waste level"):
      MetricIcon = Trash2;
      metric_value = `${metric.value.toFixed(1)} %`;
      color = "orange-500";
      break;
    case metric.title.toLowerCase().includes("air quality"):
      MetricIcon = Wind;
      metric_value = `${metric.value}`;
      color = "emerald-500";
      break;
    case metric.title.toLowerCase().includes("collection"):
      MetricIcon = Bot;
      metric_value = `${metric.value}`;
      color = "blue-500";
      break;
    case metric.title.toLowerCase().includes("trigger"):
      MetricIcon = BellDot;
      metric_value = `${metric.value}`;
      color = "blue-500";
      break;
    case metric.title.toLowerCase().includes("alerts"):
      MetricIcon = AlertTriangle;
      metric_value = `${metric.value}`;
      color = "red-500";
      break;
    case metric.title.toLowerCase().includes("robot"):
      MetricIcon = LucidePersonStanding;
      metric_value = `${metric.value}`;
      color = "red-500";
      break;
    default:
      MetricIcon = Trash2;
      metric_value = `${metric.value} %`;
  }

  return { MetricIcon, color, metric_value };
};


export const calculateCollectionPriority = (
  fillLevel: number,
  airQualityIndex: number
) => {
  const score = calculatePriorityScore(fillLevel, airQualityIndex);
  const priority = getPriorityLevel(score);
  return { score, priority };
};

