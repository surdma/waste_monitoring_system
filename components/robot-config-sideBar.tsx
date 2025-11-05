"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Activity,
  Settings,
  ChevronRight,
  BellDot,
  Wifi,
  Battery,
  MapPin,
  RefreshCw,
  Bot,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { getPriorityConfig } from "@/utils/configs";
import { formatTime, formatDateTime } from "@/utils/formatters";
import { useSettingStore } from "@/stores/useSettingStore";
import useUser from "@/hooks/use-user";
import ControlPanel from "./ControlPanel";
import { useContext, useState } from "react";
import { RobotSystemContext } from "@/contexts/RobotSystemContext";
import { WebSocketContext } from "@/contexts/WebSocketContext";
import { useTranslations } from "next-intl";
import { useRobotStore } from "@/stores/useRobotStore";

const rightSideBar = [
  {
    title: "control",
    value: "controls",
    icon: Settings,
  },
  {
    title: "alerts",
    value: "alerts",
    icon: BellDot,
  },
  {
    title: "logs",
    value: "logs",
    icon: Activity,
  },
];

const RobotConfigSideBar: React.FC = () => {
  const translate = useTranslations("Dashboard");
  const userHook = useUser();
  const { isMobileMenuOpen, setMobileMenu } = useSettingStore();
  const ws = useContext(WebSocketContext);
  const {robot} = useRobotStore();

  const connection_status = robot?.connection_status === "Online";

  const [isStatusExpanded, setIsStatusExpanded] = useState(true);

  return (
    <motion.aside
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`${
        isMobileMenuOpen ? "flex z-40" : "hidden"
      } sm:flex flex-col fixed right-0 w-[22rem] h-full bg-white dark:bg-slate-900/95 backdrop-blur-xl border-l border-gray-200 dark:border-slate-800/50 overflow-y-auto scrollbar-hide`}
    >
      <div className="mt-18"></div>

      <Card className="m-4 bg-gray-50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50">
        <CardHeader
          className="cursor-pointer"
          onClick={() => setIsStatusExpanded(!isStatusExpanded)}
        >
          <CardTitle className="text-sm text-gray-900 dark:text-gray-100 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5" />
              <span>Robot Status</span>
            </div>
            {isStatusExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </CardTitle>
        </CardHeader>
        <AnimatePresence>
          {isStatusExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    Connection
                  </span>
                  <Badge
                    variant={
                     connection_status
                        ? "default"
                        : "destructive"
                    }
                    className={
                     connection_status
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400"
                        : "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400"
                    }
                  >
                    {connection_status
                      ? "Online"
                      : "Offline"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    Mode
                  </span>
                  <Badge
                    className={
                      robot?.mode === "Active"
                        ? "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400"
                        : robot?.mode === "Idle"
                        ? "bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400"
                        : robot?.mode === "Charging"
                        ? "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400"
                        : robot?.mode === "Maintenance"
                        ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400"
                        : "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400"
                    }
                  >
                    {robot?.mode || "Unknown"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    Battery
                  </span>
                  <div className="flex items-center space-x-2">
                    <Battery className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    <span className="text-xs text-gray-900 dark:text-gray-100">
                      {robot?.battery_level}%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    Signal
                  </span>
                  <div className="flex items-center space-x-2">
                    <Wifi className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    <span className="text-xs text-gray-900 dark:text-gray-100">
                      {robot?.signal_strength}%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    Location
                  </span>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    <span className="text-xs text-gray-900 dark:text-gray-100">
                      {robot?.current_ward || "Unknown"}
                    </span>
                  </div>
                </div>
                {robot?.connection_status === "Offline" && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full border-gray-300 dark:border-slate-600 text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-700/50"
                    onClick={() => ws?.reconnect()}
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    {translate("reconnect")}
                  </Button>
                )}
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      <Tabs defaultValue={rightSideBar[0].value} className="flex-1 px-4">
        <TabsList className="flex gap-2 w-full bg-gray-50 dark:bg-slate-800/50 border-b border-gray-200 dark:border-slate-700/50">
          {rightSideBar.map((item, index) => {
            const ActionIcon = item.icon;
            return (
              <TabsTrigger
                key={index}
                value={item.value}
                className="flex items-center rounded-t-lg px-4 py-2 text-gray-900 dark:text-gray-100 data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700 dark:data-[state=active]:bg-blue-500/20 dark:data-[state=active]:text-blue-400 border-b-2 border-transparent data-[state=active]:border-blue-500"
              >
                <ActionIcon className="w-4 h-4 mr-1" />
                {translate(item.title)}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <ControlPanel />
        <AlertPanel />
        <LogPanel />
      </Tabs>

      <div className="flex w-full flex-col space-y-2.5 p-4 border-t border-gray-200 dark:border-slate-700/50">
        <Button
          className="sm:hidden bg-gray-100 dark:bg-slate-700/50 text-gray-900 dark:text-gray-100"
          onClick={() => setMobileMenu(!isMobileMenuOpen)}
        >
          Hide
        </Button>
        <Button
          variant="destructive"
          className="bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-500/20 dark:text-red-400 dark:hover:bg-red-500/30"
          onClick={async () => await userHook.logout()}
        >
          Logout
        </Button>
      </div>
    </motion.aside>
  );
};

export default RobotConfigSideBar;

const AlertPanel = () => {
  const robotContext = useContext(RobotSystemContext);
  const alerts = robotContext?.alerts || [];

  return (
    <TabsContent
      value="alerts"
      className="overflow-y-scroll scrollbar-hide py-4 space-y-4"
    >
      <Card className="bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-sm text-gray-900 dark:text-gray-100 flex items-center">
            <BellDot className="w-4 h-4 mr-2" />
            Active Alerts ({alerts.filter((a) => !a.resolved).length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {alerts.map((alert) => {
            const config = getPriorityConfig(alert.priority);
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-3 rounded-lg border cursor-pointer transition-all hover:scale-102 bg-${config.bgColor} dark:bg-${config.bgColor}/50 border-gray-200 dark:border-slate-700/50`}
                onClick={() => robotContext?.handleAlertDetails(alert)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <Badge className={`text-xs ${config.color}`}>
                        {alert.priority}
                      </Badge>
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {alert.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-900 dark:text-gray-100 leading-tight">
                      {alert.message}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {alert.robotId} • {formatTime(alert.timestamp)}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500 flex-shrink-0 ml-2" />
                </div>
              </motion.div>
            );
          })}
          {alerts.length === 0 && (
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              No active alerts
            </p>
          )}
        </CardContent>
      </Card>
    </TabsContent>
  );
};

const LogPanel = () => {
  const robotContext = useContext(RobotSystemContext);

  return (
    <TabsContent
      value="logs"
      className="overflow-y-scroll scrollbar-hide py-4 space-y-4"
    >
      <Card className="bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-sm text-gray-900 dark:text-gray-100 flex items-center">
            <Activity className="w-4 h-4 mr-2" />
            Recent Logs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {robotContext?.activityLogs.slice(0, 15).map((log) => {
            const config = getPriorityConfig(log.priority);
            return (
              <div
                key={log.id}
                className="p-3 bg-gray-50 dark:bg-slate-800/30 rounded-lg border border-gray-200 dark:border-slate-700/50"
              >
                <div className="flex items-center space-x-2 mb-1">
                  <div className={`w-2 h-2 rounded-full ${config.color}`} />
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {formatDateTime(log.timestamp)}
                  </span>
                </div>
                <p className="text-sm text-gray-900 dark:text-gray-100">
                  {log.activity}
                </p>
                <div className="flex items-center justify-between mt-1 text-xs text-gray-500 dark:text-gray-400">
                  <span>{log.robotId}</span>
                  <span>{log.location}</span>
                </div>
              </div>
            );
          })}
          {robotContext?.activityLogs.length === 0 && (
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              No logs available
            </p>
          )}
        </CardContent>
      </Card>
    </TabsContent>
  );
};
