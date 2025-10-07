"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

import {
  Activity,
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
import useUser from "@/hooks/use-user";
import { useRobotStore } from "@/stores/useRobotStore";
import ControlPanel from "./ControlPanel";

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

  const userHook = useUser();

  const {
    isMobileMenuOpen,
    setMobileMenu,
  } = useSettingStore();

  return (
    <motion.aside
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      translate="yes"
      transition={{
        duration: 0.5,
      }}
      className={`${
        isMobileMenuOpen ? "flex z-40" : "hidden"
      } sm:flex flex-col fixed right-0 w-84 h-full backdrop-blur-xl border-l border-slate-800/50 `}
    >
       <div className="mt-18"></div>


      <Tabs defaultValue={rightSideBar[0].value} className="h-72 flex-1 ">
        <TabsList className="flex gap-2 w-full mx-1">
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

        <ControlPanel hook={robotSystem} />
        <AlertPanel hook={robotSystem} />
        <LogPanel hook={robotSystem} />
      </Tabs>

      <div className="flex w-full flex-col space-y-2.5 p-3 ">
        <Button
          className="sm:hidden"
          onClick={() => {
            setMobileMenu(!isMobileMenuOpen);
          }}
        >
          Hide
        </Button>

        <Button
          variant="destructive"
          className="cursor-pointer"
          onClick={ async() => {
            await userHook.logout();
          }}
        >
          Logout
        </Button>
      </div>
    </motion.aside>
  );
};

export default RobotConfigSideBar;

const AlertPanel: React.FC<{ hook: ReturnType<typeof useRobotSystem> }> = ({
  hook,
}) => {
  const {  alerts } = useRobotStore();
  
  return (
    <TabsContent value="alerts" className="overflow-y-scroll scrollbar-hide px-3">
         <div className="space-y-3 ">
          {alerts
            .map((alert) => {
              const config = getPriorityConfig(alert.priority);
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all hover:scale-102 dark:${config.bgColor} dark:border-slate-700/50`}
                  onClick={() => hook.handleAlertDetails(alert)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge className={`text-xs ${config.color} `}>
                          {alert.priority}
                        </Badge>
                        <span className="text-xs ">{alert.category}</span>
                      </div>
                      <p className="text-sm  leading-tight">{alert.message}</p>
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
    </TabsContent>
  );
};

const LogPanel: React.FC<{ hook: ReturnType<typeof useRobotSystem> }> = ({
  hook,
}) => {
  return (
    <TabsContent value="logs" className="overflow-y-scroll scrollbar-hide px-3">
      <div className="space-y-2 ">
          {hook.activityLogs.slice(0, 15).map((log) => {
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
                  <span className="text-xs text-slate-400">{log.robotId}</span>
                  <span className="text-xs text-slate-400">{log.location}</span>
                </div>
              </div>
            );
          })}
        </div>
    </TabsContent>
  );
};
