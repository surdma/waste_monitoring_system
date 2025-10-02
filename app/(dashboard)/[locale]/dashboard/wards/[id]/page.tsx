/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { initialWards } from "@/constants/data";
import useWardRealTimeData, { fetchWard } from "@/hooks/useWardRealTimeData";
import { useUserStore } from "@/stores/userStore";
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
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import MetricSection from "@/components/MetricSection";
import { BinData, Metric } from "@/interfaces";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getAirQualityConfig,
  getBinStatusConfig,
  getStatusColor,
} from "@/utils/configs";
import { Badge } from "@/components/ui/badge";
import Loading from "@/components/loading";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import AnalyticCard from "@/components/AnalyticCard";

export default function WardPage() {
  const params = useParams();
  const ward = `${params.id}`;

  const {
    wards,
    airQuality,
    wardAlerts,
    disinfectantSystems,
    disinfectantConcentration,

  } = useWardRealTimeData();

  

  const { data, isLoading } = useQuery({
    queryKey: [ward],
    queryFn: () => fetchWard(ward, "7d"),
    experimental_prefetchInRender: true,
  });



  console.log("Fetched ward data:", data?.length);
  console.log("First  data points:", data?.slice(0, 1));
  console.log("Last  data points:", data?.slice(-1));

  const chart_data: BinData[] = data || [];

  // Compute waste level metrics
  const waste_level_datas = chart_data
    .filter((d) => d.sensor_type === "waste_level")
    .map((d) => d.value);

  const maxWasteLevel = waste_level_datas.length
    ? Math.max(...waste_level_datas, 0)
    : 0;
  const minWasteLevel = waste_level_datas.length
    ? Math.min(...waste_level_datas, 0)
    : 0;
  const avgWasteLevel = waste_level_datas.length
    ? waste_level_datas.reduce((sum, val) => sum + val, 0) /
      waste_level_datas.length
    : 0;

  // Compute air quality metrics
  const air_quality_datas = chart_data
    .filter((d) => d.sensor_type === "aqi_level")
    .map((d) => d.value);

  const maxAirQuality = air_quality_datas.length
    ? Math.max(...air_quality_datas, 0)
    : 0;
  const minAirQuality = air_quality_datas.length
    ? Math.min(...air_quality_datas, 0)
    : 0;
  const avgAirQuality = air_quality_datas.length
    ? air_quality_datas.reduce((sum, val) => sum + val, 0) /
      air_quality_datas.length
    : 0;

  const { user } = useUserStore();

  // Modal states
  const [binDetailsOpen, setBinDetailsOpen] = useState(false);
  const [complaintModalOpen, setComplaintModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const current_ward =
    initialWards.find((w) => w.id === ward) || initialWards[0];

  const currentAirQuality = airQuality.find((a) => a.wardId === current_ward.id);
  const currentAlerts = wardAlerts.filter(
    (a) => a.wardId === current_ward.id && !a.resolved
  );

  const currentDisinfectantSystem = disinfectantSystems.find(
    (d) => d.wardId === current_ward.id
  );
  const currentDisinfectantConcentration = disinfectantConcentration.find(
    (d) => d.wardId === current_ward.id
  );

  const averageFillLevel =
    wards.length > 0
      ? wards.reduce((sum, bin) => sum + bin.fill_level, 0) / wards.length
      : 0;

  const collections_today = wards.reduce(
    (sum, bin) => sum + bin.collections_today,
    0
  );

  // Determine collection priority based on waste level
  const getCollectionPriority = (wasteLevel: number) => {
    if (wasteLevel >= 80) return "Critical";
    if (wasteLevel >= 50) return "High";
    if (wasteLevel >= 20) return "Medium";
    return "Low";
  };

  const ward_metrics: Metric[] = [
    {
      id: 0,
      title: "Waste Level",
      value: avgWasteLevel,
      status: current_ward.status || "Empty",
    },
    {
      id: 1,
      title: "Air Quality Index",
      value: avgAirQuality,
      status: currentAirQuality?.status || "Unknown",
    },
    {
      id: 2,
      title: "Collections",
      caption: "Completed today",
      value: collections_today,
    },
    {
      id: 3,
      title: "Active Alerts",
      caption: `${
        currentAlerts.length === 0 ? "No active alerts" : "Require attention"
      }`,
      value: currentAlerts.length,
    },
    {
      id: 4,
      title: "Collection Priority",
      value: avgWasteLevel.toFixed(1),
      status: getCollectionPriority(avgWasteLevel),
    },
  ];

  if (!user || isLoading) return <Loading />;

  return (
    <main className="flex-1 flex flex-col min-w-0 overflow-y-scroll scrollbar-hide">
      <PageHeader
        title={current_ward.name}
        assest={{
          Icon: Trash,
          PopIcon: Shredder,
          color: "blue-500",
        }}
        location={""}
        timestamp={`Last Inspection: ${formatTime(current_ward.last_inspection)}`}
      >
        <div className="flex items-center space-x-3">
          {user.role === "Guest" && (
            <Button onClick={() => setComplaintModalOpen(true)}>
              <MessageSquare className="w-4 h-4 mr-2" />
              Submit Complaint
            </Button>
          )}
          {(user.role === "Admin" || user.role === "Staff") && (
            <div className="flex flex-col sm:flex-row gap-2.5">
              <Button variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Log Activity
              </Button>
              <Button onClick={() => setReportModalOpen(true)}>
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </div>
          )}
        </div>
      </PageHeader>

      <MetricSection metrics={ward_metrics} />

      <div className="px-6 my-6">
        <AnalyticCard
          title="Medical Waste Analytics"
          chart_data={chart_data}
          chart_key="waste_level"
          metrics={[
            {
              title: "Max Waste Level",
              value: `${maxWasteLevel.toFixed(1)}%`,
              color: "emerald",
            },
            {
              title: "Min Waste Level",
              value: `${minWasteLevel.toFixed(1)}%`,
              color: "blue",
            },
            {
              title: "Avg Waste Level",
              value: `${avgWasteLevel.toFixed(1)}%`,
              color: "yellow",
            },
          ]}
          // timeRange={timeRange}
          // setTimeRange={setTimeRange}
        />
      </div>

      <div className="px-6 my-6">
        <AnalyticCard
          title="Environmental Analytics"
          chart_data={chart_data}
          chart_key="aqi_level"
          // timeRange={timeRange}
          // setTimeRange={setTimeRange}
          metrics={[
            {
              title: "Air Quality Index",
              value: `${avgAirQuality.toFixed(1)}`,
              color: "green",
            },
            {
              title: "Max Air Quality",
              value: `${maxAirQuality.toFixed(1)}`,
              color: "cyan",
            },
            {
              title: "Min Air Quality",
              value: `${minAirQuality.toFixed(1)}`,
              color: "purple",
            },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-6 my-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="h-full dark:dark:bg-slate-800/30 border-blue-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 ">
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
                    className="p-4 dark:dark:bg-slate-800/30 rounded-xl border border-slate-700/50 cursor-pointer hover:dark:dark:bg-slate-800/50 transition-all"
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
                          <h3 className="font-medium ">{current_ward.id}</h3>
                          <p className="text-sm ">{current_ward.location}</p>
                        </div>
                      </div>
                      <Badge
                        className={`${
                          getBinStatusConfig(current_ward.status).color
                        } `}
                      >
                        {current_ward.fill_level.toFixed(1)}%
                      </Badge>
                    </div>

                    <div className="mb-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${current_ward.fill_level}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-2 rounded-full transition-all duration-1000 bg-${getStatusColor(
                          current_ward?.status || "empty"
                        )} `}
                      />
                    </div>

                    <div className="flex justify-between items-center gap-4 text-sm">
                      <div>
                        <span className="">Capacity: </span>
                        <span className="font-medium ">
                          {current_ward.capacity}L
                        </span>
                      </div>

                      <div>
                        <span className="">Priority: </span>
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

                    <div className="mt-3 text-xs ">
                      Last drop: {formatTime(current_ward.last_update)}
                    </div>
                  </motion.div>

                  <div className="dark:dark:bg-slate-800/30 rounded-xl p-4 border border-slate-700/50 mt-4">
                    <h4 className="font-medium mb-3">Maintenance Status</h4>
                    <div className="text-sm  space-y-1">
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
                <div className="text-center py-8 ">
                  <Trash2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No medical waste bin data available</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full dark:dark:bg-slate-800/30 border-green-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 ">
                <Wind className="w-5 h-5" />
                <span>Gas Pollutant Monitoring</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentAirQuality ? (
                <div className="space-y-4">
                  <div className="text-center p-4 dark:dark:bg-slate-800/30 rounded-xl border border-slate-700/50">
                    <div
                      className={`text-3xl font-bold ${
                        getAirQualityConfig(currentAirQuality.status).textColor
                      }`}
                    >
                      {currentAirQuality.gasPollutantIndex}
                    </div>
                    <div className="text-sm ">Air Pollutant/Quality Index</div>
                    <Badge
                      className={`mt-2 ${
                        getAirQualityConfig(currentAirQuality.status).color
                      } `}
                    >
                      {currentAirQuality.status}
                    </Badge>
                  </div>

                  <div className="dark:dark:bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
                    <h4 className="text-sm font-medium text-slate-300 mb-2">
                      Measurement Focus
                    </h4>
                    <div className="text-xs  space-y-1">
                      <div>• Gas pollutant concentration levels</div>
                      <div>• Airborne contaminant detection</div>
                      <div>• Real-time air quality assessment</div>
                    </div>
                    <div className="text-xs  mt-2">
                      Last measurement:{" "}
                      {formatTime(currentAirQuality.lastMeasurement)}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 ">
                  <Wind className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No air quality data available</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full dark:dark:bg-slate-800/30 border-teal-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 ">
                <FlaskConical className="w-5 h-5" />
                <span>Disinfectant System</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentDisinfectantSystem && currentDisinfectantConcentration ? (
                <div className="space-y-4">
                  <div className="dark:dark:bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                    <h4 className="font-medium  mb-3">
                      Bin Area Concentration
                    </h4>
                    <div className="text-center mb-3">
                      <div className="text-2xl font-bold text-blue-400">
                        {currentDisinfectantConcentration.concentrationLevel}%
                      </div>
                      <div className="text-sm ">Active Concentration</div>
                      <Badge className="mt-1 bg-blue-500/20 text-blue-400 border border-blue-500/30">
                        {currentDisinfectantConcentration.concentrationStatus}
                      </Badge>
                    </div>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${currentDisinfectantConcentration.concentrationLevel}%`,
                      }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-2 rounded-full transition-all duration-1000 bg-${getStatusColor(
                        currentDisinfectantConcentration.concentrationStatus ||
                          "empty"
                      )} `}
                    />

                    <div className="text-xs ">
                      Last spray:{" "}
                      {formatTime(
                        currentDisinfectantConcentration.lastSprayTime
                      )}
                    </div>
                  </div>

                  <div className="dark:dark:bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                    <h4 className="font-medium  mb-3">Tank System</h4>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="">Tank Level</span>
                      <span className="font-medium ">
                        {currentDisinfectantSystem.tankLevel}%
                      </span>
                    </div>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${currentDisinfectantSystem.tankLevel}%`,
                      }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-2 rounded-full transition-all duration-1000 bg-${getStatusColor(
                        currentDisinfectantSystem.status || "empty"
                      )} `}
                    />
                    <div className="grid grid-cols-2 gap-2 text-xs ">
                      <div>
                        Sprays today:{" "}
                        <span className="">
                          {currentDisinfectantSystem.sprayCount}
                        </span>
                      </div>
                      <div>
                        Days remaining:{" "}
                        <span className="">
                          {currentDisinfectantSystem.estimatedDaysRemaining}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 ">
                  <FlaskConical className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">
                    No disinfectant system data available
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
