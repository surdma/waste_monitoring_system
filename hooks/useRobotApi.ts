import {
  initialRobotActivityLogs,
  initialRobotAlerts,
  initialRobotFleet,
} from "@/constants/data";
import { ActivityLog, AlertItem, Metric, RobotData } from "@/interfaces";
import { useRobotStore } from "@/stores/useRobotStore";
import { useEffect, useRef, useState } from "react";

const useRobotSystem = () => {
  const { robot, updateRobot } = useRobotStore();

  // Real-time simulation
  useEffect(() => {
    const interval = setInterval(() => {
      if (robot) {
        if (robot.status === "Maintenance" || robot.status === "Offline") {
          updateRobot(robot);
        }

        const newBatteryLevel =
          robot.status === "Charging"
            ? Math.min(100, robot.battery_level + Math.random() * 3)
            : Math.max(5, robot.battery_level - Math.random() * 1.5);

        const newData = {
          ...robot,
          battery_level: Math.round(newBatteryLevel),
          last_update: new Date(),
          efficiency: Math.max(
            85,
            Math.min(98, robot.efficiency + (Math.random() - 0.5) * 2)
          ),
          temperature: Math.max(
            35,
            Math.min(75, robot.temperature + (Math.random() - 0.5) * 3)
          ),
          signal_strength: Math.max(
            70,
            Math.min(54, robot.signal_strength + (Math.random() - 0.5) * 5)
          ),
          working_hours:
            robot.status === "Active"
              ? robot.working_hours + 1 / 3600
              : robot.working_hours,
        };
      }

      //   updateRobot(newData);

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
      //   total_distance: prev.total_distance + Math.random() * 0.1,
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
  }, [robot]);

  return {robot, updateRobot};
};

export default useRobotSystem;
