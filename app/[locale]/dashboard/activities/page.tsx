"use client";

import { useState } from "react";

import { motion } from "motion/react";
import {
  Trash2,
  Wind,
  MessageSquare,
  Plus,
  FileText,
  ShieldAlert,
  Thermometer,
  Droplets,
  Gauge,
  LineChart,
  BarChart3,
  Activity,
  Shield,
  Badge,
} from "lucide-react";

// Import sub-components
// import WardHeader from "./ward/WardHeader";
// import WardSidebar from "./ward/WardSidebar";
// import WardMetrics from "./ward/WardMetrics";
// import WardRightPanel from "./ward/WardRightPanel";
// import WardModals from "./ward/WardModals";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  initialWardAlerts,
  initialWards,
  initialHealthRisks,
} from "@/constants/data";
import {
  getBinStatusConfig,
  getAirQualityConfig,
  getPriorityConfig,
} from "@/utils/configs";
import { formatTime, formatDateTime } from "@/utils/formatters";
import useWardRealTimeData from "@/hooks/useWardRealTimeData";
import { WardMonitoringProps, WasteBinData, WardAlert } from "@/interfaces";
import { Progress } from "@/components/ui/progress";

export default function WardMonitoring({
  userRole,
  onNavigateBack,
}: WardMonitoringProps) {
  // State
  const [selectedWard, setSelectedWard] = useState("WARD-A");
  const [timeFilter, setTimeFilter] = useState("Today");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [wardAlerts, setWardAlerts] = useState(initialWardAlerts);

  // Real-time data
  const { wasteBins, airQuality, activityLogs } = useWardRealTimeData();

  // Modal states
  const [binDetailsOpen, setBinDetailsOpen] = useState(false);
  const [alertDetailsOpen, setAlertDetailsOpen] = useState(false);
  const [complaintModalOpen, setComplaintModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [selectedBin, setSelectedBin] = useState<WasteBinData | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<WardAlert | null>(null);

  const currentWard =
    initialWards.find((w) => w.id === selectedWard) || initialWards[0];
  const currentBins = wasteBins.filter((b) => b.wardId === selectedWard);
  const currentAirQuality = airQuality.find((a) => a.wardId === selectedWard);
  const currentAlerts = wardAlerts.filter(
    (a) => a.wardId === selectedWard && !a.resolved
  );

  const averageFillLevel =
    currentBins.reduce((sum, bin) => sum + bin.fillLevel, 0) /
    currentBins.length;
  const criticalBins = currentBins.filter((bin) => bin.fillLevel > 80).length;
  const collectionsToday = currentBins.reduce(
    (sum, bin) => sum + bin.collectionsToday,
    0
  );

  const handleBinDetails = (bin: WasteBinData) => {
    setSelectedBin(bin);
    setBinDetailsOpen(true);
  };

  const handleAlertDetails = (alert: WardAlert) => {
    setSelectedAlert(alert);
    setAlertDetailsOpen(true);
  };

  const handleMarkAlertResolved = (alertId: string) => {
    setWardAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId ? { ...alert, resolved: true } : alert
      )
    );
  };

  return (
    <div className="h-screen bg-slate-950 text-white overflow-hidden">
      {/* <WardHeader
        userRole={userRole}
        selectedWard={selectedWard}
        timeFilter={timeFilter}
        sidebarCollapsed={sidebarCollapsed}
        currentAlertsCount={currentAlerts.length}
        onNavigateBack={onNavigateBack}
        onWardChange={setSelectedWard}
        onTimeFilterChange={setTimeFilter}
        onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      /> */}

      <div className="flex h-[calc(100vh-4rem)]">
        {/* <WardSidebar
          sidebarCollapsed={sidebarCollapsed}
          currentWard={currentWard}
          currentBins={currentBins}
          averageFillLevel={averageFillLevel}
          criticalBins={criticalBins}
          collectionsToday={collectionsToday}
          airQualityStatus={currentAirQuality?.status || "Good"}
          onBinSelect={handleBinDetails}
        /> */}

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Ward Status Header */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="p-6 border-b border-slate-800/50 bg-slate-900/30 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-white">
                  {currentWard.name}
                </h1>
                <p className="text-slate-400">
                  Floor {currentWard.floor} • {currentWard.binCount} Waste Bins
                  • Last Inspection: {formatTime(currentWard.lastInspection)}
                </p>
              </div>

              <div className="flex items-center space-x-3">
                {userRole === "Guest" && (
                  <Button
                    onClick={() => setComplaintModalOpen(true)}
                    className="bg-blue-500/20 text-blue-400 border-blue-500/30 hover:bg-blue-500/30"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Submit Complaint
                  </Button>
                )}
                {(userRole === "Admin" || userRole === "Staff") && (
                  <>
                    <Button
                      variant="outline"
                      className="bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-700/50"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Log Segregation
                    </Button>
                    <Button
                      onClick={() => setReportModalOpen(true)}
                      className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/30"
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Generate Report
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* <WardMetrics
              averageFillLevel={averageFillLevel}
              criticalBins={criticalBins}
              airQualityIndex={currentAirQuality?.qualityIndex || 82}
              airQualityStatus={currentAirQuality?.status || "Good"}
              collectionsToday={collectionsToday}
              currentAlertsCount={currentAlerts.length}
            /> */}
          </motion.div>

          {/* Main Dashboard Content */}
          <div className="flex-1 p-6 overflow-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Waste Bins Status */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="h-full bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-white">
                      <Trash2 className="w-5 h-5" />
                      <span>Waste Bin Status</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {currentBins.map((bin) => {
                        const config = getBinStatusConfig(bin.status);

                        return (
                          <motion.div
                            key={bin.id}
                            whileHover={{ scale: 1.02 }}
                            onClick={() => handleBinDetails(bin)}
                            className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 cursor-pointer hover:bg-slate-800/50 transition-all"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                <div
                                  className={`w-3 h-3 rounded-full ${config.color}`}
                                />
                                <span className="font-medium text-white">
                                  {bin.id}
                                </span>
                                <span className="text-sm text-slate-400">
                                  {bin.location}
                                </span>
                              </div>
                              <Badge className={`${config.color} text-white`}>
                                {bin.fillLevel}%
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-xs text-slate-400">
                              <span>Type: {bin.segregationType}</span>
                              <span>Weight: {bin.weight.toFixed(1)}kg</span>
                              <span>Last Drop: {formatTime(bin.lastDrop)}</span>
                            </div>
                            <div className="mt-2">
                              <Progress value={bin.fillLevel} className="h-2" />
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Air Quality Status */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="h-full bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-white">
                      <Wind className="w-5 h-5" />
                      <span>Air Quality Monitoring</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {currentAirQuality && (
                      <div className="space-y-4">
                        <div className="text-center p-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
                          <div
                            className={`text-3xl font-bold ${
                              getAirQualityConfig(currentAirQuality.status)
                                .textColor
                            }`}
                          >
                            {currentAirQuality.qualityIndex}
                          </div>
                          <div className="text-sm text-slate-400">
                            Air Quality Index
                          </div>
                          <Badge
                            className={`mt-2 ${
                              getAirQualityConfig(currentAirQuality.status)
                                .color
                            } text-white`}
                          >
                            {currentAirQuality.status}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
                            <div className="flex items-center space-x-2 mb-2">
                              <Gauge className="w-4 h-4 text-blue-400" />
                              <span className="text-xs text-slate-400">
                                PM2.5
                              </span>
                            </div>
                            <div className="text-lg font-bold text-white">
                              {currentAirQuality.pm25.toFixed(1)}
                            </div>
                            <div className="text-xs text-slate-400">μg/m³</div>
                          </div>

                          <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
                            <div className="flex items-center space-x-2 mb-2">
                              <Thermometer className="w-4 h-4 text-orange-400" />
                              <span className="text-xs text-slate-400">
                                Temperature
                              </span>
                            </div>
                            <div className="text-lg font-bold text-white">
                              {currentAirQuality.temperature.toFixed(1)}°C
                            </div>
                            <div className="text-xs text-slate-400">
                              Room temp
                            </div>
                          </div>

                          <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
                            <div className="flex items-center space-x-2 mb-2">
                              <Droplets className="w-4 h-4 text-cyan-400" />
                              <span className="text-xs text-slate-400">
                                Humidity
                              </span>
                            </div>
                            <div className="text-lg font-bold text-white">
                              {currentAirQuality.humidity}%
                            </div>
                            <div className="text-xs text-slate-400">
                              Relative
                            </div>
                          </div>

                          <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
                            <div className="flex items-center space-x-2 mb-2">
                              <Wind className="w-4 h-4 text-emerald-400" />
                              <span className="text-xs text-slate-400">
                                CO₂
                              </span>
                            </div>
                            <div className="text-lg font-bold text-white">
                              {currentAirQuality.co2}
                            </div>
                            <div className="text-xs text-slate-400">ppm</div>
                          </div>
                        </div>

                        {currentAirQuality.lastSprayTriggered && (
                          <div className="text-xs text-slate-400 text-center">
                            Last spray:{" "}
                            {formatTime(currentAirQuality.lastSprayTriggered)}
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Analytics and Activity Logs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Tabs defaultValue="analytics" className="space-y-4">
                <TabsList className="bg-slate-800/50 border-slate-700">
                  <TabsTrigger
                    value="analytics"
                    className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400"
                  >
                    <LineChart className="w-4 h-4 mr-2" />
                    Analytics
                  </TabsTrigger>
                  <TabsTrigger
                    value="logs"
                    className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400"
                  >
                    <Activity className="w-4 h-4 mr-2" />
                    Activity Logs
                  </TabsTrigger>
                  <TabsTrigger
                    value="health"
                    className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Health & Safety
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="analytics">
                  <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-white">
                        Waste & Air Quality Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-slate-900/50 rounded-xl p-4">
                          <h3 className="text-sm font-medium text-slate-300 mb-4">
                            Waste Fill Levels (24h)
                          </h3>
                          <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center">
                            <div className="text-center text-slate-500">
                              <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                              <p className="text-sm">Fill Level Trends</p>
                              <p className="text-xs">
                                Real-time monitoring data
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="bg-slate-900/50 rounded-xl p-4">
                          <h3 className="text-sm font-medium text-slate-300 mb-4">
                            Air Quality Index (24h)
                          </h3>
                          <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center">
                            <div className="text-center text-slate-500">
                              <LineChart className="w-12 h-12 mx-auto mb-2 opacity-50" />
                              <p className="text-sm">AQI Monitoring</p>
                              <p className="text-xs">Environmental tracking</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="logs">
                  <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-white">
                        Ward Activity Log
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {activityLogs
                          .filter((log) => log.wardId === selectedWard)
                          .slice(0, 10)
                          .map((log) => {
                            const config = getPriorityConfig(log.priority);

                            return (
                              <div
                                key={log.id}
                                className="p-3 bg-slate-800/30 rounded-lg border border-slate-700/50"
                              >
                                <div className="flex items-start justify-between">
                                  <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-1">
                                      <div
                                        className={`w-2 h-2 rounded-full ${config.color}`}
                                      />
                                      <span className="text-sm font-medium text-white">
                                        {log.event}
                                      </span>
                                      <Badge
                                        className={`text-xs ${config.color} text-white`}
                                      >
                                        {log.category}
                                      </Badge>
                                    </div>
                                    <p className="text-sm text-slate-400">
                                      {log.details}
                                    </p>
                                    <div className="flex items-center space-x-4 mt-2 text-xs text-slate-500">
                                      <span>
                                        {formatDateTime(log.timestamp)}
                                      </span>
                                      {log.user && <span>by {log.user}</span>}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="health">
                  <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-white">
                        Health & Environmental Risks
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {initialHealthRisks.map((risk) => (
                          <div
                            key={risk.id}
                            className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                <ShieldAlert
                                  className={`w-5 h-5 ${
                                    risk.level === "Critical"
                                      ? "text-red-500"
                                      : risk.level === "High"
                                      ? "text-orange-500"
                                      : risk.level === "Medium"
                                      ? "text-yellow-500"
                                      : "text-green-500"
                                  }`}
                                />
                                <div>
                                  <h3 className="font-medium text-white">
                                    {risk.type} Risk
                                  </h3>
                                  <p className="text-sm text-slate-400">
                                    {risk.description}
                                  </p>
                                </div>
                              </div>
                              <Badge
                                className={`${
                                  risk.level === "Critical"
                                    ? "bg-red-500"
                                    : risk.level === "High"
                                    ? "bg-orange-500"
                                    : risk.level === "Medium"
                                    ? "bg-yellow-500"
                                    : "bg-green-500"
                                } text-white`}
                              >
                                {risk.level}
                              </Badge>
                            </div>
                            <div className="text-sm text-slate-300 mb-2">
                              <strong>Mitigation:</strong> {risk.mitigation}
                            </div>
                            <div className="text-xs text-slate-500">
                              Affected areas: {risk.affectedAreas.join(", ")}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </main>

        {/* <WardRightPanel
          userRole={userRole}
          currentAlerts={currentAlerts}
          onAlertSelect={handleAlertDetails}
          onComplaintModalOpen={() => setComplaintModalOpen(true)}
          onReportModalOpen={() => setReportModalOpen(true)}
        /> */}
      </div>

      {/* <WardModals
        userRole={userRole}
        binDetailsOpen={binDetailsOpen}
        alertDetailsOpen={alertDetailsOpen}
        complaintModalOpen={complaintModalOpen}
        reportModalOpen={reportModalOpen}
        selectedBin={selectedBin}
        selectedAlert={selectedAlert}
        onBinDetailsClose={() => setBinDetailsOpen(false)}
        onAlertDetailsClose={() => setAlertDetailsOpen(false)}
        onComplaintModalClose={() => setComplaintModalOpen(false)}
        onReportModalClose={() => setReportModalOpen(false)}
        onMarkAlertResolved={handleMarkAlertResolved}
      /> */}
    </div>
  );
}
