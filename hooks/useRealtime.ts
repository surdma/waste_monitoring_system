import { ChartData } from "@/interfaces";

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

const clampPct = (v: number | undefined) =>
  Math.max(0, Math.min(100, typeof v === "number" ? v : 0));

const useRealtime = (wardId: string, binId: string) => {
  const [binData, setBinData] = useState<ChartData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [chartData, setChartData] = useState<ChartData[]>([]);

  useEffect(() => {
    const readingsRef = collection(
      firestore_db,
      `sensors/${wardId}/bins/${binId}/readings`
    );
    const q = query(readingsRef, orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        try {
          const chartRows: ChartData[] = snapshot.docs.map((doc) => {
            const d = doc.data();
            const timestamp =
              typeof d.timestamp === "string"
                ? d.timestamp
                : d.timestamp?.toDate?.()?.toISOString?.() ?? new Date().toISOString();
            const waste_level = clampPct(d.waste_level_percent);
            const aqi_level = clampPct(
              typeof d.aqi_percent === "number"
                ? d.aqi_percent
                : typeof d.air_quality_ratio === "number"
                ? d.air_quality_ratio * 100
                : 0
            );
            const disinfectant_level = d.spray_activated ? 100 : 0;

            return {
              timestamp,
              ward: wardId,
              bin_id: d.bin_id || binId,
              waste_level,
              aqi_level,
              temperature: typeof d.temperature === "number" ? d.temperature : 0,
              disinfectant_level,
            };
          });

          setChartData(chartRows);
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
  }, [wardId, binId]);

  return {
    binData,
    chartData,
    error,
  };
};

export default useRealtime;