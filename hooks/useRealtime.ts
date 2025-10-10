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
  BinData,
} from "@/interfaces";
import { firestore_db } from "@/lib/firebase";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { useEffect, useState } from "react";

const useRealtime = (binId: string = "BIN-001") => {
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
  const [binData, setBinData] = useState<BinData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const readingsRef = collection(
      firestore_db,
      `sensors/A/bins/${binId}/readings`
    );
    const q = query(readingsRef, orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        try {
          const data = snapshot.docs.map((doc) => ({
            ...doc.data(),
            bin_id: doc.data().bin_id || binId,
          } as BinData));
          setBinData(data);
          setError(null);
        } catch (err) {
          console.error("Error processing Firestore data:", err);
          setError("Failed to fetch bin data");
        }
      },
      (err) => {
        console.error("Firestore subscription error:", err);
        setError("Failed to subscribe to bin data");
      }
    );

    return () => unsubscribe();
  }, [binId]);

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
    binData,
    error,
  };
};

export default useRealtime;