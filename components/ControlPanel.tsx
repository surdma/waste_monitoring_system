"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  ArrowUp,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  Power,
  Settings,
  Wrench,
} from "lucide-react";
import useRobotSystem from "@/hooks/use-robot-system";
import { useUserStore } from "@/stores/userStore";
import { useSettingStore } from "@/stores/useSettingStore";
import { useContext, useState, FC, JSX } from "react";
import { WebSocketContext } from "@/contexts/WebSocketContext";
import { RobotSystemContext } from "@/contexts/RobotSystemContext";

type Control = {
  name: string;
  command: string;
  icon: JSX.Element;
};

type CommandMessage = {
  command: string;
  angle?: number;
};

const ControlPanel = () => {
  const ws = useContext(WebSocketContext);
  const robotContext = useContext(RobotSystemContext);
  const robot = robotContext?.robot;

  const CONTROLLER: Control[] = [
    {
      name: "Start",
      command: "forward",
      icon: <ArrowUp className="w-4 h-4 mr-2" />,
    },
    {
      name: "Stop",
      command: "stop",
      icon: <Power className="w-4 h-4 mr-2" />,
    },
    {
      name: "Speed Up",
      command: "speed_up",
      icon: <ArrowUp className="w-4 h-4 mr-2" />,
    },
    {
      name: "Speed Down",
      command: "speed_down",
      icon: <ArrowDown className="w-4 h-4 mr-2" />,
    },
    {
      name: "Reverse",
      command: "reverse",
      icon: <ArrowDown className="w-4 h-4 mr-2" />,
    },
    {
      name: "Turn Right",
      command: "right",
      icon: <ArrowRight className="w-4 h-4 mr-2" />,
    },
    {
      name: "Turn Left",
      command: "left",
      icon: <ArrowLeft className="w-4 h-4 mr-2" />,
    },
    {
      name: "Power off",
      command: "pause",
      icon: <Power className="w-4 h-4 mr-2" />,
    },
  ];

  const { user } = useUserStore();
  const { setEditSettingsOpen, setMaintenanceOpen } = useSettingStore();

  const [emergencyStop, setEmergencyStop] = useState(false);

  const handleSendCommand = (command: string, angle?: number) => {
    const message: CommandMessage = { command };
    if (angle !== undefined) {
      message.angle = angle;
    }
    ws?.sendMessage(message);
  };

  return (
    <TabsContent
      value="controls"
      className="flex-1 p-4 space-y-4 overflow-y-scroll scrollbar-hide"
    >
      {/* Robot Controls */}
      <Card className="bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-sm text-gray-900 dark:text-gray-100">
            Robot Controls
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {CONTROLLER.map((control, index) => (
              <Button
                key={index}
                size="sm"
                variant={
                  control.command === "stop" || control.command === "pause"
                    ? "destructive"
                    : "default"
                }
                className={`${
                  control.command === "stop" || control.command === "pause"
                    ? "bg-red-100 text-red-700 border-red-200 hover:bg-red-200 dark:bg-red-500/20 dark:text-red-400 dark:border-red-500/30 dark:hover:bg-red-500/30"
                    : "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30 dark:hover:bg-emerald-500/30"
                }`}
                onClick={() =>
                  handleSendCommand(
                    control.command,
                    control.command === "right" || control.command === "left"
                      ? 90
                      : undefined
                  )
                }
                disabled={emergencyStop}
              >
                {control.icon}
                {control.name}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Status */}
      <Card className="bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-sm text-gray-900 dark:text-gray-100">
            System Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-600 dark:text-gray-400">
              Navigation
            </span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" />
              <span className="text-xs text-gray-900 dark:text-gray-100">
                Online
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-600 dark:text-gray-400">
              Sensors
            </span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" />
              <span className="text-xs text-gray-900 dark:text-gray-100">
                Operational
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-600 dark:text-gray-400">
              Communication
            </span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" />
              <span className="text-xs text-gray-900 dark:text-gray-100">
                Connected
              </span>
            </div>
          </div>
          <Separator className="bg-gray-200 dark:bg-slate-700" />
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600 dark:text-gray-400">
                Temperature
              </span>
              <span className="text-gray-900 dark:text-gray-100">
                {robot?.temperature.toFixed(2)}°C
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600 dark:text-gray-400">Uptime</span>
              <span className="text-gray-900 dark:text-gray-100">
                {robot?.working_hours.toFixed(1)}h
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {user && user.role === "Admin" && (
        <Card className="bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-sm text-gray-900 dark:text-gray-100">
              Admin Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setEditSettingsOpen(true)}
              className="w-full border-gray-300 dark:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-700/50 justify-start text-gray-900 dark:text-gray-100"
            >
              <Settings className="w-4 h-4 mr-2" />
              Configure Robot
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setMaintenanceOpen(true)}
              className="w-full border-gray-300 dark:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-700/50 justify-start text-gray-900 dark:text-gray-100"
            >
              <Wrench className="w-4 h-4 mr-2" />
              Schedule Maintenance
            </Button>
            <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
              <span className="text-xs text-gray-600 dark:text-gray-400">
                Emergency Stop
              </span>
              <Switch
                checked={emergencyStop}
                onCheckedChange={(checked) => {
                  setEmergencyStop(checked);
                  if (checked) {
                    handleSendCommand("stop");
                  }
                }}
              />
            </div>
          </CardContent>
        </Card>
      )}
    </TabsContent>
  );
};

export default ControlPanel;
