"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import Navbar from "@/components/navbar";
import DiaglogSection from "@/components/dialog-section";
import { useQuery } from "@tanstack/react-query";
import { fetchPerformance } from "@/hooks/use-robot-system";
import { useRobotStore } from "@/stores/useRobotStore";
import RobotConfigSideBar from "@/components/robot-config-sideBar";
import Loading from "@/components/loading";
import useWebSocket from "@/hooks/useWebSocket";
import { WebSocketContext } from "@/contexts/WebSocketContext";
import { AppSidebar } from "@/components/app-sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function DashboardLayout({
  children,
  defaultOpen,
}: {
  children: React.ReactNode;
  defaultOpen: boolean;
}) {
  const ws = useWebSocket();

  const {  robot } = useRobotStore();

  
  if (!robot) return <Loading />;

  return (
    <ProtectedRoute>
      <SidebarProvider defaultChecked={defaultOpen}>
        {/* <AppSidebar /> */}
        <WebSocketContext.Provider value={ws}>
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
        </WebSocketContext.Provider>
      </SidebarProvider>
    </ProtectedRoute>
  );
}