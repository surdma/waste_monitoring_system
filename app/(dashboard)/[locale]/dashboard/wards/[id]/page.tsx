"use client";
import { Suspense, useContext } from "react";
import { useTranslations } from "next-intl";

import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { formatTime } from "@/utils/formatters";
import {
  MessageSquare,
  Plus,
  FileText,
  Trash,
  Shredder,
  Trash2,
  Wind,
  FlaskConical,
  CheckCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import MetricSection from "@/components/MetricSection";
import { Metric, WardData } from "@/interfaces";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getAirQualityConfig,
  getBinStatusConfig,
  getStatusColor,
} from "@/utils/configs";
import { Badge } from "@/components/ui/badge";
import Loading from "@/components/loading";
import { useParams } from "next/navigation";
import AnalyticCard from "@/components/AnalyticCard";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { BinStatusValues, CollectionPriorityValues } from "@/types";
import useRealtime from "@/hooks/useRealtime";
import { useUserStore } from "@/stores/userStore";

export default function WardPage() {
  const params = useParams();
  const ward = `${params.id}`;

  return (
    <Suspense fallback={<Loading />}>
      <WardContent ward={ward} />
    </Suspense>
  );
}

function WardContent({ ward }: { ward: string }) {
  const translate = useTranslations("Dashboard");
  const { user } = useUserStore();

  const WardSummaryZ = z.object({
    id: z.string(),
    name: z.string(),
    last_inspection: z.string().transform((s) => new Date(s)),
    bin_id: z.string(),
    collection_priority: z.enum(CollectionPriorityValues),
    priority_score: z.number(),
    location: z.string(),
    fill_level: z.number(),
    capacity: z.number().default(100),
    last_emptied: z.string().transform((s) => new Date(s)),
    last_update: z.string().transform((s) => new Date(s)),
    status: z.enum(BinStatusValues),
    temperature: z.number(),
    weight: z.number().optional(),
    segregation_type: z.string().optional(),
    collections_today: z.number(),
    estimated_full_time: z
      .string()
      .nullable()
      .optional()
      .transform((s) => (s ? new Date(s) : undefined)),
    last_maintenance: z.string().transform((s) => new Date(s)),
  });
  const BinSummaryZ = z.object({
    bin_id: z.string(),
    latest_timestamp: z.string().nullable().optional(),
    waste_level_percent: z.number(),
    air_quality_level: z.number(),
    spray_activated: z.boolean(),
    aqi_percent: z.number(),
  });
  const WardDetailZ = z.object({
    ward: WardSummaryZ,
    bins: z.array(BinSummaryZ),
  });

  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://127.0.0.1:8000";

  async function fetchWardDetail(id: string) {
    const res = await fetch(`${BASE_URL}/wards/${id}`, {
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) throw new Error(`Failed to load ward ${id}: ${res.status}`);
    const json = await res.json();
    const parsed = WardDetailZ.safeParse(json);
    if (!parsed.success) throw new Error("Invalid ward detail shape");
    return parsed.data;
  }

  const {
    data: wardDetail,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["ward-detail", ward],
    queryFn: () => fetchWardDetail(ward),
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });

  const defaultBinId = wardDetail?.bins[0]?.bin_id ?? "BIN-001";

  const binData =
    wardDetail?.bins.filter((d) => d.bin_id === defaultBinId) || [];

  // Real-time readings subscription for charts
  // Replace with your updated hook that takes ward and binId
  const { chartData, error: chartError } = useRealtime(ward, defaultBinId);

  // Use ChartData for analytics cards
  const analyticsData = chartData;

  const wasteSeries = analyticsData.map((d) => d.waste_level);
  const maxWasteLevel = wasteSeries.length ? Math.max(...wasteSeries, 0) : 0;
  const minWasteLevel = wasteSeries.length ? Math.min(...wasteSeries, 0) : 0;
  const avgWasteLevel = wasteSeries.length
    ? wasteSeries.reduce((sum, val) => sum + val, 0) / wasteSeries.length
    : 0;

  const aqiSeries = analyticsData.map((d) => d.aqi_level);
  const maxAirQuality = aqiSeries.length ? Math.max(...aqiSeries, 0) : 0;
  const minAirQuality = aqiSeries.length ? Math.min(...aqiSeries, 0) : 0;
  const avgAirQuality = aqiSeries.length
    ? aqiSeries.reduce((sum, val) => sum + val, 0) / aqiSeries.length
    : 0;

  const clampPct = (v: number | undefined) =>
    Math.max(0, Math.min(100, typeof v === "number" ? v : 0));

  const current_ward = wardDetail?.ward as unknown as WardData;

  // WHO-aligned tooltip text for guidance
  const whoWasteTip =
    "WHO guidance: Segregate at source; monitor fill levels to prevent overflows; ensure timely collection.";
  const whoAirTip =
    "WHO guidance: Maintain indoor air quality; monitor pollutant indicators; apply ventilation/disinfection when needed.";
  const whoDisinfectTip =
    "WHO guidance: Use disinfectants responsibly; track usage and maintenance; avoid overexposure.";

  // Restore core action buttons
  const [binDetailsOpen, setBinDetailsOpen] = useState(false);
  const [complaintModalOpen, setComplaintModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const ward_metrics: Metric[] = [
    {
      id: 0,
      title: translate("waste_level"),
      value: avgWasteLevel.toFixed(1),
      status: current_ward?.status || translate("empty"),
    },
    {
      id: 1,
      title: translate("air_quality_index"),
      value: avgAirQuality.toFixed(1),
      // status: translate("unknown"),
    },
    {
      id: 2,
      title: translate("collections"),
      caption: translate("completed_today"),
      value: current_ward?.collections_today ?? 0,
    },
    // {
    //   id: 3,
    //   title: translate("active_alerts"),
    //   caption: translate("no_active_alerts"),
    //   value: 0,
    // },
    {
      id: 3,
      title: translate("collection_priority"),
      value: avgWasteLevel.toFixed(0),
      status: current_ward?.collection_priority || "Low",
    },
  ];

  if (isLoading) return <Loading />;
  if (error)
    return <div className="text-red-400">{(error as Error).message}</div>;
  if (!current_ward) return <div className="text-slate-400">No ward data</div>;

  return (
    <main className="flex-1 flex flex-col min-w-0 overflow-y-scroll scrollbar-hide">
      <PageHeader
        title={current_ward.name}
        assest={{
          Icon: Trash,
          PopIcon: Shredder,
          color: "blue-500",
        }}
        location={current_ward.location}
        timestamp={`Last Inspection: ${formatTime(
          current_ward.last_inspection
        )}`}
      >
        {/* <div className="flex items-center space-x-3">
          {user?.role === "Guest" && (
            <Button onClick={() => setComplaintModalOpen(true)}>
              <MessageSquare className="w-4 h-4 mr-2" />
              Submit Complaint
            </Button>
          )}
          {(user?.role === "Admin" || user?.role === "Staff") && (
            <div className="flex flex-col sm:flex-row gap-2.5">
              <Button
                variant="outline"
                onClick={() => setBinDetailsOpen((b) => !b)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Log Activity
              </Button>
              <Button onClick={() => setReportModalOpen(true)}>
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </div>
          )}
        </div> */}
      </PageHeader>

      {chartError && (
        <div className="px-6 text-yellow-400">
          Realtime chart error: {chartError}
        </div>
      )}

      <MetricSection metrics={ward_metrics} />

      <div className="px-6 my-6">
        <AnalyticCard
          title="Medical Waste Analytics"
          chart_key="waste_level"
          chart_data={analyticsData}
          metrics={[
            {
              title: "Max Waste Level",
              value: `${maxWasteLevel}%`,
              color: "emerald",
            },
            {
              title: "Min Waste Level",
              value: `${minWasteLevel}%`,
              color: "blue",
            },
            {
              title: "Avg Waste Level",
              value: `${avgWasteLevel.toFixed(1)}%`,
              color: "yellow",
            },
          ]}
        />
      </div>

      <div className="px-6 my-6">
        <AnalyticCard
          title="Environmental Analytics"
          chart_key="aqi_level"
          chart_data={analyticsData}
          metrics={[
            {
              title: "Air Quality Index",
              value: `${avgAirQuality.toFixed(1)}%`,
              color: "green",
            },
            { title: "Max AQI", value: `${maxAirQuality}%`, color: "emerald" },
            { title: "Min AQI", value: `${minAirQuality}%`, color: "blue" },
          ]}
        />
      </div>

      {/* <WardMonitoringPanels
        current_ward={current_ward}
        binData={binData}
        setBinDetailsOpen={setBinDetailsOpen}
      /> */}
    </main>
  );
}

const WardMonitoringPanels: React.FC<{
  current_ward: WardData;
  binData: Array<{
    timestamp: string;
    waste_level_percent: number;
    aqi?: number;
    aqi_percent?: number;
    air_quality_ratio?: number;
    spray_activated?: boolean;
  }>;
  setBinDetailsOpen: (open: boolean) => void;
}> = ({ current_ward, binData, setBinDetailsOpen }) => {
  // Clamp helper
  const clampPct = (v: number | undefined) =>
    Math.max(0, Math.min(100, typeof v === "number" ? v : 0));

  // Derive real-time metrics from Firestore readings
  const sorted = [...binData].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
  const latest = sorted[0];
  const wasteSeries = sorted.map((r) => clampPct(r.waste_level_percent));
  const aqiSeries = sorted.map((r) =>
    clampPct(typeof r.aqi === "number" ? r.aqi : r.aqi_percent || 0)
  );
  const rsRoSeries = sorted.map((r) =>
    typeof r.air_quality_ratio === "number" ? r.air_quality_ratio : 0
  );
  const spraySeries = sorted.map((r) => Boolean(r.spray_activated));

  // Aggregates
  const avgWaste = wasteSeries.length
    ? wasteSeries.reduce((a, b) => a + b, 0) / wasteSeries.length
    : 0;
  const maxWaste = wasteSeries.length ? Math.max(...wasteSeries) : 0;

  const avgAqi = aqiSeries.length
    ? aqiSeries.reduce((a, b) => a + b, 0) / aqiSeries.length
    : 0;
  const maxAqi = aqiSeries.length ? Math.max(...aqiSeries) : 0;

  const avgRsRo = rsRoSeries.length
    ? rsRoSeries.reduce((a, b) => a + b, 0) / rsRoSeries.length
    : 0;

  // Waste generation rate derived from last two readings (percent/hour)
  let wasteRatePerHour = 0;
  if (sorted.length >= 2) {
    const [r0, r1] = [sorted[0], sorted[1]];
    const dtSec =
      Math.max(
        1,
        new Date(r0.timestamp).getTime() / 1000 -
          new Date(r1.timestamp).getTime() / 1000
      ) || 1;
    wasteRatePerHour =
      ((clampPct(r0.waste_level_percent) - clampPct(r1.waste_level_percent)) /
        dtSec) *
      3600;
  }

  // Spray usage statistics: count rising edges in recent window
  let sprayEvents = 0;
  for (let i = 1; i < spraySeries.length; i++) {
    if (spraySeries[i] && !spraySeries[i - 1]) sprayEvents += 1;
  }

  // Air quality status from MQ135-derived percent/ratio (WHO guidance: lower ratios => poorer)
  const airQualityStatus =
    avgRsRo >= 2.0
      ? "Excellent"
      : avgRsRo >= 1.2
      ? "Good"
      : avgRsRo >= 0.8
      ? "Poor"
      : "Hazardous";

  // Concentration level proxy: fraction of time spray active in window (0–100%)
  const sprayActiveRatio =
    spraySeries.length > 0
      ? (spraySeries.filter(Boolean).length / spraySeries.length) * 100
      : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-6 my-6">
      \{" "}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="h-full dark:bg-slate-800/30 border-blue-700/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Trash2 className="w-5 h-5" />
              <span>Medical Waste Status</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {current_ward ? (
              <div className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setBinDetailsOpen(true)}
                  className="p-4 dark:bg-slate-800/30 rounded-xl border border-slate-700/50 cursor-pointer hover:dark:bg-slate-800/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-12 h-12 rounded-lg ${
                          getBinStatusConfig(current_ward.status).bgColor
                        } flex items-center justify-center`}
                      >
                        <Trash2
                          className={`w-6 h-6 ${
                            getBinStatusConfig(current_ward.status).textColor
                          }`}
                        />
                      </div>
                      <div>
                        <h3 className="font-medium">{current_ward.id}</h3>
                        <p className="text-sm">{current_ward.location}</p>
                      </div>
                    </div>
                    <Badge
                      className={`${
                        getBinStatusConfig(current_ward.status).color
                      }`}
                    >
                      {clampPct(current_ward.fill_level)}%
                    </Badge>
                  </div>

                  <div className="mb-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${clampPct(current_ward.fill_level)}%`,
                      }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-2 rounded-full transition-all duration-1000 bg-${getStatusColor(
                        current_ward?.status || "empty"
                      )}`}
                    />
                  </div>

                  <div className="flex justify-between items-center gap-4 text-sm">
                    <div>
                      <span>Capacity: </span>
                      <span className="font-medium">
                        {current_ward.capacity
                          ? `${current_ward.capacity}L`
                          : "—"}
                      </span>
                    </div>

                    <div>
                      <span>Priority: </span>
                      <span
                        className={`font-medium ${
                          current_ward.collection_priority === "Critical"
                            ? "text-red-400"
                            : "text-green-400"
                        }`}
                      >
                        {current_ward.collection_priority}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 text-xs">
                    Last drop: {formatTime(current_ward.last_update)}
                  </div>
                  <div className="mt-3 text-xs">
                    Waste gen. rate: {wasteRatePerHour.toFixed(2)} %/h
                  </div>
                  <div className="mt-3 text-xs">Peak today: {maxWaste}%</div>
                </motion.div>

                <div className="dark:bg-slate-800/30 rounded-xl p-4 border border-slate-700/50 mt-4">
                  <h4 className="font-medium mb-3">Maintenance Status</h4>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span>Current Level:</span>
                      <span
                        className={`text-${getStatusColor(
                          current_ward.status
                        )}`}
                      >
                        {current_ward.status || "Unknown"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Last Maintenance:</span>
                      <span>
                        {formatTime(current_ward.last_maintenance) || "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Trash2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No medical waste bin data available</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
      {/* Gas Pollutant Monitoring (original UI) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="h-full dark:bg-slate-800/30 border-green-700/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Wind className="w-5 h-5" />
              <span>Gas Pollutant Monitoring</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {latest ? (
              <div className="space-y-4">
                <div className="text-center p-4 dark:bg-slate-800/30 rounded-xl border border-slate-700/50">
                  <div
                    className={`text-3xl font-bold ${
                      getAirQualityConfig(airQualityStatus).textColor
                    }`}
                  >
                    {clampPct(
                      latest.air_quality_ratio ?? latest.aqi_percent ?? 0
                    ).toFixed(2)}
                  </div>
                  <div className="text-sm">Gas Pollutant Ratio</div>
                  <Badge
                    className={`mt-2 ${
                      getAirQualityConfig(airQualityStatus).color
                    }`}
                  >
                    {airQualityStatus}
                  </Badge>
                </div>

                <div className="dark:bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
                  <h4 className="text-sm font-medium text-slate-300 mb-2">
                    Measurement Focus
                  </h4>

                  <div className="flex flex-col space-y-2">
                    {[
                      "Gas pollutant concentration levels",
                      "Airborne contaminant detection",
                      "Real-time air quality assessment",
                    ].map((item) => (
                      <div key={item} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Wind className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No air quality data available</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
      {/* Disinfectant System (original UI) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="h-full dark:bg-slate-800/30 border-teal-700/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FlaskConical className="w-5 h-5" />
              <span>Disinfectant System</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {sorted.length ? (
              <div className="space-y-4">
                <div className="dark:bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                  <h4 className="font-medium mb-3">Bin Area Concentration</h4>
                  <div className="text-center mb-3">
                    <div className="text-2xl font-bold text-blue-400">
                      {clampPct(sprayActiveRatio).toFixed(2)}%
                    </div>
                    <div className="text-sm">Active Concentration</div>
                    <Badge className="mt-1 bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      {sprayActiveRatio > 50 ? "High" : "Adequate"}
                    </Badge>
                  </div>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${clampPct(sprayActiveRatio)}%`,
                    }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-2 rounded-full transition-all duration-1000 bg-${getStatusColor(
                      sprayActiveRatio > 50 ? "High" : "Medium"
                    )}`}
                  />

                  <div className="text-xs">
                    Last spray:{" "}
                    {latest?.spray_activated
                      ? formatTime(new Date(latest.timestamp))
                      : "—"}
                  </div>
                </div>

                <div className="dark:bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                  <h4 className="font-medium mb-3">Tank System</h4>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Spray State</span>
                    <span className="font-medium">
                      {latest?.spray_activated ? "Spraying" : "Idle"}
                    </span>
                  </div>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${latest?.spray_activated ? 100 : 0}%`,
                    }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-2 rounded-full transition-all duration-1000 bg-${getStatusColor(
                      latest?.spray_activated ? "High" : "Low"
                    )}`}
                  />
                  <div>
                    Spray Count: <span>{sprayEvents}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <FlaskConical className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No disinfectant system data available</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
