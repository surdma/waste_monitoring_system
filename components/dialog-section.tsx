"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";

import { Calendar, CheckCircle, ArrowUpCircle, MapPin } from "lucide-react";


import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Progress } from "@/components/ui/progress";
import { getPriorityConfig, getStatusConfig } from "@/utils/configs";
import { formatTime, formatDateTime } from "@/utils/formatters";
import { useUserStore } from "@/stores/userStore";
import { useSettingStore } from "@/stores/useSettingStore";
import { useRobotStore } from "@/stores/useRobotStore";
import { useContext } from "react";
import { RobotSystemContext } from "@/contexts/RobotSystemContext";
import { useTranslations } from "next-intl";

const DiaglogSection: React.FC = () => {
  const translate = useTranslations("Dashboard");
  const { user } = useUserStore();
  const robotContext = useContext(RobotSystemContext)!;
  const { robot, updateRobot } = useRobotStore();

  const {
    editSettingsOpen,
    setEditSettingsOpen,
    maintenanceOpen,
    setMaintenanceOpen,
    robotDetailsOpen,
    setRobotDetailsOpen,
  } = useSettingStore();

  //

  const alertDetailsOpen = robotContext?.alertDetailsOpen;
  const selectedAlert = robotContext?.selectedAlert;
  const wards = robotContext?.wards || [];
  const activityLogs = robotContext?.activityLogs || [];

  //

  const setAlertDetailsOpen = robotContext?.setAlertDetailsOpen;
  const setWards = robotContext?.setWards;

  //
  if (!robot) return null;

  const statusConfig = getStatusConfig(robot.mode);
  const StatusIcon = statusConfig.icon;

  return (
    <>
      {user && (
        <>
          {/* Enhanced Robot Details Modal */}
          <Dialog open={robotDetailsOpen} onOpenChange={setRobotDetailsOpen}>
            <DialogContent className="flex flex-col dark:bg-slate-900/95 backdrop-blur-xl dark:border-slate-700 overflow-hidden">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold ">
                  {robot?.name} - {translate("detailed_analytics")}
                </DialogTitle>
                <DialogDescription className="text-slate-400">
                  {translate("comprehensive_overview_description")}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 overflow-y-scroll h-[65vh] sm:h-full scrollbar-hide">
                {/* Status Overview */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="dark:bg-slate-800/50 rounded-xl p-4 border dark:border-slate-700">
                    <Label className="text-sm font-medium ">{translate("status")}</Label>
                    <Badge
                      className={`bg-gradient-to-r ${statusConfig.color}  mt-1`}
                    >
                      <StatusIcon className="w-4 h-4 mr-1" />
                      {robot?.mode}
                    </Badge>
                  </div>
                  <div className="dark:bg-slate-800/50 rounded-xl p-4 border dark:border-slate-700">
                    <Label className="text-sm font-medium ">{translate("current_ward")}</Label>
                    <p className="text-xl font-bold text-purple-400">
                      {robot?.current_ward}
                    </p>
                  </div>
                  <div className="dark:bg-slate-800/50 rounded-xl p-4 border dark:border-slate-700">
                    <Label className="text-sm font-medium ">{translate("efficiency")}</Label>
                    <p className="text-xl font-bold text-emerald-400">
                      {robot?.efficiency}%
                    </p>
                  </div>
                </div>

                {/* Detailed Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="dark:bg-slate-800/30 rounded-xl p-4 border dark:border-slate-700">
                    <Label className="text-lg font-semibold ">
                      {translate("battery_performance")}
                    </Label>
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">{translate("current_level")}</span>
                        <span className="font-bold text-xl ">
                          {robot?.battery_level}%
                        </span>
                      </div>
                      <Progress value={robot?.battery_level} className="h-3" />
                      <div className="flex flex-col space-y-2 sm:space-y-0 sm:flex-row text-sm">
                        <div>
                          <span className="text-slate-400">Temperature: </span>
                          <span className="font-medium ">
                            {robot?.temperature}°C
                          </span>
                        </div>

                        <div>
                          <span className="text-slate-400">Voltage: </span>
                          <span className="font-medium ">24.2V</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="dark:bg-slate-800/30 rounded-xl p-4 border dark:border-slate-700">
                    <Label className="text-lg font-semibold ">
                      {translate("system_status")}
                    </Label>
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">{translate("signal_strength")}</span>
                        <span className="font-bold ">
                          {robot?.signal_strength}%
                        </span>
                      </div>
                      <Progress value={robot?.signal_strength} className="h-3" />
                      <div className="flex flex-col gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span className="text-slate-400">Navigation: OK</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span className="text-slate-400">Sensors: OK</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dark:bg-slate-800/30 rounded-xl p-4 border dark:border-slate-700">
                  <Label className="text-lg font-semibold ">
                    {translate("recent_activity_timeline")}
                  </Label>
                  <ScrollArea className="h-40 mt-4">
                    <div className="space-y-3">
                      {activityLogs
                        .filter((log) => log.robotId === robot?.id)
                        .slice(0, 8)
                        .map((log) => (
                          <div
                            key={log.id}
                            className="flex items-center space-x-3 text-xm"
                          >
                            <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                            <span className="text-slate-400 min-w-20">
                              {formatTime(log.timestamp)}
                            </span>
                            <span className="font-medium text-sm">
                              {log.activity}
                            </span>
                            <Badge
                              variant="secondary"
                              className="ml-auto text-xs dark:bg-slate-700 "
                            >
                              {log.location}
                            </Badge>
                          </div>
                        ))}
                    </div>
                  </ScrollArea>
                </div>

                {user.role === "Admin" && (
                  <div className="flex flex-col sm:flex-row justify-end space-x-3 pt-4 space-y-2 sm:space-y-0 border-t dark:border-slate-700">
                    <Button
                      variant="outline"
                      onClick={() => setMaintenanceOpen(true)}
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Maintenance
                    </Button>
                    <Button>
                      <MapPin className="w-4 h-4 mr-2" />
                      Update Assignment
                    </Button>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>

          {/* Settings Modal */}
          <Dialog open={editSettingsOpen} onOpenChange={setEditSettingsOpen}>
            <DialogContent className="dark:bg-slate-900/95 backdrop-blur-xl dark:border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold ">
                  Robot Configuration
                </DialogTitle>
                <DialogDescription className="text-slate-400">
                  Configure robot parameters and operational settings
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="dark:bg-slate-800/30 rounded-xl p-4 border dark:border-slate-700">
                  <Label className="text-lg font-semibold ">
                    Ward Assignments
                  </Label>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {wards.map((ward) => (
                      <div
                        key={ward.id}
                        className="flex items-center space-x-3 dark:bg-slate-800/50 rounded-lg p-3 border dark:border-slate-700"
                      >
                        <input
                          type="checkbox"
                          id={ward.id}
                          checked={wards.includes(ward)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setWards([...wards, ward]);
                            } else {
                              setWards(wards.filter((w) => w !== ward));
                            }
                          }}
                          className="rounded border-slate-500"
                        />
                        <Label
                          htmlFor={ward.id}
                          className="text-sm font-medium "
                        >
                          {ward.name}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-semibold ">
                      Battery Alert Threshold (%)
                    </Label>
                    <Input
                      type="number"
                      value={robot.batteryThreshold}
                      onChange={(e) => {
                        updateRobot({
                          batteryThreshold: Number(e.target.value),
                        });
                      }}
                      min="10"
                      max="50"
                      className="mt-2 dark:bg-slate-800/50 border-slate-600 "
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-semibold ">
                      Stuck Duration Alert (minutes)
                    </Label>
                    <Input
                      type="number"
                      value={robotContext?.stuckDuration}
                      onChange={(e) =>
                        robotContext.setStuckDuration(Number(e.target.value))
                      }
                      min="1"
                      max="30"
                      className="mt-2 dark:bg-slate-800/50 border-slate-600 "
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t dark:border-slate-700">
                  <Button
                    variant="outline"
                    onClick={() => setEditSettingsOpen(false)}
                    className="dark:bg-slate-800/50 border-slate-600 "
                  >
                    Cancel
                  </Button>
                  <Button onClick={() => setEditSettingsOpen(false)}>
                    Save Configuration
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Maintenance Modal */}
          <Dialog open={maintenanceOpen} onOpenChange={setMaintenanceOpen}>
            <DialogContent className="dark:bg-slate-900/95 backdrop-blur-xl dark:border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold ">
                  Schedule Maintenance
                </DialogTitle>
                <DialogDescription className="text-slate-400">
                  Plan maintenance activities for robot {robot?.id}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-semibold ">
                    Maintenance Date & Time
                  </Label>
                  <Input
                    type="datetime-local"
                    className="mt-2 dark:bg-slate-800/50 border-slate-600 "
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold ">
                    Maintenance Type
                  </Label>
                  <Select>
                    <SelectTrigger className="mt-2 dark:bg-slate-800/50 border-slate-600 ">
                      <SelectValue placeholder="Select maintenance type" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 dark:border-slate-700">
                      <SelectItem value="routine">
                        Routine Inspection
                      </SelectItem>
                      <SelectItem value="battery">Battery Service</SelectItem>
                      <SelectItem value="mechanical">
                        Mechanical Repair
                      </SelectItem>
                      <SelectItem value="software">Software Update</SelectItem>
                      <SelectItem value="emergency">
                        Emergency Repair
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-semibold ">
                    Additional Notes
                  </Label>
                  <Textarea
                    placeholder="Enter detailed maintenance notes and requirements..."
                    className="mt-2 dark:bg-slate-800/50 border-slate-600 "
                    rows={4}
                  />
                </div>
                <div className="flex justify-end space-x-3 pt-4 border-t dark:border-slate-700">
                  <Button
                    variant="outline"
                    onClick={() => setMaintenanceOpen(false)}
                    className="dark:bg-slate-800/50 border-slate-600 "
                  >
                    Cancel
                  </Button>
                  <Button onClick={() => setMaintenanceOpen(false)}>
                    Schedule Maintenance
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Alert Details Modal */}
          <Dialog open={alertDetailsOpen} onOpenChange={setAlertDetailsOpen}>
            <DialogContent className="dark:bg-slate-900/95 backdrop-blur-xl dark:border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold ">
                  Alert Management
                </DialogTitle>
              </DialogHeader>
              {selectedAlert && (
                <div className="space-y-4">
                  <div className="dark:bg-slate-800/30 rounded-xl p-4 border dark:border-slate-700">
                    <Label className="text-sm font-semibold ">
                      Alert Message
                    </Label>
                    <p className="text-lg font-medium  mt-1">
                      {selectedAlert.message}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-semibold ">
                        Priority Level
                      </Label>
                      <Badge
                        className={`mt-2 ${
                          getPriorityConfig(selectedAlert.priority).color
                        } `}
                      >
                        {selectedAlert.priority}
                      </Badge>
                    </div>
                    <div>
                      <Label className="text-sm font-semibold ">Category</Label>
                      <p className="mt-2 font-medium ">
                        {selectedAlert.category}
                      </p>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-semibold ">Timestamp</Label>
                    <p className="mt-1 text-slate-400">
                      {formatDateTime(selectedAlert.timestamp)}
                    </p>
                  </div>

                  <div className="dark:bg-slate-800/30 rounded-xl p-4 border dark:border-slate-700">
                    <Label className="text-sm font-semibold ">
                      Recommended Action
                    </Label>
                    <p className="mt-1 text-sm text-slate-400">
                      {selectedAlert.message.includes("Battery")
                        ? "Direct robot to nearest charging station and monitor battery performance"
                        : "Continue monitoring system performance and check for any operational anomalies"}
                    </p>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4 border-t dark:border-slate-700">
                    {user.role === "Admin" && (
                      <Button
                        variant="outline"
                        onClick={() => {
                          robotContext.handleMarkAlertResolved(selectedAlert.id);
                          setAlertDetailsOpen(false);
                        }}
                        className="dark:bg-slate-800/50 border-slate-600 "
                      >
                        <ArrowUpCircle className="w-4 h-4 mr-2" />
                        Escalate to Supervisor
                      </Button>
                    )}
                    <Button
                      onClick={() => {
                        robotContext.handleMarkAlertResolved(selectedAlert.id);
                        setAlertDetailsOpen(false);
                      }}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 "
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Mark as Resolved
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </>
      )}
    </>
  );
};

export default DiaglogSection;
