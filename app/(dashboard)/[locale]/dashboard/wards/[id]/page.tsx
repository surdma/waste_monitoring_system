"use client";

import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { dummy_chart_data, initialWards } from "@/constants/data";
import useWardRealTimeData from "@/hooks/useWardRealTimeData";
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
import { useState } from "react";
import MetricSection from "@/components/MetricSection";
import { Metric } from "@/interfaces";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  getAirQualityConfig,
  getBinStatusConfig,
  getStatusColor,
} from "@/utils/configs";
import { Badge } from "@/components/ui/badge";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function WardPage({ params }: { params: { id: string } }) {
  const {
    wards,
    airQuality,
    wardAlerts,
    disinfectantSystems,
    disinfectantConcentration,
  } = useWardRealTimeData();

  const { user } = useUserStore();

  // Modal states
  const [binDetailsOpen, setBinDetailsOpen] = useState(false);
  const [complaintModalOpen, setComplaintModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const currentWard =
    initialWards.find((w) => w.id === params.id) || initialWards[0];

  const currentAirQuality = airQuality.find((a) => a.wardId === currentWard.id);
  const currentAlerts = wardAlerts.filter(
    (a) => a.wardId === currentWard.id && !a.resolved
  );

  const currentDisinfectantSystem = disinfectantSystems.find(
    (d) => d.wardId === currentWard.id
  );
  const currentDisinfectantConcentration = disinfectantConcentration.find(
    (d) => d.wardId === currentWard.id
  );

  const averageFillLevel =
    wards.reduce((sum, bin) => sum + bin.fillLevel, 0) /
    wards.length;

  const collectionsToday = wards.reduce(
    (sum, bin) => sum + bin.collectionsToday,
    0
  );

  const ward_metrics: Metric[] = [
    {
      id: 0,
      title: "Waste Level",
      value: averageFillLevel,
      status: currentWard.status || "Empty",
    },
    {
      id: 1,
      title: "Air Quality Index",
      value: currentAirQuality?.qualityIndex || 82,
      status: currentAirQuality?.status || "Good",
    },
    {
      id: 2,
      title: "Collections",
      caption: "Completed today",
      value: collectionsToday,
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
      id: 3,
      title: "Collection Priority",
      value: 76,
      status: "critical",
    },
  ];

  return (
    <main className="flex-1 flex flex-col min-w-0 overflow-y-scroll scrollbar-hide">
      <PageHeader
        title={currentWard.name}
        assest={{
          Icon: Trash,
          PopIcon: Shredder,
          color: "blue-500",
        }}
        location={""}
        timestamp={`Last Inspection: ${formatTime(currentWard.lastInspection)}`}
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6  px-6 my-6">
        <AnalyticCard
          title="Medical Waste Analytics"
          metrics={[
            {
              title: "Collection Efficiency",
              value: "94.2%",
              color: "emerald",
            },
            { title: "Avg Response Time", value: "2.3h", color: "blue" },
            { title: "Collections/Day", value: "12", color: "yellow" },
          ]}
        />
        <AnalyticCard
          title="Environmental Analytics"
          metrics={[
            {
              title: " Air Quality Index",
              value: "88%",
              color: "green",
            },
            { title: "Disinfectant Level", value: "75%", color: "cyan" },
            { title: "Sprays Today", value: "4", color: "purple" },
          ]}
        />

        {/* <div className="text-center ">
                    <LineChart className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Gas Pollutant Trends</p>
                    <p className="text-xs">Disinfection effectiveness</p>
                  </div> */}

        {/* <div className="text-center ">
                  <PieChart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">
                    Collection Priority Analysis
                  </p>
                  <p className="text-sm text-slate-600">
                    Priority scoring effectiveness and response times
                  </p>
                </div> */}
      </div>

      <div className="px-6 my-6">
        <AnalyticCard title="Priority Collection Performance" metrics={[]} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-6 my-6">
        {/* Medical Waste Status */}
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
              {currentWard ? (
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
                            getBinStatusConfig(currentWard.status).bgColor
                          } flex items-center justify-center`}
                        >
                          <Trash2
                            className={`w-6 h-6 ${
                              getBinStatusConfig(currentWard.status).textColor
                            }`}
                          />
                        </div>
                        <div>
                          <h3 className="font-medium ">{currentWard.id}</h3>
                          <p className="text-sm ">{currentWard.location}</p>
                        </div>
                      </div>
                      <Badge
                        className={`${
                          getBinStatusConfig(currentWard.status).color
                        } `}
                      >
                        {currentWard.fillLevel.toFixed(1)}%
                      </Badge>
                    </div>

                    <div className="mb-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${currentWard.fillLevel}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-2 rounded-full transition-all duration-1000 bg-${getStatusColor(
                          currentWard?.status || "empty"
                        )} `}
                      />
                    </div>

                    <div className="flex justify-between items-center gap-4 text-sm">
                      <div>
                        <span className="">Capacity: </span>
                        <span className="font-medium ">
                          {currentWard.capacity}L
                        </span>
                      </div>

                      <div>
                        <span className="">Priority: </span>
                        <span
                          className={`font-medium ${
                            currentWard.collectionPriority === "Critical"
                              ? "text-red-400"
                              : "text-green-400"
                          }`}
                        >
                          {currentWard.collectionPriority}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 text-xs ">
                      Last drop: {formatTime(currentWard.lastDrop)}
                    </div>
                  </motion.div>

                  <div className="dark:dark:bg-slate-800/30 rounded-xl p-4 border border-slate-700/50 mt-4">
                    <h4 className="font-medium mb-3">Maintenance Status</h4>
                    <div className="text-sm  space-y-1">
                      <div className="flex justify-between">
                        <span>Current Level:</span>
                        <span
                          className={`text-${getStatusColor(
                            currentWard.status
                          )}`}
                        >
                          {currentWard.status || "Unknown"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Last Maintenance:</span>
                        <span>
                          {formatTime(currentWard.lastMaintenance) || "N/A"}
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

        {/* Air Quality Status */}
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
                    <div className="text-sm ">Ait Pollutant/Quality Index</div>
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

        {/* Disinfectant System */}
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
                    {/* <Progress
                      value={
                        currentDisinfectantConcentration.concentrationLevel
                      }
                      className="h-2 mb-2"
                    /> */}
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${currentDisinfectantConcentration.concentrationLevel}%`,
                      }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-2 rounded-full transition-all duration-1000 bg-${getStatusColor(
                        currentDisinfectantConcentration.concentrationStatus || "empty"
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

interface CardProp {
  title: string;
  value: string;
  color: string;
}

const AnalyticCard: React.FC<{
  title: string;
  metrics?: CardProp[];
}> = ({ title, metrics }) => {
  return (
    <Card className="dark:bg-slate-800/30  border-slate-700/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="h-80 text-xs  rounded-lg flex items-center justify-center">
            <ResponsiveContainer width="100%" height={"100%"}>
              <LineChart data={dummy_chart_data} >
                <XAxis dataKey="date" />
                <YAxis
                  label={{
                    value: "AQI",
                    angle: -90,
                    position: "insideLeft",
                  }}
                />{" "}
                <Tooltip
                  labelStyle={{
                    color: "black",
                  }}
                />
                <Line
                  type="basis"
                  dataKey="aqi"
                  stroke="#8884d8"
                  strokeWidth={1}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {metrics && (
            <div className="grid grid-cols-3 gap-4 text-center">
              {metrics.map((metric, idx) => {
                return (
                  <div
                    key={idx}
                    className="border-2 dark:bg-slate-800/50 rounded-lg p-3"
                  >
                    <div
                      className={`text-lg font-bold text-${metric.color}-400`}
                    >
                      {metric.value}
                    </div>
                    <div className="text-xs text-slate-400">{metric.title}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
