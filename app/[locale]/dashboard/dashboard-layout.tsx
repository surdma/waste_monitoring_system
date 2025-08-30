"use client";

import Providers from "../../providers";
import { NextIntlClientProvider } from "next-intl";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import Navbar from "@/components/navbar";
import { Toaster } from "@/components/ui/sonner";
import DiaglogSection from "@/components/dialog-section";
import { useQuery } from "@tanstack/react-query";
import { fetchPerformance, fetchRobotData } from "@/hooks/use-robot-system";
import { useEffect } from "react";
import { useRobotStore } from "@/stores/useRobotStore";

export default function DashboardLayout({
  children,
  locale,
  defaultOpen,
}: {
  children: React.ReactNode;
  locale: string;
  defaultOpen: boolean;
}) {
  const {
    data: roboData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["robot"],
    queryFn: fetchRobotData,
  });

   const {
    data: overview_metrics,
  } = useQuery({
    queryKey: ["performance"],
    queryFn: fetchPerformance,
  });

  const { setRobot, robot } = useRobotStore();

  useEffect(() => {
    if (roboData) {
      setRobot(roboData);
    }
  }, [roboData, setRobot]);

  if (!robot) return <div className="flex justify-center items-center h-screen w-full">Loading.........</div>;

  return (
    <NextIntlClientProvider locale={locale}>
      <Providers>
        <SidebarProvider defaultChecked={defaultOpen}>
          <AppSidebar />
          <main className="flex flex-col w-full min-h-full overflow-hidden scrollbar-hide">
            <Navbar />
            <div className="w-full h-full mt-6">{children}</div>
          </main>
          <Toaster position="top-center" />
          <DiaglogSection />
        </SidebarProvider>
      </Providers>
    </NextIntlClientProvider>
  );
}
