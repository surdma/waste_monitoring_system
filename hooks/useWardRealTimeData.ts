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
import { useState } from "react";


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
