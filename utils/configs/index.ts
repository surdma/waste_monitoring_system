import { StatusConfig, PriorityConfig, Metric, BinData } from "@/interfaces";
import {
  RobotStatus,
  AlertPriority,
  BinStatus,
  AirQualityStatus,
  CollectionPriority,
  SensorType,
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
import { formatDateTime } from "../formatters";
import {
  startOfMinute,
  startOfHour,
  startOfDay,
  startOfWeek,
  startOfMonth,
  startOfYear,
  add,
} from "date-fns"; // Install date-fns if needed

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
  fill_level: number,
  airQualityIndex: number
): number => {
  // Fill level weight: 60%, Air quality weight: 40%
  const fillWeight = fill_level * 0.6;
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
  // const criticalBins = currentBins.filter((bin) => bin.fill_level > 80);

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
      metric_value = `${metric.value.toFixed(2)}`;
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
  fill_level: number,
  airQualityIndex: number
) => {
  const score = calculatePriorityScore(fill_level, airQualityIndex);
  const priority = getPriorityLevel(score);
  return { score, priority };
};

// Get human-readable label for chart_key
export const getChartLabel = (key: SensorType) => {
  switch (key) {
    case "waste_level":
      return "Waste Level (%)";
    case "aqi_level":
      return "Air Quality Index";
    case "disinfectant_level":
      return "Disinfectant Level (%)";
    default:
      return key;
  }
};

// Adaptive tick formatter for ECharts (works with millisecond timestamps)
export const getTickFormatter = (timeRange: string) => (value: number) => {
  const date = new Date(value);
  switch (timeRange) {
    case "hourly":
    case "24h":
      return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
    case "7d":
    case "30d":
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    case "1m":
    case "3m":
    case "6m":
      return date.toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      });
    case "1y":
      return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    default:
      return formatDateTime(date.toISOString());
  }
};

// Get x-axis interval and range for ECharts
export const getXAxisConfig = (timeRange: string, now: Date) => {
  let min: number, max: number, interval: number | undefined;

  switch (timeRange) {
    case "hourly":
      min = new Date(now.getTime() - 60 * 60 * 1000).getTime();
      max = now.getTime();
      interval = 60 * 60 * 1000; // 10 minutes
      break;
    case "24h":
      // Start from midnight of the current day
      min = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
      ).getTime();
      max = min + 24 * 60 * 60 * 1000;
      interval = 60 * 60 * 1000; // 1 hour
      break;
    case "7d":
      min = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).getTime();
      max = now.getTime();
      interval = 24 * 60 * 60 * 1000; // 1 day
      break;
    case "30d":
      min = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).getTime();
      max = now.getTime();
      interval = 7 * 24 * 60 * 60 * 1000; // 1 week
      break;
    case "3m":
      min = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000).getTime();
      max = now.getTime();
      interval = 15 * 24 * 60 * 60 * 1000; // ~2 weeks
      break;
    case "6m":
      min = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000).getTime();
      max = now.getTime();
      interval = 30 * 24 * 60 * 60 * 1000; // ~1 month
      break;
    case "1y":
      min = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000).getTime();
      max = now.getTime();
      interval = 30 * 24 * 60 * 60 * 1000; // ~1 month
      break;
    default:
      min = new Date(now.getTime() - 24 * 60 * 60 * 1000).getTime();
      max = now.getTime();
      interval = 1 * 60 * 1000; // 1 min
  }

  return { min, max, interval };
};

// Filter data based on selected time range and sensor type
export function filterDataByTimeRange(
  timeRange: string,
  chart_key: SensorType,
  chart_data: BinData[] | undefined
): { timestamp: Date; value: number }[] {
  if (!chart_data) return [];

  const now = new Date();
  let since: Date;
  switch (timeRange) {
    case "24h":
      since = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      break;
    case "7d":
      since = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      break;
    case "30d":
      since = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    case "1m":
      since = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    case "3m":
      since = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      break;
    case "6m":
      since = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
      break;
    case "1y":
      since = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      break;
    default:
      since = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  }

  // Filter data within range
  const filtered = chart_data
    .filter(
      (d) => new Date(d.timestamp) >= since && d.sensor_type === chart_key
    ) // Assume BinData has sensor_type if needed
    .map((d) => ({ timestamp: new Date(d.timestamp), value: d.value }));

  // Aggregate based on timeRange granularity to decluster
  const bucketSizeMap: Record<
    string,
    {
      truncFn: (date: Date) => Date;
      interval: { minutes?: number; hours?: number; days?: number };
    }
  > = {
    "24h": { truncFn: startOfMinute, interval: { minutes: 1 } }, // Per minute
    "7d": { truncFn: startOfHour, interval: { hours: 1 } }, // Hourly
    "30d": { truncFn: startOfDay, interval: { days: 1 } }, // Daily
    "1m": { truncFn: startOfDay, interval: { days: 1 } },
    "3m": { truncFn: startOfWeek, interval: { days: 7 } }, // Weekly
    "6m": { truncFn: startOfMonth, interval: { days: 30 } }, // Monthly
    "1y": { truncFn: startOfMonth, interval: { days: 30 } }, // Monthly
  };
  const { truncFn, interval } =
    bucketSizeMap[timeRange] || bucketSizeMap["24h"];

  const aggregated = new Map<string, { sum: number; count: number }>();
  filtered.forEach((d) => {
    const bucketKey = truncFn(d.timestamp).toISOString();
    const entry = aggregated.get(bucketKey) || { sum: 0, count: 0 };
    entry.sum += d.value;
    entry.count++;
    aggregated.set(bucketKey, entry);
  });

  const result: { timestamp: Date; value: number }[] = [];
  let current = truncFn(since);
  while (current < now) {
    const key = current.toISOString();
    const entry = aggregated.get(key);
    result.push({
      timestamp: current,
      value: entry ? entry.sum / entry.count : 0, // Average; fallback to 0 if no data
    });
    current = add(current, interval);
  }

  return result;
}
