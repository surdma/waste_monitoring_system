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
import axios from "axios";
import { useState } from "react";


const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://127.0.0.1:8000"

export const fetchWard = async (ward: string, timeRange: string) => {
  const res = await axios.get(
    `${BASE_URL}/bin/historical/${ward}?time_range=${timeRange}`
  );
  if (res.status !== 200)
    throw new Error("Failed to load simulation activities");
  return res.data.sensor_data || [];
};



// export const historicalDataQuery = async (ward: string, timeRange: string) => {
//   return useQuery({
//     queryKey: [ward],
//     queryFn: () => fetchWard(ward, timeRange),
//     experimental_prefetchInRender: true,
//   });
// };

const useWardRealTimeData = () => {

  const [wards, setWards] = useState<WardData[]>(initialWards);
  const [airQuality, setAirQuality] =
    useState<AirQualityData[]>(initialAirQuality);
  const [disinfectantSystems, setDisinfectantSystems] = useState<
    DisinfectantSystem[]
  >(initialDisinfectantSystems);
  const [disinfectantConcentration, setDisinfectantConcentration] = useState<
    DisinfectantConcentrationData[]
  >(initialDisinfectantConcentration);
  const [activityLogs, setActivityLogs] = useState<ActivityLogEntry[]>(
    initialWardActivityLogs
  );
  const [wardAlerts, setWardAlerts] = useState<WardAlert[]>(initialWardAlerts);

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
  };
};
export default useWardRealTimeData;
