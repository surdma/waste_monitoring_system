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

export default function DashboardLayout({
  children,
  defaultOpen,
}: {
  children: React.ReactNode;
  defaultOpen: boolean;
}) {
  const { data: roboData } = useQuery({
    queryKey: ["robot"],
    queryFn: fetchRobotData,
  });

  const { data: overview_metrics } = useQuery({
    queryKey: ["performance"],
    queryFn: fetchPerformance,
  });

  const { setRobot, robot } = useRobotStore();

  useEffect(() => {
    if (roboData) {
      setRobot(roboData);
    }
  }, [roboData, setRobot]);

  if (!robot)
    return (
      <div className="flex justify-center items-center h-screen w-full">
        Loading.........
      </div>
    );

  return (
    <SidebarProvider defaultChecked={defaultOpen}>
      <AppSidebar />
      <main className="flex w-full min-h-screen">
        <div className="flex-1 flex w-full flex-col overflow-hidden">
          <Navbar />
          <div className="flex-1 mt-18 mr-0 sm:mr-80 overflow-hidden">
            {children}
          </div>
        </div>
        <RobotConfigSideBar />
      </main>
      <DiaglogSection />
    </SidebarProvider>
  );
}
