"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Metric, RobotData, RobotViewPort } from "@/interfaces";

import {
  Bot,
  Eye,
  Signal,
  PlayCircle,
  Camera,
  Map,
  Building2,
} from "lucide-react";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import useRobotSystem from "@/hooks/use-robot-system";

import { ViewMode } from "@/types";
import RobotConfigSideBar from "@/components/robot-config-sideBar";
import { formatTime } from "@/utils/formatters";
import PageHeader from "@/components/PageHeader";
import MetricSection from "@/components/MetricSection";
import { Switch } from "@/components/ui/switch";

import Webcam from "react-webcam";
import { useSettingStore } from "@/stores/useSettingStore";
import { useRobotStore } from "@/stores/useRobotStore";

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

export default function RobotPage() {


  const [viewMode, setViewMode] = useState<ViewMode>("3D");
  const robotSystem = useRobotSystem();
  const { robot } = useRobotStore();

  const { setRobotDetailsOpen } = useSettingStore();

  if(!robot) return <div>Loading.........</div>



  const quick_metrics: Metric[] = [
    {
      id: 0,
      title: "Battery",
      value: robot.batteryLevel,
      status: "Battery Status"
    },
    {
      id: 1,
      title: "Efficiency",
      caption: "+2.3% from yesterday",
      value: robot.efficiency,
    },
    {
      id: 2,
      title: "Signal",
      caption: "Strong connection",
      value: robot.signalStrength,
    },
    {
      id: 3,
      title: "Distance",
      caption: "Today's journey",
      value: robot.totalDistance,
    },
  ];

  return (
    <section className="flex h-[calc(100vh-4rem)] overflow-hidden mt-12">
      <main className="flex-1 flex flex-col min-w-0 mr-0 sm:mr-84">
        <PageHeader
          title={robot.name}
          assest={{
            Icon: PlayCircle,
            PopIcon: Signal,
            color: "emerald-500",
          }}
          caption={`${robot.id} • ${robot.currentTask}`}
          location={robot.currentWard}
          timestamp={`Updated ${formatTime(robot.lastUpdate)}`}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center  space-x-3 space-y-3 sm:space-y-0">
            <Tabs
              defaultValue={viewports[0].value}
              onValueChange={(value) => setViewMode(value as ViewMode)}
            >
              <TabsList className="flex gap-2 ">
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
        </PageHeader>

        <MetricSection metrics={quick_metrics} />

        <div className="flex-1 p-6">
          <AnimatePresence mode="wait">
            {viewMode === "3D" && <Robot3DView robot={robot} />}

            {viewMode === "Camera" && (
              <CameraSection robotSystem={robotSystem} />
            )}

            {viewMode === "Map" && <MapSection />}
          </AnimatePresence>
        </div>
      </main>

      <RobotConfigSideBar />
    </section>
  );
}

const CameraSection: React.FC<{
  robotSystem: ReturnType<typeof useRobotSystem>;
}> = ({ robotSystem }) => {
  return (
    <motion.div
      key="camera"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="h-full"
    >
      <Card className="h-full  dark:border-slate-700/50 backdrop-blur-sm">
        <CardHeader className="flex justify-between items-center">
          <CardTitle className="flex items-center space-x-2">
            <Camera className="w-5 h-5" />
            <span>Live Camera Feed</span>
          </CardTitle>

          <Switch
            onClick={() => robotSystem.setLiveStream(!robotSystem.liveStream)}
          >
            Live Stream
          </Switch>
        </CardHeader>

        <CardContent className="h-full flex justify-center items-center">
          {robotSystem.liveStream ? (
            <Webcam
              ref={robotSystem.videoRef}
              audio={false}
              mirrored={true}
              className="w-fit rounded-lg"
            />
          ) : (
            <div className="text-center">
              <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Camera </p>
              <p className="text-xs text-slate-600">1920x1080 • 30fps</p>
            </div>
          )}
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

const Robot3DView: React.FC<{ robot: RobotData }> = ({ robot }) => {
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
                      left: robot.position.x,
                      top: robot.position.y,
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
