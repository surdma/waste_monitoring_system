"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { Bell } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { ScrollArea } from "./ui/scroll-area";
import { ActivityLog } from "@/interfaces";
import { getPriorityConfig } from "@/utils/configs";
import { formatDateTime } from "@/utils/formatters";

const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

type AlertPriority = "Critical" | "High" | "Medium" | "Low";

interface AlertItem {
  id: string;
  message: string;
  priority: AlertPriority;
  timestamp: Date;
  resolved: boolean;
  category: string;
  autoResolve?: boolean;
}

export function NotificationSheet() {
  const [alerts, setAlerts] = useState<AlertItem[]>([
    {
      id: "1",
      message: "Critical battery level - immediate charging required",
      priority: "Critical",
      timestamp: new Date(),
      resolved: false,
      category: "Power",
      autoResolve: false,
    },
    {
      id: "2",
      message: "Efficiency above target - excellent performance",
      priority: "Low",
      timestamp: new Date(Date.now() - 300000),
      resolved: false,
      category: "Performance",
      autoResolve: true,
    },
    {
      id: "3",
      message: "Scheduled maintenance in progress",
      priority: "Medium",
      timestamp: new Date(Date.now() - 1800000),
      resolved: false,
      category: "Maintenance",
      autoResolve: false,
    },
  ]);
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          //   asChild
          //   className={navigationMenuTriggerStyle()}
          className=" relative"
        >
          <Bell className="w-4 h-4" />
          {alerts.filter((a) => !a.resolved).length > 0 && (
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
          )}
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader className="flex flex-col space-y-2.5">
          <SheetTitle>Recent Notification</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </SheetDescription>

          <Select>
            <SelectTrigger className="">
              <SelectValue placeholder="Select a Month" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup defaultValue={MONTHS_LONG[0]}>
                <SelectLabel>Months</SelectLabel>
                {MONTHS_LONG.map((month, index) => {
                  return (
                    <SelectItem key={index} value={month}>
                      {month}
                    </SelectItem>
                  );
                })}
              </SelectGroup>
            </SelectContent>
          </Select>
        </SheetHeader>

        <div className="flex flex-col overflow-y-scroll scrollbar-hide">
          <NotificationCard />
          <NotificationCard />
          <NotificationCard />
        </div>
      </SheetContent>
    </Sheet>
  );
}

const notification_logs: ActivityLog[] = [
  {
    id: "1",
    timestamp: new Date(2025, 7, 24, 4, 30),
    robotId: "RBT-001",
    activity: "Waste bin emptied successfully",
    status: "Completed",
    duration: 120,
    location: "Ward A - Room 101",
    priority: "Low",
  },
  {
    id: "2",
    timestamp: new Date(2025, 7, 24, 4, 15),
    robotId: "RBT-001",
    activity: "Navigation route optimized",
    status: "Completed",
    duration: 45,
    location: "Corridor B",
    priority: "Low",
  },
  {
    id: "3",
    timestamp: new Date(2025, 7, 24, 3, 45),
    robotId: "RBT-002",
    activity: "Battery level critical - charging initiated",
    status: "In Progress",
    duration: 1800,
    location: "Charging Station A",
    priority: "High",
  },
  {
    id: "4",
    timestamp: new Date(2025, 7, 24, 3, 30),
    robotId: "RBT-003",
    activity: "Routine diagnostic completed",
    status: "Completed",
    duration: 300,
    location: "Ward B",
    priority: "Low",
  },
  {
    id: "5",
    timestamp: new Date(2025, 7, 24, 3, 0),
    robotId: "RBT-001",
    activity: "Collection cycle started",
    status: "Completed",
    duration: 1200,
    location: "Base Station",
    priority: "Medium",
  },
];


const NotificationCard = () => {
  return (
    <div className="p-5 mb-4  border border-gray-100 rounded-lg bg-gray-50 dark:bg-gray-800 dark:border-gray-700">

      <time className="text-lg font-semibold my-2 ">
        January 13th, 2022
      </time>

      <ScrollArea className="h-full w-full my-2">
        <div className="space-y-2">
          {notification_logs.slice(0, 15).map((log) => {
            const config = getPriorityConfig(log.priority);
            return (
              <div
                key={log.id}
                className="p-2 dark:dark:bg-slate-800/30 rounded-lg border dark:border-slate-700/50"
              >
                <div className="flex items-center space-x-2 mb-1">
                  <div className={`w-2 h-2 rounded-full ${config.color}`} />
                  <span className="text-xs text-slate-400">
                    {formatDateTime(log.timestamp)}
                  </span>
                </div>
                <p className="text-sm">{log.activity}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-slate-400">{log.robotId}</span>
                  <span className="text-xs text-slate-400">{log.location}</span>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};
