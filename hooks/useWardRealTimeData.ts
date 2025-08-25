import { initialAirQuality } from "@/constants/data";
import { WasteBinData, AirQualityData, ActivityLogEntry } from "@/interfaces";
import { useState } from "react";

    // selectedWard,
    // initialWasteBins,
    // initialAirQuality,
    // initialWardActivityLogs


const useWardRealTimeData = () => {
  const [wasteBins, setWasteBins] = useState<WasteBinData[]>([]);
  const [airQuality, setAirQuality] =
    useState<AirQualityData[]>(initialAirQuality);
  const [activityLogs, setActivityLogs] = useState<ActivityLogEntry[]>([]);

  return {
    wasteBins,
    setWasteBins,
    airQuality,
    setAirQuality,
    activityLogs,
    setActivityLogs,
  };
};
export default useWardRealTimeData;
