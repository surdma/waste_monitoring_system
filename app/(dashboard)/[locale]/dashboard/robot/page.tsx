"use client";

import { Suspense } from "react";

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
import { useContext, useState } from "react";

import { ViewMode } from "@/types";
import { formatTime } from "@/utils/formatters";
import PageHeader from "@/components/PageHeader";
import MetricSection from "@/components/MetricSection";

import { useSettingStore } from "@/stores/useSettingStore";
import { useRobotStore } from "@/stores/useRobotStore";
import Loading from "@/components/loading";
import { RobotSystemContext } from "@/contexts/RobotSystemContext";
import CameraSection from "@/components/camera-section";
import { useTranslations } from "next-intl";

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
 
  return (
    <Suspense fallback={<Loading />}>
      <RobotPageContent  />
    </Suspense>
  );
}

 function RobotPageContent() {
  const translate = useTranslations("Dashboard");
  const [viewMode, setViewMode] = useState<ViewMode>("3D");
  const robotContext = useContext(RobotSystemContext);
  const { robot } = useRobotStore();

  const { setRobotDetailsOpen } = useSettingStore();


  console.log(robot);

  const quick_metrics: Metric[] = [
    {
      id: 0,
      title: "Battery",
      value: robot?.battery_level || 0,
      status: "Status",
    },
    {
      id: 1,
      title: "Efficiency",
      caption: translate("from_yesterday"),
      value: robot?.efficiency || 0,
    },
    {
      id: 2,
      title: "Signal",
      caption: translate("strong_connection"),
      value: robot?.signal_strength || 0,
    },
    {
      id: 3,
      title: "Distance",
      caption: translate("todays_journey"),
      value: robot?.total_distance || 0,
    },
  ];

  return (
    <main className="flex-1 h-[calc(100vh-4rem)] flex flex-col min-w-0">
      <PageHeader
        title={robot?.name || "Unknown"}
        assest={{
          Icon: PlayCircle,
          PopIcon: Signal,
          color: "emerald-500",
        }}
        caption={`${robot?.id} • ${robot?.current_task}`}
        location={robot?.current_ward}
        timestamp={`Updated ${formatTime(robot?.last_update || Date())}`}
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
            {translate("details")}
          </Button>
        </div>
      </PageHeader>

      {/* <MetricSection metrics={quick_metrics} /> */}

      <div className="flex-1 p-6">
        <AnimatePresence mode="wait">
          {viewMode === "3D" && <Robot3DView />}

          {viewMode === "Camera" && (
            <CameraSection />
          )}

          {viewMode === "Map" && <MapSection />}
        </AnimatePresence>
      </div>
    </main>
  );
}


const MapSection: React.FC = () => {
  const translate = useTranslations("Dashboard");
  return (
  <Suspense fallback={<Loading />}>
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
            <span>{translate("navigation_map")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="h-full flex justify-center items-center">
          <div className="relative w-full h-full  rounded-xl overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-slate-500">
                <Map className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">{translate("interactive_hospital_map")}</p>
                <p className="text-sm text-slate-600">
                  Real-time robot tracking and route optimization
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
   </Suspense>
  );
};

const Robot3DView= () => {
  const {robot} = useRobotStore();
  const translate = useTranslations("Dashboard");
  return (
  <Suspense fallback={<Loading />}>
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
            <span>{translate("medibot_3d_hardware")}</span>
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
                    <span className="text-xs text-slate-400 p-1">{translate("ward_a")}</span>
                  </div>
                  <div className="absolute top-4 right-4 w-16 h-12 border border-slate-500 rounded ">
                    <span className="text-xs text-slate-400 p-1">{translate("ward_b")}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 w-16 h-12 border border-slate-500 rounded ">
                    <span className="text-xs text-slate-400 p-1">{translate("icu")}</span>
                  </div>
                  <div className="absolute bottom-4 right-4 w-16 h-12 border border-slate-500 rounded ">
                    <span className="text-xs text-slate-400 p-1">{translate("surgery")}</span>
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
                      left: robot?.position?.x || 0,
                      top: robot?.position?.y || 0,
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
                    <span>{translate("current_robot")}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 border border-slate-500 rounded" />
                    <span>{translate("rooms")}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-0.5 bg-blue-500/30" />
                    <span>{translate("path")}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
   </Suspense>
  );
};
