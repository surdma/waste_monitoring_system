"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

import {
  ActivityLog,
  AlertItem,
  RobotData,
  RobotViewPort,
} from "@/interfaces";

import {
  Battery,
  Bot,
  Activity,
  AlertTriangle,
  Settings,
  Calendar,
  Eye,
  CheckCircle,
  ArrowUpCircle,
  Filter,
  Users,
  LogOut,
  BarChart3,
  Trash2,
  FileText,
  Clock,
  MapPin,
  Wrench,
  Zap,
  Signal,
  Cpu,
  Navigation,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
  PlayCircle,
  PauseCircle,
  RefreshCw,
  Camera,
  Map,
  Home,
  Building2,
  Thermometer,
  Wifi,
  Power,
  ChevronRight,
  Search,
  Bell,
  Menu,
  Monitor,
  Gauge,
  Route,
  Target,
  Compass,
  Database,
  Cloud,
  Download,
  Upload,
} from "lucide-react";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import useRobotSystem from "@/hooks/use-robot-system";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Progress } from "@/components/ui/progress";
import useUser from "@/hooks/use-user";
import { ViewMode } from "@/types";
import DiaglogSection from "@/components/dialog-section";
import RobotConfigSideBar from "@/components/robot-config-sideBar";
import { formatTime } from "@/utils/formatters";

const viewports: RobotViewPort[] = [
  {
    title: "3D View",
    value: "3D",
  },
  {
    title: "Camera",
    value: "Camera",
  },
  {
    title: "Map",
    value: "Map",
  },
];

const quick_metrics = [
  {
    id: 0,
    title: "Battery",
    icon: Battery,
    caption: null,
  },
  {
    id: 1,
    title: "Efficiency",
    icon: TrendingUp,
    caption: "+2.3% from yesterday",
  },
  {
    id: 2,
    title: "Signal",
    icon: Wifi,
    caption: "Strong connection",
  },
  {
    id: 3,
    title: "Distance",
    icon: Route,
    caption: "Today's journey",
  },
];

export default function RobotPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("3D");
  const userHook = useUser();
  const robotSystem = useRobotSystem();
  const robotFleet = robotSystem.robotFleet;

  const setRobotDetailsOpen = robotSystem.setRobotDetailsOpen;

 

  return (
    <section className="flex h-[calc(100vh-4rem)] overflow-hidden mt-12">
      <main className="flex-1 flex flex-col min-w-0 mr-84">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="p-6 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div
                className={`relative w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center`}
              >
                <PlayCircle
                  className={`w-8 h-8 text-emerald-500 animate-pulse
                  `}
                />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center border-2 darK:border-slate-900">
                  <Signal className="w-3 h-3 " />
                </div>
              </div>

              <div>
                <h1 className="text-2xl font-bold ">{robotFleet.name}</h1>
                <p className="text-slate-400">
                  {robotFleet.id} • {robotFleet.currentTask}
                </p>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-400">
                      {robotFleet.currentWard}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-400">
                      Updated {formatTime(robotFleet.lastUpdate)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Tabs
                defaultValue={viewports[0].value}
                onValueChange={(value) => setViewMode(value as ViewMode)}
              >
                <TabsList className="flex gap-2">
                  {viewports.map((port, idx) => (
                    <TabsTrigger
                      key={idx}
                      value={port.value}
                      className="flex items-center rounded-xl px-4 py-2 data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-500 border-2"
                    >
                      <Building2 className="w-4 h-4 mr-2" />
                      {port.title}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRobotDetailsOpen(true)}
                className=""
              >
                <Eye className="w-4 h-4 mr-2" />
                Details
              </Button>
            </div>
          </div>

          <MetricSection robotFleet={robotFleet} />
        </motion.div>

        <div className="flex-1 p-6">
          <AnimatePresence mode="wait">
            {viewMode === "3D" && <Robot3DView robotFleet={robotFleet} />}

            {viewMode === "Camera" && <CameraSection />}

            {viewMode === "Map" && <MapSection />}
          </AnimatePresence>
        </div>
      </main>
      
      <RobotConfigSideBar robotSystem={robotSystem} userHook={userHook} />

      <DiaglogSection robotSystem={robotSystem} userHook={userHook} />
    </section>
  );
}

const MetricSection: React.FC<{ robotFleet: RobotData }> = ({ robotFleet }) => {
  const getBatteryColor = (level: number, isBg: boolean) => {
    if (level > 60)
      return isBg ? "from-emerald-500 to-green-400" : "text-emerald-500";
    if (level > 30)
      return isBg ? "from-amber-500 to-yellow-400" : "text-yellow-500";
    return isBg ? "from-red-500 to-rose-400" : "text-red-500";
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {quick_metrics.map((metric, idx) => {
        const Icon = metric.icon;
        let metric_value = robotFleet.batteryLevel;
        let icon_color = null;
        let bg_color = null;
        switch (idx) {
          case 1:
            metric_value = robotFleet.efficiency;
            icon_color = "text-purple-500";
            bg_color = "bg-purple-500/10";
            break;
          case 2:
            metric_value = robotFleet.signalStrength;
            icon_color = "text-blue-500";
            bg_color = "bg-blue-500/10";
            break;
          case 3:
            metric_value = robotFleet.totalDistance;
            icon_color = "text-emerald-500";
            bg_color = "bg-emerald-500/10";
            break;
          default:
            metric_value = robotFleet.batteryLevel;
        }
        return (
          <Card key={idx} className=" backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wide">
                    {metric.title}
                  </p>
                  <p className="text-2xl font-bold ">
                    {`${idx !== 0 ? metric_value.toFixed(2) : metric_value}`}
                    {`${idx === 3 ? "km" : "%"}`}
                  </p>
                </div>
                <div className={`p-2 rounded-lg ${bg_color ? bg_color : ""}`}>
                  <Icon
                    className={`w-6 h-6 ${
                      icon_color
                        ? icon_color
                        : getBatteryColor(metric_value, false)
                    }`}
                  />
                </div>
              </div>
              {metric.caption ? (
                <p
                  className={`text-xs ${
                    idx == 1 ? "text-emerald-500" : "text-slate-400"
                  } mt-2`}
                >
                  {metric.caption}
                </p>
              ) : (
                <div className="mt-2">
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r ${getBatteryColor(
                        metric_value,
                        true
                      )} transition-all duration-1000`}
                      style={{ width: `${metric_value}%` }}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

const CameraSection: React.FC = () => {
  return (
    <motion.div
      key="camera"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="h-full"
    >
      <Card className="h-full  dark:border-slate-700/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Camera className="w-5 h-5" />
            <span>Live Camera Feed</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="h-full flex justify-center items-center">
          <div className="text-center">
            <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Camera </p>
            <p className="text-xs text-slate-600">1920x1080 • 30fps</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const MapSection: React.FC = () => {
  return (
    <motion.div
      key="map"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="h-full"
    >
      <Card className="h-full dark:border-slate-700/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Map className="w-5 h-5" />
            <span>Navigation Map</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="h-full flex justify-center items-center">
          <div className="relative w-full h-full  rounded-xl overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-slate-500">
                <Map className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">Interactive Hospital Map</p>
                <p className="text-sm text-slate-600">
                  Real-time robot tracking and route optimization
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const Robot3DView: React.FC<{ robotFleet: RobotData }> = ({ robotFleet }) => {
  return (
    <motion.div
      key="3d"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="h-full"
    >
      <Card className="h-full  dark:border-slate-700/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 ">
            <Building2 className="w-5 h-5" />
            <span>MediBot 3D Hardware</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="h-full flex justify-center items-center">
          <div className="relative w-full h-full rounded-xl overflow-hidden">
            {/* 3D Hospital Visualization Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Hospital Floor Plan Simulation */}
                <div className="w-96 h-64 border-2 border-slate-600 rounded-lg  backdrop-blur relative">
                  {/* Rooms */}
                  <div className="absolute top-4 left-4 w-16 h-12 border border-slate-500 rounded ">
                    <span className="text-xs text-slate-400 p-1">Ward A</span>
                  </div>
                  <div className="absolute top-4 right-4 w-16 h-12 border border-slate-500 rounded ">
                    <span className="text-xs text-slate-400 p-1">Ward B</span>
                  </div>
                  <div className="absolute bottom-4 left-4 w-16 h-12 border border-slate-500 rounded ">
                    <span className="text-xs text-slate-400 p-1">ICU</span>
                  </div>
                  <div className="absolute bottom-4 right-4 w-16 h-12 border border-slate-500 rounded ">
                    <span className="text-xs text-slate-400 p-1">Surgery</span>
                  </div>

                  {/* Robot Position */}
                  <motion.div
                    animate={{
                      x: [120, 140, 160, 140, 120],
                      y: [80, 90, 100, 110, 80],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute w-6 h-6 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg"
                    style={{
                      left: robotFleet.position.x,
                      top: robotFleet.position.y,
                    }}
                  >
                    <Bot className="w-3 h-3 " />
                  </motion.div>

                  {/* Path Trail */}
                  <div className="absolute inset-0">
                    <svg className="w-full h-full">
                      <path
                        d="M120,80 Q140,90 160,100 Q140,110 120,80"
                        stroke="rgba(59, 130, 246, 0.3)"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="5,5"
                      />
                    </svg>
                  </div>
                </div>

                {/* Legend */}
                <div className="absolute -bottom-16 left-0 right-0 flex justify-center space-x-6 text-xs text-slate-400">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full" />
                    <span>Current Robot</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 border border-slate-500 rounded" />
                    <span>Rooms</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-0.5 bg-blue-500/30" />
                    <span>Path</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
