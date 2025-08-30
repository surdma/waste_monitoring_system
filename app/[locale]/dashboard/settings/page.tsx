"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  initialWardAlerts,
  initialWards,
  initialHealthRisks,
} from "@/constants/data";
import useWardRealTimeData from "@/hooks/useWardRealTimeData";
import { WardAlert } from "@/interfaces";
import {
  getBinStatusConfig,
  getAirQualityConfig,
  getPriorityConfig,
} from "@/utils/configs";
import { formatTime, formatDateTime } from "@/utils/formatters";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  MessageSquare,
  Plus,
  FileText,
  Building2,
  BarChart3,
  ClipboardCheck,
  Activity,
  Shield,
  Trash2,
  Badge,
  Wind,
  FlaskConical,
  LineChart,
  PieChart,
  Calendar,
  Target,
  Download,
  ShieldAlert,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useUserStore } from "@/stores/userStore";

export default function SettingPage() {

  const {user} = useUserStore();
  // State
  const [selectedWard, setSelectedWard] = useState("EMERGENCY");
  const [timeFilter, setTimeFilter] = useState("Today");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [wardAlerts, setWardAlerts] = useState(initialWardAlerts);

  // Real-time data
  const {
    wasteBins,
    airQuality,
    disinfectantSystems,
    disinfectantConcentration,
    activityLogs,
  } = useWardRealTimeData();

  // Modal states
  const [binDetailsOpen, setBinDetailsOpen] = useState(false);
  const [alertDetailsOpen, setAlertDetailsOpen] = useState(false);
  const [complaintModalOpen, setComplaintModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<WardAlert | null>(null);

  const currentWard =
    initialWards.find((w) => w.id === selectedWard) || initialWards[0];
  const currentBin = wasteBins.find((b) => b.wardId === selectedWard) || null;
  const currentAirQuality = airQuality.find((a) => a.wardId === selectedWard);
  const currentDisinfectantSystem = disinfectantSystems.find(
    (d) => d.wardId === selectedWard
  );
  const currentDisinfectantConcentration = disinfectantConcentration.find(
    (d) => d.wardId === selectedWard
  );
  const currentAlerts = wardAlerts.filter(
    (a) => a.wardId === selectedWard && !a.resolved
  );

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
    <div className="h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
  

      <div className="flex h-[calc(100vh-4rem)]">
        {/* <WardSidebar
          sidebarCollapsed={sidebarCollapsed}
          currentWard={currentWard}
          currentBin={currentBin}
          airQualityStatus={currentAirQuality?.status || "Good"}
          onBinDetailsOpen={() => setBinDetailsOpen(true)}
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
                  Floor {currentWard.floor} • Medical Waste & Environmental
                  Control • Last Inspection:{" "}
                  {formatTime(currentWard.lastInspection)}
                </p>
              </div>

              <div className="flex items-center space-x-3">
                {user.role === "Guest" && (
                  <Button
                    onClick={() => setComplaintModalOpen(true)}
                    className="bg-blue-500/20 text-blue-400 border-blue-500/30 hover:bg-blue-500/30"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Submit Complaint
                  </Button>
                )}
                {(user.role === "Admin" || user.role === "Staff") && (
                  <>
                    <Button
                      variant="outline"
                      className="bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-700/50"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Log Activity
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
              binFillLevel={currentBin?.fillLevel || 0}
              binStatus={currentBin?.status || "Empty"}
              airQualityIndex={currentAirQuality?.gasPollutantIndex || 82}
              airQualityStatus={currentAirQuality?.status || "Good"}
              collectionsToday={currentBin?.collectionsToday || 0}
              currentAlertsCount={currentAlerts.length}
              binCapacity={currentBin?.capacity || 0}
            /> */}
          </motion.div>

          {/* Main Dashboard Content */}
          <div className="flex-1 p-6 overflow-auto">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="bg-slate-800/50 border-slate-700 p-1">
                <TabsTrigger
                  value="overview"
                  className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400"
                >
                  <Building2 className="w-4 h-4 mr-2" />
                  Overview
                </TabsTrigger>
                <TabsTrigger
                  value="analytics"
                  className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Analytics
                </TabsTrigger>
                <TabsTrigger
                  value="audit"
                  className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400"
                >
                  <ClipboardCheck className="w-4 h-4 mr-2" />
                  Audit & Compliance
                </TabsTrigger>
                <TabsTrigger
                  value="reports"
                  className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Reports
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

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Medical Waste Status */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Card className="h-full bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-white">
                          <Trash2 className="w-5 h-5" />
                          <span>Medical Waste Status</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {currentBin ? (
                          <div className="space-y-4">
                            <motion.div
                              whileHover={{ scale: 1.02 }}
                              onClick={() => setBinDetailsOpen(true)}
                              className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 cursor-pointer hover:bg-slate-800/50 transition-all"
                            >
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  <div
                                    className={`w-12 h-12 rounded-lg ${
                                      getBinStatusConfig(currentBin.status)
                                        .bgColor
                                    } flex items-center justify-center`}
                                  >
                                    <Trash2
                                      className={`w-6 h-6 ${
                                        getBinStatusConfig(currentBin.status)
                                          .textColor
                                      }`}
                                    />
                                  </div>
                                  <div>
                                    <h3 className="font-medium text-white">
                                      {currentBin.id}
                                    </h3>
                                    <p className="text-sm text-slate-400">
                                      {currentBin.location}
                                    </p>
                                  </div>
                                </div>
                                <Badge
                                  className={`${
                                    getBinStatusConfig(currentBin.status).color
                                  } text-white`}
                                >
                                  {currentBin.fillLevel.toFixed(1)}%
                                </Badge>
                              </div>

                              <div className="mb-3">
                                <Progress
                                  value={currentBin.fillLevel}
                                  className="h-3"
                                />
                              </div>

                              <div className="grid grid-cols-3 gap-4 text-sm">
                                <div>
                                  <span className="text-slate-400">
                                    Capacity:{" "}
                                  </span>
                                  <span className="font-medium text-white">
                                    {currentBin.capacity}L
                                  </span>
                                </div>
                                <div>
                                  <span className="text-slate-400">
                                    Collections:{" "}
                                  </span>
                                  <span className="font-medium text-white">
                                    {currentBin.collectionsToday}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-slate-400">
                                    Priority:{" "}
                                  </span>
                                  <span
                                    className={`font-medium ${
                                      currentBin.collectionPriority ===
                                      "Critical"
                                        ? "text-red-400"
                                        : "text-green-400"
                                    }`}
                                  >
                                    {currentBin.collectionPriority}
                                  </span>
                                </div>
                              </div>

                              <div className="mt-3 text-xs text-slate-400">
                                Last drop: {formatTime(currentBin.lastDrop)}
                              </div>
                            </motion.div>
                          </div>
                        ) : (
                          <div className="text-center py-8 text-slate-500">
                            <Trash2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">
                              No medical waste bin data available
                            </p>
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
                    <Card className="h-full bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-white">
                          <Wind className="w-5 h-5" />
                          <span>Gas Pollutant Monitoring</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {currentAirQuality ? (
                          <div className="space-y-4">
                            <div className="text-center p-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
                              <div
                                className={`text-3xl font-bold ${
                                  getAirQualityConfig(currentAirQuality.status)
                                    .textColor
                                }`}
                              >
                                {currentAirQuality.gasPollutantIndex}
                              </div>
                              <div className="text-sm text-slate-400">
                                Gas Pollutant Index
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

                            <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
                              <h4 className="text-sm font-medium text-slate-300 mb-2">
                                Measurement Focus
                              </h4>
                              <div className="text-xs text-slate-400 space-y-1">
                                <div>• Gas pollutant concentration levels</div>
                                <div>• Airborne contaminant detection</div>
                                <div>• Real-time air quality assessment</div>
                              </div>
                              <div className="text-xs text-slate-400 mt-2">
                                Last measurement:{" "}
                                {formatTime(currentAirQuality.lastMeasurement)}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-8 text-slate-500">
                            <Wind className="w-12 h-12 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">
                              No air quality data available
                            </p>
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
                    <Card className="h-full bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-white">
                          <FlaskConical className="w-5 h-5" />
                          <span>Disinfectant System</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {currentDisinfectantSystem &&
                        currentDisinfectantConcentration ? (
                          <div className="space-y-4">
                            {/* Concentration Around Bin */}
                            <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                              <h4 className="font-medium text-white mb-3">
                                Bin Area Concentration
                              </h4>
                              <div className="text-center mb-3">
                                <div className="text-2xl font-bold text-blue-400">
                                  {
                                    currentDisinfectantConcentration.concentrationLevel
                                  }
                                  %
                                </div>
                                <div className="text-sm text-slate-400">
                                  Active Concentration
                                </div>
                                <Badge className="mt-1 bg-blue-500/20 text-blue-400 border border-blue-500/30">
                                  {
                                    currentDisinfectantConcentration.concentrationStatus
                                  }
                                </Badge>
                              </div>
                              <Progress
                                value={
                                  currentDisinfectantConcentration.concentrationLevel
                                }
                                className="h-2 mb-2"
                              />
                              <div className="text-xs text-slate-400">
                                Last spray:{" "}
                                {formatTime(
                                  currentDisinfectantConcentration.lastSprayTime
                                )}
                              </div>
                            </div>

                            {/* Tank System */}
                            <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                              <h4 className="font-medium text-white mb-3">
                                Tank System
                              </h4>
                              <div className="flex justify-between text-sm mb-2">
                                <span className="text-slate-400">
                                  Tank Level
                                </span>
                                <span className="font-medium text-white">
                                  {currentDisinfectantSystem.tankLevel}%
                                </span>
                              </div>
                              <Progress
                                value={currentDisinfectantSystem.tankLevel}
                                className="h-2 mb-2"
                              />
                              <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                                <div>
                                  Sprays today:{" "}
                                  <span className="text-white">
                                    {currentDisinfectantSystem.sprayCount}
                                  </span>
                                </div>
                                <div>
                                  Days remaining:{" "}
                                  <span className="text-white">
                                    {
                                      currentDisinfectantSystem.estimatedDaysRemaining
                                    }
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-8 text-slate-500">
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
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-white">
                        Medical Waste Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center">
                          <div className="text-center text-slate-500">
                            <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">Fill Level Trends (24h)</p>
                            <p className="text-xs">
                              Collection efficiency analysis
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div className="bg-slate-800/50 rounded-lg p-3">
                            <div className="text-lg font-bold text-emerald-400">
                              94.2%
                            </div>
                            <div className="text-xs text-slate-400">
                              Collection Efficiency
                            </div>
                          </div>
                          <div className="bg-slate-800/50 rounded-lg p-3">
                            <div className="text-lg font-bold text-blue-400">
                              2.3h
                            </div>
                            <div className="text-xs text-slate-400">
                              Avg Response Time
                            </div>
                          </div>
                          <div className="bg-slate-800/50 rounded-lg p-3">
                            <div className="text-lg font-bold text-yellow-400">
                              12
                            </div>
                            <div className="text-xs text-slate-400">
                              Collections/Day
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-white">
                        Environmental Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center">
                          <div className="text-center text-slate-500">
                            <LineChart className="w-12 h-12 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">Gas Pollutant Trends</p>
                            <p className="text-xs">
                              Disinfection effectiveness
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div className="bg-slate-800/50 rounded-lg p-3">
                            <div className="text-lg font-bold text-green-400">
                              88%
                            </div>
                            <div className="text-xs text-slate-400">
                              Air Quality Index
                            </div>
                          </div>
                          <div className="bg-slate-800/50 rounded-lg p-3">
                            <div className="text-lg font-bold text-cyan-400">
                              75%
                            </div>
                            <div className="text-xs text-slate-400">
                              Disinfectant Level
                            </div>
                          </div>
                          <div className="bg-slate-800/50 rounded-lg p-3">
                            <div className="text-lg font-bold text-purple-400">
                              8
                            </div>
                            <div className="text-xs text-slate-400">
                              Sprays Today
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="lg:col-span-2 bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-white">
                        Priority Collection Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center">
                        <div className="text-center text-slate-500">
                          <PieChart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                          <p className="text-lg font-medium">
                            Collection Priority Analysis
                          </p>
                          <p className="text-sm text-slate-600">
                            Priority scoring effectiveness and response times
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="audit" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-white">
                        <Shield className="w-5 h-5" />
                        <span>WHO Compliance Status</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-green-400 font-medium">
                              Fully Compliant
                            </span>
                          </div>
                          <p className="text-sm text-slate-300">
                            All WHO medical waste management guidelines are
                            being followed
                          </p>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">
                              Medical Waste Segregation
                            </span>
                            <Badge className="bg-green-500 text-white">
                              ✓ Compliant
                            </Badge>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">
                              Collection Frequency
                            </span>
                            <Badge className="bg-green-500 text-white">
                              ✓ Compliant
                            </Badge>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">
                              Storage Conditions
                            </span>
                            <Badge className="bg-green-500 text-white">
                              ✓ Compliant
                            </Badge>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">
                              Air Quality Standards
                            </span>
                            <Badge className="bg-green-500 text-white">
                              ✓ Compliant
                            </Badge>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">
                              Disinfection Protocols
                            </span>
                            <Badge className="bg-green-500 text-white">
                              ✓ Compliant
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-white">
                        <ClipboardCheck className="w-5 h-5" />
                        <span>Inspection History</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/30">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="font-medium text-white">
                                Routine Safety Inspection
                              </div>
                              <div className="text-sm text-slate-400">
                                Dr. Sarah Johnson
                              </div>
                            </div>
                            <Badge className="bg-green-500/20 text-green-400">
                              Passed
                            </Badge>
                          </div>
                          <div className="text-xs text-slate-500">
                            3 hours ago
                          </div>
                        </div>

                        <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/30">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="font-medium text-white">
                                WHO Compliance Audit
                              </div>
                              <div className="text-sm text-slate-400">
                                External Auditor
                              </div>
                            </div>
                            <Badge className="bg-green-500/20 text-green-400">
                              Certified
                            </Badge>
                          </div>
                          <div className="text-xs text-slate-500">
                            2 days ago
                          </div>
                        </div>

                        <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/30">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="font-medium text-white">
                                Equipment Calibration
                              </div>
                              <div className="text-sm text-slate-400">
                                Maintenance Team
                              </div>
                            </div>
                            <Badge className="bg-blue-500/20 text-blue-400">
                              Verified
                            </Badge>
                          </div>
                          <div className="text-xs text-slate-500">
                            1 week ago
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Audit Trail & Documentation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                        <Calendar className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                        <div className="text-lg font-bold text-white">147</div>
                        <div className="text-sm text-slate-400">
                          Compliance Checks
                        </div>
                        <div className="text-xs text-slate-500">This month</div>
                      </div>
                      <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                        <FileText className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
                        <div className="text-lg font-bold text-white">23</div>
                        <div className="text-sm text-slate-400">
                          Reports Generated
                        </div>
                        <div className="text-xs text-slate-500">This month</div>
                      </div>
                      <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                        <Target className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
                        <div className="text-lg font-bold text-white">
                          98.7%
                        </div>
                        <div className="text-sm text-slate-400">
                          Compliance Rate
                        </div>
                        <div className="text-xs text-slate-500">
                          Last 6 months
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reports" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-white">
                        <Download className="w-5 h-5" />
                        <span>Generate Reports</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <Button className="w-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 justify-start">
                          <FileText className="w-4 h-4 mr-2" />
                          Medical Waste Management Report
                        </Button>
                        <Button className="w-full bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30 justify-start">
                          <Wind className="w-4 h-4 mr-2" />
                          Air Quality Assessment Report
                        </Button>
                        <Button className="w-full bg-purple-500/20 text-purple-400 border border-purple-500/30 hover:bg-purple-500/30 justify-start">
                          <FlaskConical className="w-4 h-4 mr-2" />
                          Disinfection Effectiveness Report
                        </Button>
                        <Button className="w-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/30 justify-start">
                          <Shield className="w-4 h-4 mr-2" />
                          WHO Compliance Report
                        </Button>
                        <Button className="w-full bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 justify-start">
                          <ClipboardCheck className="w-4 h-4 mr-2" />
                          Full Audit Report
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-white">
                        <Calendar className="w-5 h-5" />
                        <span>Scheduled Reports</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                          <div>
                            <div className="font-medium text-white">
                              Daily Operations Report
                            </div>
                            <div className="text-sm text-slate-400">
                              Auto-generated at 11:59 PM
                            </div>
                          </div>
                          <Badge className="bg-green-500/20 text-green-400">
                            Active
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                          <div>
                            <div className="font-medium text-white">
                              Weekly Compliance Summary
                            </div>
                            <div className="text-sm text-slate-400">
                              Every Sunday 6:00 AM
                            </div>
                          </div>
                          <Badge className="bg-green-500/20 text-green-400">
                            Active
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                          <div>
                            <div className="font-medium text-white">
                              Monthly Analytics Report
                            </div>
                            <div className="text-sm text-slate-400">
                              1st of each month
                            </div>
                          </div>
                          <Badge className="bg-green-500/20 text-green-400">
                            Active
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Recent Reports</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        {
                          name: "Daily Operations Report - August 26, 2025",
                          time: "2 hours ago",
                          type: "PDF",
                          size: "2.4 MB",
                        },
                        {
                          name: "WHO Compliance Audit - Week 34",
                          time: "1 day ago",
                          type: "PDF",
                          size: "4.1 MB",
                        },
                        {
                          name: "Environmental Analytics - August 2025",
                          time: "3 days ago",
                          type: "Excel",
                          size: "1.8 MB",
                        },
                        {
                          name: "Medical Waste Collection Report",
                          time: "1 week ago",
                          type: "PDF",
                          size: "3.2 MB",
                        },
                      ].map((report, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700/30"
                        >
                          <div className="flex items-center space-x-3">
                            <FileText className="w-5 h-5 text-blue-400" />
                            <div>
                              <div className="font-medium text-white">
                                {report.name}
                              </div>
                              <div className="text-sm text-slate-400">
                                {report.time} • {report.type} • {report.size}
                              </div>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-slate-600 text-slate-300"
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="logs">
                <Card className="bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-white">
                      <Activity className="w-5 h-5" />
                      <span>24-Hour Activity Log</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {activityLogs
                        .filter((log) => log.wardId === selectedWard)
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
                                    <span>{formatDateTime(log.timestamp)}</span>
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
          </div>
        </main>

        {/* <WardRightPanel
          user.role={user.role}
          currentAlerts={currentAlerts}
          onAlertSelect={handleAlertDetails}
          onComplaintModalOpen={() => setComplaintModalOpen(true)}
          onReportModalOpen={() => setReportModalOpen(true)}
        /> */}
      </div>

      {/* <WardModals
        user.role={user.role}
        binDetailsOpen={binDetailsOpen}
        alertDetailsOpen={alertDetailsOpen}
        complaintModalOpen={complaintModalOpen}
        reportModalOpen={reportModalOpen}
        selectedBin={currentBin}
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
