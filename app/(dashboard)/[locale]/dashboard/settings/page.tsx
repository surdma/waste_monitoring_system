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
  SettingsIcon,
  Settings2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useUserStore } from "@/stores/userStore";
import PageHeader from "@/components/PageHeader";

export default function SettingPage() {
  const { user } = useUserStore();

  // Real-time data
  const {
    wards,
    airQuality,
    disinfectantSystems,
    disinfectantConcentration,
    activityLogs,
  } = useWardRealTimeData();

  // Modal states
  const [binDetailsOpen, setBinDetailsOpen] = useState(false);

  const selectedWard = "WARD-A";

  const current_ward =
    initialWards.find((w) => w.id === selectedWard) || initialWards[0];
  const currentAirQuality = airQuality.find((a) => a.wardId === selectedWard);
  const currentDisinfectantSystem = disinfectantSystems.find(
    (d) => d.wardId === selectedWard
  );
  const currentDisinfectantConcentration = disinfectantConcentration.find(
    (d) => d.wardId === selectedWard
  );

  const tab_list = [
    {
      name: "System Configuration",
      icon: Building2,
      value: "configuration",
    },
    {
      name: "Audit & Compliance",
      icon: ClipboardCheck,
      value: "audit",
    },
    {
      name: "User Management",
      icon: Activity,
      value: "user",
    },
    {
      name: "Reports",
      icon: FileText,
      value: "reports",
    },
     {
      name: "Activity Logs",
      icon: Activity,
      value: "logs",
    },
    {
      name: "Health & Safety",
      icon: FileText,
      value: "health",
    },
  ];

  return (
    <main className="flex-1 flex flex-col min-w-0">
      <PageHeader
        title={"Settings"}
        assest={{
          Icon: SettingsIcon,
          PopIcon: Settings2,
          color: "emerald-500",
        }}
      ></PageHeader>

      <div className="flex-1 p-6 overflow-auto">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="dark:bg-slate-800/50 border-slate-700 p-1">
            {tab_list.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400"
              >
                <Building2 className="w-4 h-4 mr-2" />
                {tab.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="configuration" className="space-y-6">
          
          </TabsContent>

          <TabsContent value="user" className="space-y-6">
         
          </TabsContent>

          <TabsContent value="audit" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 ">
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
                        All WHO medical waste management guidelines are being
                        followed
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                          Medical Waste Segregation
                        </span>
                        <Badge className="bg-green-500 ">✓ Compliant</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                          Collection Frequency
                        </span>
                        <Badge className="bg-green-500 ">✓ Compliant</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                          Storage Conditions
                        </span>
                        <Badge className="bg-green-500 ">✓ Compliant</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                          Air Quality Standards
                        </span>
                        <Badge className="bg-green-500 ">✓ Compliant</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                          Disinfection Protocols
                        </span>
                        <Badge className="bg-green-500 ">✓ Compliant</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 ">
                    <ClipboardCheck className="w-5 h-5" />
                    <span>Inspection History</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="dark:bg-slate-800/50 rounded-lg p-3 border border-slate-700/30">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-medium ">
                            Routine Safety Inspection
                          </div>
                          <div className="text-sm text-slate-400">
                            Dr. Sarah Johnson
                          </div>
                        </div>
                        <Badge >
                          Passed
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-500">3 hours ago</div>
                    </div>

                    <div className="dark:bg-slate-800/50 rounded-lg p-3 border border-slate-700/30">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-medium ">
                            WHO Compliance Audit
                          </div>
                          <div className="text-sm text-slate-400">
                            External Auditor
                          </div>
                        </div>
                        <Badge >
                          Certified
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-500">2 days ago</div>
                    </div>

                    <div className="dark:bg-slate-800/50 rounded-lg p-3 border border-slate-700/30">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-medium ">
                            Equipment Calibration
                          </div>
                          <div className="text-sm text-slate-400">
                            Maintenance Team
                          </div>
                        </div>
                        <Badge className="">
                          Verified
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-500">1 week ago</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="">Audit Trail & Documentation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="dark:bg-slate-800/50 rounded-lg p-4 text-center">
                    <Calendar className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                    <div className="text-lg font-bold ">147</div>
                    <div className="text-sm text-slate-400">
                      Compliance Checks
                    </div>
                    <div className="text-xs text-slate-500">This month</div>
                  </div>
                  <div className="dark:bg-slate-800/50 rounded-lg p-4 text-center">
                    <FileText className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
                    <div className="text-lg font-bold ">23</div>
                    <div className="text-sm text-slate-400">
                      Reports Generated
                    </div>
                    <div className="text-xs text-slate-500">This month</div>
                  </div>
                  <div className="dark:bg-slate-800/50 rounded-lg p-4 text-center">
                    <Target className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
                    <div className="text-lg font-bold ">98.7%</div>
                    <div className="text-sm text-slate-400">
                      Compliance Rate
                    </div>
                    <div className="text-xs text-slate-500">Last 6 months</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 ">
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
                    <Button className="w-full  border border-blue-500/30 hover:bg-blue-500/30 justify-start">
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

              <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 ">
                    <Calendar className="w-5 h-5" />
                    <span>Scheduled Reports</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <div className="font-medium ">
                          Daily Operations Report
                        </div>
                        <div className="text-sm text-slate-400">
                          Auto-generated at 11:59 PM
                        </div>
                      </div>
                      <Badge >
                        Active
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <div className="font-medium ">
                          Weekly Compliance Summary
                        </div>
                        <div className="text-sm text-slate-400">
                          Every Sunday 6:00 AM
                        </div>
                      </div>
                      <Badge >
                        Active
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <div className="font-medium ">
                          Monthly Analytics Report
                        </div>
                        <div className="text-sm text-slate-400">
                          1st of each month
                        </div>
                      </div>
                      <Badge >
                        Active
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="">Recent Reports</CardTitle>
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
                      className="flex items-center justify-between p-3 dark:bg-slate-800/50 rounded-lg border border-slate-700/30"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-blue-400" />
                        <div>
                          <div className="font-medium ">{report.name}</div>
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
            <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 ">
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
                          className="p-3 dark:bg-slate-800/30 rounded-lg border border-slate-700/50"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <div
                                  className={`w-2 h-2 rounded-full ${config.color}`}
                                />
                                <span className="text-sm font-medium ">
                                  {log.event}
                                </span>
                                <Badge className={`text-xs ${config.color} `}>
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
            <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="">Health & Environmental Risks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {initialHealthRisks.map((risk) => (
                    <div
                      key={risk.id}
                      className="p-4 dark:bg-slate-800/30 rounded-xl border border-slate-700/50"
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
                            <h3 className="font-medium ">{risk.type} Risk</h3>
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
                          } `}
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
  );
}

const UserManagement = () => {
  return (
    <div>
      Users
    </div>
  );
}
