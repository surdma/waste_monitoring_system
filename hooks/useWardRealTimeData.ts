import {
  initialAirQuality,
  initialDisinfectantConcentration,
  initialDisinfectantSystems,
  initialWardActivityLogs,
  initialWardAlerts,
  initialWards,
} from "@/constants/data";
import {
  AirQualityData,
  ActivityLogEntry,
  WardAlert,
  DisinfectantConcentrationData,
  DisinfectantSystem,
  WardData,
} from "@/interfaces";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://127.0.0.1:8000";

export const fetchWard = async (ward: string, timeRange: string) => {
  const res = await fetch(`${BASE_URL}/bin/historical/${ward}?time_range=${timeRange}`);
  if (!res.ok) throw new Error("Failed to load simulation activities");
  return res.json().then((data) => data.sensor_data || []);
};

const useWardRealTimeData = () => {
  const [wards, setWards] = useState<WardData[]>(initialWards);
  const [airQuality, setAirQuality] = useState<AirQualityData[]>(initialAirQuality);
  const [disinfectantSystems, setDisinfectantSystems] = useState<DisinfectantSystem[]>(initialDisinfectantSystems);
  const [disinfectantConcentration, setDisinfectantConcentration] = useState<DisinfectantConcentrationData[]>(initialDisinfectantConcentration);
  const [activityLogs, setActivityLogs] = useState<ActivityLogEntry[]>(initialWardActivityLogs);
  const [wardAlerts, setWardAlerts] = useState<WardAlert[]>(initialWardAlerts);

  // Example: Add query for historical data if needed in real-time context
  const { data: historicalData } = useQuery({
    queryKey: ["historical", "defaultWard", "7d"], // Prefetch default
    queryFn: () => fetchWard("defaultWard", "7d"), // Replace with actual ward
    initialData: [], // Use empty array to show UI fast
    staleTime: 5 * 60 * 1000, // Cache for 5 mins
  });

  // Update states with historical data if needed (e.g., on mount)
  // ...

  return {
    wards,
    setWards,
    airQuality,
    setAirQuality,
    disinfectantSystems,
    setDisinfectantSystems,
    disinfectantConcentration,
    setDisinfectantConcentration,
    activityLogs,
    setActivityLogs,
    wardAlerts,
    setWardAlerts,
    historicalData, // Expose for components
  };
};

export default useWardRealTimeData;