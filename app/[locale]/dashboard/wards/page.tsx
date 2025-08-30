"use client";

import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { initialWards } from "@/constants/data";
import useWardRealTimeData from "@/hooks/useWardRealTimeData";
import { useUserStore } from "@/stores/userStore";
import { formatTime } from "@/utils/formatters";
import {
  MessageSquare,
  Plus,
  FileText,
  Trash,
  Shredder,
  Trash2,
  AlertTriangle,
  Bot,
  Wind,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import MetricSection from "@/components/MetricSection";
import { Metric } from "@/interfaces";

export default function Component() {
  const [selectedWard, setSelectedWard] = useState(initialWards[0]);
  const { wasteBins, airQuality, activityLogs, wardAlerts } =
    useWardRealTimeData();

  const { user } = useUserStore();

  // Modal states
  const [binDetailsOpen, setBinDetailsOpen] = useState(false);
  const [alertDetailsOpen, setAlertDetailsOpen] = useState(false);
  const [complaintModalOpen, setComplaintModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const currentWard =
    initialWards.find((w) => w.id === selectedWard.id) || initialWards[0];
  const currentBins = wasteBins.filter((b) => b.wardId === selectedWard.id);

  const currentAirQuality = airQuality.find((a) => a.wardId === selectedWard.id);
  const currentAlerts = wardAlerts.filter(
    (a) => a.wardId === selectedWard.id && !a.resolved
  );

  const averageFillLevel =
    currentBins.reduce((sum, bin) => sum + bin.fillLevel, 0) /
    currentBins.length;
  
  const collectionsToday = currentBins.reduce(
    (sum, bin) => sum + bin.collectionsToday,
    0
  );

  console.log(currentBins)

  const ward_metrics: Metric[] = [
    {
      id: 0,
      title: "Waste Level",
      value: averageFillLevel,
      status: currentBins[0].status || "Empty",
    },
    {
      id: 1,
      title: "Air Quality Index",
      value: currentAirQuality?.qualityIndex || 82,
      status: currentAirQuality?.status || "Good",
    },
    {
      id: 2,
      title: "Collections",
      caption: "Completed today",
      value: collectionsToday,
    },
    {
      id: 3,
      title: "Active Alerts",
      caption: `${
        currentAlerts.length === 0 ? "No active alerts" : "Require attention"
      }`,
      value: currentAlerts.length,
    },
    {
      id: 3,
      title: "Collection Priority",
      value: 76,
      status:"critical",
    },
  ];

  return (
    <section className="flex h-screen overflow-hidden mt-12">
      <main className="flex-1 flex flex-col min-w-0 mr-0 sm:mr-84">
        <PageHeader
          title={currentWard.name}
          assest={{
            Icon: Trash,
            PopIcon: Shredder,
            color: "blue-500",
          }}
          caption={`Floor ${currentWard.floor} • ${currentWard.binCount} Waste Bins`}
          location={""}
          timestamp={`Last Inspection: ${formatTime(
            currentWard.lastInspection
          )}`}
        >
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
              <div className="flex flex-col sm:flex-row">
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
              </div>
            )}
          </div>
        </PageHeader>

        <MetricSection metrics={ward_metrics} />

        {/* <WardMetrics
              averageFillLevel={averageFillLevel}
              criticalBins={criticalBins}
              airQualityIndex={currentAirQuality?.qualityIndex || 82}
              airQualityStatus={currentAirQuality?.status || "Good"}
              collectionsToday={collectionsToday}
              currentAlertsCount={currentAlerts.length}
            /> */}
        {/* </motion.div> */}
      </main>

      <aside></aside>
    </section>
  );
}
