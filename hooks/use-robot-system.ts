import { initialRobotActivityLogs, initialRobotAlerts, initialRobotFleet } from "@/constants/data";
import { ActivityLog, AlertItem, RobotData } from "@/interfaces";
import { useEffect, useState } from "react";



const useRobotSystem = () => {
  const [robotFleet, setRobotFleet] = useState<RobotData>(initialRobotFleet);

  // Modal states
  const [robotDetailsOpen, setRobotDetailsOpen] = useState(false);
  const [editSettingsOpen, setEditSettingsOpen] = useState(false);
  const [maintenanceOpen, setMaintenanceOpen] = useState(false);
  const [alertDetailsOpen, setAlertDetailsOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<AlertItem | null>(null);

  const [activityLogs, setActivityLogs] =
    useState<ActivityLog[]>(initialRobotActivityLogs);
  const [alerts, setAlerts] = useState<AlertItem[]>(initialRobotAlerts);

  // Form states
  const [selectedWards, setSelectedWards] = useState(["Ward A", "Ward B"]);
  const [batteryThreshold, setBatteryThreshold] = useState(20);
  const [stuckDuration, setStuckDuration] = useState(5);

  // Real-time simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setRobotFleet((robot) => {
        if (robot.status === "Maintenance" || robot.status === "Offline")
          return robot;

        const newBatteryLevel =
          robot.status === "Charging"
            ? Math.min(100, robot.batteryLevel + Math.random() * 3)
            : Math.max(5, robot.batteryLevel - Math.random() * 1.5);

        return {
          ...robot,
          batteryLevel: Math.round(newBatteryLevel),
          lastUpdate: new Date(),
          efficiency: Math.max(
            85,
            Math.min(98, robot.efficiency + (Math.random() - 0.5) * 2)
          ),
          temperature: Math.max(
            35,
            Math.min(75, robot.temperature + (Math.random() - 0.5) * 3)
          ),
          signalStrength: Math.max(
            70,
            Math.min(54, robot.signalStrength + (Math.random() - 0.5) * 5)
          ),
          workingHours:
            robot.status === "Active"
              ? robot.workingHours + 1 / 3600
              : robot.workingHours,
        };
      });

      // Update hospital stats
      // setHospitalStats((prev) => ({
      //   ...prev,
      //   efficiency: Math.max(
      //     85,
      //     Math.min(98, prev.efficiency + (Math.random() - 0.5) * 0.5)
      //   ),
      //   uptime: Math.max(
      //     90,
      //     Math.min(99, prev.uptime + (Math.random() - 0.5) * 0.3)
      //   ),
      //   totalDistance: prev.totalDistance + Math.random() * 0.1,
      // }));

      // Simulate new activity logs occasionally
      // if (Math.random() > 0.92) {
      //   const activities = [
      //     "Waste collection completed",
      //     "Route optimization executed",
      //     "Sensor calibration performed",
      //     "Navigation checkpoint reached",
      //     "System diagnostic passed",
      //     "Battery status checked",
      //     "Communication test successful",
      //     "Task queue updated",
      //   ];

      //   const locations = [
      //     "Ward A",
      //     "Ward B",
      //     "Ward C",
      //     "ICU",
      //     "Emergency",
      //     "Surgery",
      //     "Pharmacy",
      //     "Laboratory",
      //   ];
      //   const robots = ["RBT-001", "RBT-002", "RBT-003"];

      //   setActivityLogs((prev) => [
      //     {
      //       id: Date.now().toString(),
      //       timestamp: new Date(),
      //       robotId: robots[Math.floor(Math.random() * robots.length)],
      //       activity: activities[Math.floor(Math.random() * activities.length)],
      //       status: Math.random() > 0.1 ? "Completed" : "In Progress",
      //       duration: Math.floor(Math.random() * 600) + 30,
      //       location: locations[Math.floor(Math.random() * locations.length)],
      //       priority:
      //         Math.random() > 0.8
      //           ? "High"
      //           : Math.random() > 0.5
      //           ? "Medium"
      //           : "Low",
      //     },
      //     ...prev.slice(0, 19), // Keep only 20 most recent
      //   ]);
      // }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleMarkAlertResolved = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId ? { ...alert, resolved: true } : alert
      )
    );
  };

   const handleAlertDetails = (alert: AlertItem) => {
    setSelectedAlert(alert);
    setAlertDetailsOpen(true);
  };

  return {
    robotFleet,
    setRobotFleet,
    robotDetailsOpen,
    setRobotDetailsOpen,
    editSettingsOpen,
    setEditSettingsOpen,
    maintenanceOpen,
    setMaintenanceOpen,
    alertDetailsOpen,
    setAlertDetailsOpen,
    selectedAlert,
    setSelectedAlert,
    activityLogs,
    setActivityLogs,
    alerts,
    setAlerts,
    selectedWards,
    setSelectedWards,
    batteryThreshold,
    setBatteryThreshold,
    stuckDuration,
    setStuckDuration,

    // 
    handleMarkAlertResolved,
    handleAlertDetails
  };
};

export default useRobotSystem;
