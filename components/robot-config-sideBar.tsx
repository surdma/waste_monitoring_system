"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

import {
  Activity,
  AlertTriangle,
  Settings,
  Wrench,
  PlayCircle,
  PauseCircle,
  Home,
  ChevronRight,
  Target,
  BellDot,
} from "lucide-react";

import { motion } from "motion/react";
import useRobotSystem from "@/hooks/use-robot-system";

import { getPriorityConfig } from "@/utils/configs";
import { formatTime, formatDateTime } from "@/utils/formatters";
import { useUserStore } from "@/stores/userStore";
import { useSettingStore } from "@/stores/useSettingStore";
import { useRobotStore } from "@/stores/useRobotStore";

const rightSideBar = [
  {
    title: "Control",
    value: "controls",
    icon: Settings,
  },
  {
    title: "Alerts",
    value: "alerts",
    icon: BellDot,
  },
  {
    title: "Logs",
    value: "logs",
    icon: Activity,
  },
];

const RobotConfigSideBar: React.FC = () => {
  const robotSystem = useRobotSystem();

   const { robot } = useRobotStore();
  

  const { user } = useUserStore();
  const { isMobileMenuOpen, setMobileMenu,setEditSettingsOpen, setMaintenanceOpen } =
    useSettingStore();


  return (
    <motion.aside
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      translate="yes"
      transition={{
        duration: 0.5,
      }}
      className={`${
        isMobileMenuOpen ? "flex z-50" : "hidden"
      } sm:flex flex-col  fixed right-0 w-84 h-full backdrop-blur-xl border-l border-slate-800/50 mt-16`}
    >
      <Tabs
        defaultValue={rightSideBar[0].value}
        className="flex-1 flex flex-col"
      >
        <TabsList className="flex gap-2 w-full mx-1 mt-4">
          {rightSideBar.map((item, index) => {
            const ActionIcon = item.icon;
            return (
              <TabsTrigger
                key={index}
                value={item.value}
                className="flex items-center rounded-xl  data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-500 border-2"
              >
                <ActionIcon className="w-4 h-4 mr-1" />
                {item.title}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value="controls" className="flex-1 p-4 space-y-4 overflow-y-scroll scrollbar-hide">
          {/* Robot Controls */}
          <Card className="dark:dark:dark:bg-slate-800/30 dark:border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-sm ">Robot Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Button
                  size="sm"
                  className="bg-emerald-500/20 text-emerald-600 border-emerald-500/30 hover:bg-emerald-500/30"
                >
                  <PlayCircle className="w-4 h-4 mr-2" />
                  Start
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-slate-600  hover:dark:bg-slate-700/50"
                >
                  <PauseCircle className="w-4 h-4 mr-2" />
                  Pause
                </Button>
              </div>

              <Button
                size="sm"
                variant="outline"
                className="w-full border-slate-600  hover:dark:bg-slate-700/50"
              >
                <Target className="w-4 h-4 mr-2" />
                Set Destination
              </Button>

              <Button
                size="sm"
                variant="outline"
                className="w-full border-slate-600  hover:dark:bg-slate-700/50"
              >
                <Home className="w-4 h-4 mr-2" />
                Return to Base
              </Button>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card className="dark:dark:bg-slate-800/30 dark:border-slate-700/50">
            <CardHeader>
              <CardTitle className="text-sm ">System Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Navigation</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-xs ">Online</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Sensors</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-xs ">Operational</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Communication</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-xs ">Connected</span>
                </div>
              </div>

              <Separator className="bg-slate-700" />

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Temperature</span>
                  <span className="">
                    {robot?.temperature.toFixed(2)}°C
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Uptime</span>
                  <span className="">
                    {robot?.workingHours.toFixed(1)}h
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {user.role === "Admin" && (
            <Card className="dark:dark:bg-slate-800/30 dark:border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-sm ">Admin Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setEditSettingsOpen(true)}
                  className="w-full border-slate-600  hover:bg-slate-700/50 justify-start"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Configure Robot
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setMaintenanceOpen(true)}
                  className="w-full border-slate-600  hover:bg-slate-700/50 justify-start"
                >
                  <Wrench className="w-4 h-4 mr-2" />
                  Schedule Maintenance
                </Button>

                <div className="flex items-center justify-between p-2 dark:dark:bg-slate-800/50 rounded-lg">
                  <span className="text-xs ">Emergency Stop</span>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="alerts" className="flex-1 p-4">
          <ScrollArea className="h-full overflow-y-scroll scrollbar-hide">
            <div className="space-y-3 ">
              {robotSystem.alerts
                .filter((a) => !a.resolved)
                .map((alert) => {
                  const config = getPriorityConfig(alert.priority);
                  return (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-3 rounded-lg border cursor-pointer transition-all hover:scale-102 dark:${config.bgColor} dark:border-slate-700/50`}
                      onClick={() => robotSystem.handleAlertDetails(alert)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <Badge className={`text-xs ${config.color} `}>
                              {alert.priority}
                            </Badge>
                            <span className="text-xs ">{alert.category}</span>
                          </div>
                          <p className="text-sm  leading-tight">
                            {alert.message}
                          </p>
                          <p className="text-xs text-slate-400 mt-1">
                            {alert.robotId} • {formatTime(alert.timestamp)}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0 ml-2" />
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="logs" className="flex-1 p-4">
          <ScrollArea className="h-full overflow-y-scroll scrollbar-hide">
            <div className="space-y-2 ">
              {robotSystem.activityLogs.slice(0, 15).map((log) => {
                const config = getPriorityConfig(log.priority);
                return (
                  <div
                    key={log.id}
                    className="p-3 dark:dark:bg-slate-800/30 rounded-lg border dark:border-slate-700/50"
                  >
                    <div className="flex items-center space-x-2 mb-1">
                      <div className={`w-2 h-2 rounded-full ${config.color}`} />
                      <span className="text-xs text-slate-400">
                        {formatDateTime(log.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm">{log.activity}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-slate-400">
                        {log.robotId}
                      </span>
                      <span className="text-xs text-slate-400">
                        {log.location}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>

      <Button className="sm:hidden" onClick={() => {
        setMobileMenu(false)
      }}>
        Close
      </Button>
    </motion.aside>
  );
};

export default RobotConfigSideBar;
