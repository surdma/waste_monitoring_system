"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { TabsContent } from "@/components/ui/tabs";
import {
  ArrowUp,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  Power,
  Settings,
  Wrench,
  RotateCw,
  Camera,
  Scan,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Battery,
} from "lucide-react";
import { useUserStore } from "@/stores/userStore";
import { useSettingStore } from "@/stores/useSettingStore";
import { useContext, useState, FC, JSX } from "react";
import { WebSocketContext } from "@/contexts/WebSocketContext";
import { RobotSystemContext } from "@/contexts/RobotSystemContext";
import { AnimatePresence, motion } from "motion/react";
import { useRobotStore } from "@/stores/useRobotStore";
import { useTranslations } from "next-intl";

type Control = {
  name: string;
  command: string;
  icon: JSX.Element;
};

type CommandMessage = {
  command: string;
  angle?: number;
};

const ControlPanel: FC = () => {
  const ws = useContext(WebSocketContext);
  const translate = useTranslations("Dashboard");

  const robotContext = useContext(RobotSystemContext);
  const { robot } = useRobotStore();
  const { user } = useUserStore();

  const connection_status = robot?.connection_status === "Offline";

  const { setEditSettingsOpen, setMaintenanceOpen } = useSettingStore();

  const [emergencyStop, setEmergencyStop] = useState(false);
  const [isNavigationOpen, setIsNavigationOpen] = useState(true);
  const [isSpeedOpen, setIsSpeedOpen] = useState(true);
  const [isWasteOpen, setIsWasteOpen] = useState(true);
  const [isSensorOpen, setIsSensorOpen] = useState(true);

  const MOVEMENT_CONTROLS: Control[] = [
    {
      name: translate("forward"),
      command: "forward",
      icon: <ArrowUp className="w-4 h-4" />,
    },
    {
      name: translate("reverse"),
      command: "reverse",
      icon: <ArrowDown className="w-4 h-4" />,
    },
    {
      name: translate("left"),
      command: "left",
      icon: <ArrowLeft className="w-4 h-4" />,
    },
    {
      name: translate("right"),
      command: "right",
      icon: <ArrowRight className="w-4 h-4" />,
    },
    {
      name: translate("stop"),
      command: "stop",
      icon: <Power className="w-4 h-4" />,
    },
  ];

  const SPEED_CONTROLS: Control[] = [
    {
      name: translate("accelerate"),
      command: "speed_up",
      icon: <ArrowUp className="w-4 h-4" />,
    },
    {
      name: translate("decelerate"),
      command: "speed_down",
      icon: <ArrowDown className="w-4 h-4" />,
    },
  ];

  const WASTE_CONTROLS: Control[] = [
    {
      name: translate("dispose"),
      command: "dispose",
      icon: <RotateCw className="w-4 h-4" />,
    },
  ];

  const SENSOR_CONTROLS: Control[] = [
    {
      name: translate("scan"),
      command: "scan_sensors",
      icon: <Scan className="w-4 h-4" />,
    },
    {
      name: translate("capture"),
      command: "capture_photo",
      icon: <Camera className="w-4 h-4" />,
    },
  ];

  const handleSendCommand = (command: string, angle?: number) => {
    const message: CommandMessage = { command };
    if (angle !== undefined) message.angle = angle;
    ws?.sendMessage(message);
  };

  const getButton = (control: Control, iconOnly: boolean = false) => (
    <Button
      key={control.command}
      size="default"
      disabled={connection_status}
      variant={
        control.command === "stop" ||
        control.command === "pause" ||
        control.command === "dispose"
          ? "destructive"
          : "default"
      }
      className={`flex items-center justify-center ${
        control.command === "stop" ||
        control.command === "pause" ||
        control.command === "dispose"
          ? "bg-red-500 text-white border-red-600 hover:bg-red-600 dark:bg-red-600 dark:text-white dark:border-red-700 dark:hover:bg-red-700"
          : "bg-emerald-500 text-white border-emerald-600 hover:bg-emerald-600 dark:bg-emerald-600 dark:text-white dark:border-emerald-700 dark:hover:bg-emerald-700"
      } disabled:opacity-20 disabled:cursor-not-allowed`}
      onClick={() =>
        handleSendCommand(
          control.command,
          control.command === "right" || control.command === "left"
            ? 90
            : undefined
        )
      }
      // disabled={emergencyStop || !ws?.isConnected}
    >
      {control.icon}
      {!iconOnly && <span className="ml-1">{control.name}</span>}
    </Button>
  );

  return (
    <TabsContent
      value="controls"
      className="flex-1 py-4 space-y-4 overflow-y-scroll scrollbar-hide"
    >
      {/* Navigation Controls */}
      <Card className="bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50">
        <CardHeader
          className="cursor-pointer"
          onClick={() => setIsNavigationOpen(!isNavigationOpen)}
        >
          <CardTitle className="text-sm text-gray-900 dark:text-gray-100 flex items-center justify-between">
            <span>{translate("navigation_controls")}</span>
            {isNavigationOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </CardTitle>
        </CardHeader>
        <AnimatePresence>
          {isNavigationOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CardContent className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <div />
                  {getButton(
                    MOVEMENT_CONTROLS.find((c) => c.command === "forward")!,
                    true
                  )}
                  <div />
                  {getButton(
                    MOVEMENT_CONTROLS.find((c) => c.command === "left")!,
                    true
                  )}
                  {getButton(
                    MOVEMENT_CONTROLS.find((c) => c.command === "stop")!,
                    true
                  )}
                  {getButton(
                    MOVEMENT_CONTROLS.find((c) => c.command === "right")!,
                    true
                  )}
                  <div />
                  {getButton(
                    MOVEMENT_CONTROLS.find((c) => c.command === "reverse")!,
                    true
                  )}
                  <div />
                </div>
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* Speed Controls */}
      <Card className="bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50">
        <CardHeader
          className="cursor-pointer"
          onClick={() => setIsSpeedOpen(!isSpeedOpen)}
        >
          <CardTitle className="text-sm text-gray-900 dark:text-gray-100 flex items-center justify-between">
            <span>{translate("speed_controls")}</span>
            {isSpeedOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </CardTitle>
        </CardHeader>
        <AnimatePresence>
          {isSpeedOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {SPEED_CONTROLS.map((control) => getButton(control))}
                </div>
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* Waste Management Controls */}
      <Card className="bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50">
        <CardHeader
          className="cursor-pointer"
          onClick={() => setIsWasteOpen(!isWasteOpen)}
        >
          <CardTitle className="text-sm text-gray-900 dark:text-gray-100 flex items-center justify-between">
            <span>{translate("waste_management")}</span>
            {isWasteOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </CardTitle>
        </CardHeader>
        <AnimatePresence>
          {isWasteOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CardContent className="space-y-3">
                <div className="grid grid-cols-1 gap-2">
                  {WASTE_CONTROLS.map((control) => getButton(control))}
                </div>
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* Sensor and Camera Controls */}
      <Card className="bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50">
        <CardHeader
          className="cursor-pointer"
          onClick={() => setIsSensorOpen(!isSensorOpen)}
        >
          <CardTitle className="text-sm text-gray-900 dark:text-gray-100 flex items-center justify-between">
            <span>{translate("sensors_camera")}</span>
            {isSensorOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </CardTitle>
        </CardHeader>
        <AnimatePresence>
          {isSensorOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {SENSOR_CONTROLS.map((control) => getButton(control))}
                </div>
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* {user && user.role === "Admin" && (
        <Card className="bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-sm text-gray-900 dark:text-gray-100">
              {translate("admin_actions")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              size="default"
              variant="outline"
              disabled={connection_status}
              onClick={() => setEditSettingsOpen(true)}
              className="w-full border-gray-300 dark:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-700/50 text-gray-900 dark:text-gray-100 justify-start"
            >
              <Settings className="w-4 h-4 mr-2" />
              {translate("configure_robot")}
            </Button>
            <Button
              size="default"
              variant="outline"
              onClick={() => setMaintenanceOpen(true)}
              className="w-full border-gray-300 dark:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-700/50 text-gray-900 dark:text-gray-100 justify-start"
            >
              <Wrench className="w-4 h-4 mr-2" />
              {translate("schedule_maintenance")}
            </Button>
            <Button
              size="default"
              variant="outline"
              onClick={() => handleSendCommand("restart")}
              className="w-full border-gray-300 dark:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-700/50 text-gray-900 dark:text-gray-100 justify-start"
              disabled={emergencyStop || !ws?.isConnected}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              {translate("restart_robot")}
            </Button>
            <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
              <span className="text-xs text-gray-600 dark:text-gray-600">
                {translate("emergency_stop")}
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
      )} */}
    </TabsContent>
  );
};

export default ControlPanel;
