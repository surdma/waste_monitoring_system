"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import Navbar from "@/components/navbar";
import DiaglogSection from "@/components/dialog-section";
import { useQuery } from "@tanstack/react-query";
import { fetchPerformance, fetchRobotData } from "@/hooks/use-robot-system";
import { useEffect } from "react";
import { useRobotStore } from "@/stores/useRobotStore";
import RobotConfigSideBar from "@/components/robot-config-sideBar";
import Loading from "@/components/loading";
import useWebSocket from "@/hooks/useWebSocket";

export default function DashboardLayout({
  children,
  defaultOpen,
}: {
  children: React.ReactNode;
  defaultOpen: boolean;
}) {
 
  const { data: overview_metrics } = useQuery({
    queryKey: ["performance"],
    queryFn: fetchPerformance,
  });

  const { setRobot, robot } = useRobotStore();

  useWebSocket();

 
  if (!robot) return <Loading />;

  return (
    <SidebarProvider defaultChecked={defaultOpen}>
      {/* <AppSidebar /> */}
      <main className="flex w-full min-h-screen">
        <div className="flex-1 flex w-full flex-col overflow-hidden">
          <Navbar />
          <div className="p-2 sm:p-16 flex-1 mt-18 mr-0 sm:mr-80 overflow-hidden">
            {children}
          </div>
        </div>
        <RobotConfigSideBar />
      </main>
      <DiaglogSection />
    </SidebarProvider>
  );
}
