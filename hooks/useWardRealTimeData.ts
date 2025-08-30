import {
  initialAirQuality,
  initialDisinfectantConcentration,
  initialDisinfectantSystems,
  initialWardActivityLogs,
  initialWardAlerts,
  initialWasteBins,
} from "@/constants/data";
import {
  WasteBinData,
  AirQualityData,
  ActivityLogEntry,
  WardAlert,
  DisinfectantConcentrationData,
  DisinfectantSystem,
} from "@/interfaces";
import { useState } from "react";


const useWardRealTimeData = () => {
  const [wasteBins, setWasteBins] = useState<WasteBinData[]>(initialWasteBins);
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
    wasteBins,
    setWasteBins,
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
