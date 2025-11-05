"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  initialWards,
  initialHealthRisks,
} from "@/constants/data";
import useWardRealTimeData from "@/hooks/useWardRealTimeData";
import {
  getPriorityConfig,
} from "@/utils/configs";
import { formatDateTime } from "@/utils/formatters";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  FileText,
  Building2,
  ClipboardCheck,
  Activity,
  Shield,
  Badge,
  Wind,
  FlaskConical,
  Calendar,
  Target,
  Download,
  ShieldAlert,
  SettingsIcon,
  Settings2,
  User,
  Mail,
  Phone,
  MapPin,
  Camera,
  Save,
  Eye,
  EyeOff,
} from "lucide-react";
import { useState } from "react";
import { useUserStore } from "@/stores/userStore";
import PageHeader from "@/components/PageHeader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import useUser from "@/hooks/use-user";
import { toast } from "sonner";
// import { updateProfile, changePassword } from "@/services/userService";

export default function SettingPage() {
  const translate = useTranslations("Dashboard");
  // const { user } = useUserStore();

  // Real-time data
  const {
    wards,
    airQuality,
    disinfectantSystems,
    disinfectantConcentration,
    activityLogs,
  } = useWardRealTimeData();

  // Modal states
  const [binDetailsOpen, setBinDetailsOpen] = useState(false);

  const selectedWard = "WARD-A";

  const current_ward =
    initialWards.find((w) => w.id === selectedWard) || initialWards[0];
  const currentAirQuality = airQuality.find((a) => a.wardId === selectedWard);
  const currentDisinfectantSystem = disinfectantSystems.find(
    (d) => d.wardId === selectedWard
  );
  const currentDisinfectantConcentration = disinfectantConcentration.find(
    (d) => d.wardId === selectedWard
  );

  const tab_list = [
    {
      name: translate("system_configuration"),
      icon: Building2,
      value: "configuration",
    },
    {
      name: translate("audit_compliance"),
      icon: ClipboardCheck,
      value: "audit",
    },
    {
      name: translate("user_management"),
      icon: Activity,
      value: "user",
    },
    {
      name: translate("reports"),
      icon: FileText,
      value: "reports",
    },
     {
      name: translate("activity_logs"),
      icon: Activity,
      value: "logs",
    },
    {
      name: translate("health_safety"),
      icon: FileText,
      value: "health",
    },
  ];

  return (
    <main className="flex-1 flex flex-col min-w-0">
      <PageHeader
        title={translate("settings")}
        assest={{
          Icon: SettingsIcon,
          PopIcon: Settings2,
          color: "emerald-500",
        }}
      ></PageHeader>

      <div className="flex-1 p-6 overflow-auto">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="dark:bg-slate-800/50 border-slate-700 p-1">
            {tab_list.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400"
              >
                <Building2 className="w-4 h-4 mr-2" />
                {tab.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="configuration" className="space-y-6">
          
          </TabsContent>

          <TabsContent value="user" className="space-y-6">
            <UserManagement />
          </TabsContent>

          <TabsContent value="audit" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 ">
                    <Shield className="w-5 h-5" />
                    <span>{translate("who_compliance_status")}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-green-400 font-medium">
                          {translate("fully_compliant")}
                        </span>
                      </div>
                      <p className="text-sm text-slate-300">
                        {translate("who_guidelines_followed")}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                          {translate("medical_waste_segregation")}
                        </span>
                        <Badge className="text-green-500 ">✓ {translate("compliant")}</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                          {translate("collection_frequency")}
                        </span>
                        <Badge className="text-green-500 ">✓ {translate("compliant")}</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                          {translate("storage_conditions")}
                        </span>
                        <Badge className="text-green-500 ">✓ {translate("compliant")}</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                          {translate("air_quality_standards")}
                        </span>
                        <Badge className="text-green-500 ">✓ {translate("compliant")}</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">
                          {translate("disinfection_protocols")}
                        </span>
                        <Badge className="text-green-500 ">✓ {translate("compliant")}</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 ">
                    <ClipboardCheck className="w-5 h-5" />
                    <span>{translate("inspection_history")}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="dark:bg-slate-800/50 rounded-lg p-3 border border-slate-700/30">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-medium ">
                            Routine Safety Inspection
                          </div>
                          <div className="text-sm text-slate-400">
                            Dr. Sarah Johnson
                          </div>
                        </div>
                        <Badge >
                          Passed
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-500">3 hours ago</div>
                    </div>

                    <div className="dark:bg-slate-800/50 rounded-lg p-3 border border-slate-700/30">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-medium ">
                            WHO Compliance Audit
                          </div>
                          <div className="text-sm text-slate-400">
                            External Auditor
                          </div>
                        </div>
                        <Badge >
                          Certified
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-500">2 days ago</div>
                    </div>

                    <div className="dark:bg-slate-800/50 rounded-lg p-3 border border-slate-700/30">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-medium ">
                            Equipment Calibration
                          </div>
                          <div className="text-sm text-slate-400">
                            Maintenance Team
                          </div>
                        </div>
                        <Badge className="">
                          Verified
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-500">1 week ago</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="">{translate("audit_trail_documentation")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="dark:bg-slate-800/50 rounded-lg p-4 text-center">
                    <Calendar className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                    <div className="text-lg font-bold ">147</div>
                    <div className="text-sm text-slate-400">
                      {translate("compliance_checks")}
                    </div>
                    <div className="text-xs text-slate-500">{translate("this_month")}</div>
                  </div>
                  <div className="dark:bg-slate-800/50 rounded-lg p-4 text-center">
                    <FileText className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
                    <div className="text-lg font-bold ">23</div>
                    <div className="text-sm text-slate-400">
                      {translate("reports_generated")}
                    </div>
                    <div className="text-xs text-slate-500">{translate("this_month")}</div>
                  </div>
                  <div className="dark:bg-slate-800/50 rounded-lg p-4 text-center">
                    <Target className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
                    <div className="text-lg font-bold ">98.7%</div>
                    <div className="text-sm text-slate-400">
                      {translate("compliance_rate")}
                    </div>
                    <div className="text-xs text-slate-500">{translate("last_6_months")}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 ">
                    <Download className="w-5 h-5" />
                    <span>{translate("generate_reports")}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button className="w-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 justify-start">
                      <FileText className="w-4 h-4 mr-2" />
                      {translate("medical_waste_management_report")}
                    </Button>
                    <Button className="w-full  border border-blue-500/30 hover:bg-blue-500/30 justify-start">
                      <Wind className="w-4 h-4 mr-2" />
                      {translate("air_quality_assessment_report")}
                    </Button>
                    <Button className="w-full bg-purple-500/20 text-purple-400 border border-purple-500/30 hover:bg-purple-500/30 justify-start">
                      <FlaskConical className="w-4 h-4 mr-2" />
                      {translate("disinfection_effectiveness_report")}
                    </Button>
                    <Button className="w-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/30 justify-start">
                      <Shield className="w-4 h-4 mr-2" />
                      {translate("who_compliance_report")}
                    </Button>
                    <Button className="w-full bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 justify-start">
                      <ClipboardCheck className="w-4 h-4 mr-2" />
                      {translate("full_audit_report")}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 ">
                    <Calendar className="w-5 h-5" />
                    <span>{translate("scheduled_reports")}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <div className="font-medium ">
                          Daily Operations Report
                        </div>
                        <div className="text-sm text-slate-400">
                          Auto-generated at 11:59 PM
                        </div>
                      </div>
                      <Badge >
                        Active
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <div className="font-medium ">
                          Weekly Compliance Summary
                        </div>
                        <div className="text-sm text-slate-400">
                          Every Sunday 6:00 AM
                        </div>
                      </div>
                      <Badge >
                        Active
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <div className="font-medium ">
                          Monthly Analytics Report
                        </div>
                        <div className="text-sm text-slate-400">
                          1st of each month
                        </div>
                      </div>
                      <Badge >
                        Active
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="">{translate("recent_reports")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      name: "Daily Operations Report - August 26, 2025",
                      time: "2 hours ago",
                      type: "PDF",
                      size: "2.4 MB",
                    },
                    {
                      name: "WHO Compliance Audit - Week 34",
                      time: "1 day ago",
                      type: "PDF",
                      size: "4.1 MB",
                    },
                    {
                      name: "Environmental Analytics - August 2025",
                      time: "3 days ago",
                      type: "Excel",
                      size: "1.8 MB",
                    },
                    {
                      name: "Medical Waste Collection Report",
                      time: "1 week ago",
                      type: "PDF",
                      size: "3.2 MB",
                    },
                  ].map((report, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 dark:bg-slate-800/50 rounded-lg border border-slate-700/30"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-blue-400" />
                        <div>
                          <div className="font-medium ">{report.name}</div>
                          <div className="text-sm text-slate-400">
                            {report.time} • {report.type} • {report.size}
                          </div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600 text-slate-300"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="logs">
            <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 ">
                  <Activity className="w-5 h-5" />
                  <span>{translate("24_hour_activity_log")}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {activityLogs
                    .filter((log) => log.wardId === selectedWard)
                    .map((log) => {
                      const config = getPriorityConfig(log.priority);

                      return (
                        <div
                          key={log.id}
                          className="p-3 dark:bg-slate-800/30 rounded-lg border border-slate-700/50"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <div
                                  className={`w-2 h-2 rounded-full ${config.color}`}
                                />
                                <span className="text-sm font-medium ">
                                  {log.event}
                                </span>
                                <Badge className={`text-xs ${config.color} `}>
                                  {log.category}
                                </Badge>
                              </div>
                              <p className="text-sm text-slate-400">
                                {log.details}
                              </p>
                              <div className="flex items-center space-x-4 mt-2 text-xs text-slate-500">
                                <span>{formatDateTime(log.timestamp)}</span>
                                {log.user && <span>by {log.user}</span>}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="health">
            <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="">{translate("health_environmental_risks")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {initialHealthRisks.map((risk) => (
                    <div
                      key={risk.id}
                      className="p-4 dark:bg-slate-800/30 rounded-xl border border-slate-700/50"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <ShieldAlert
                            className={`w-5 h-5 ${
                              risk.level === "Critical"
                                ? "text-red-500"
                                : risk.level === "High"
                                ? "text-orange-500"
                                : risk.level === "Medium"
                                ? "text-yellow-500"
                                : "text-green-500"
                            }`}
                          />
                          <div>
                            <h3 className="font-medium ">{risk.type} Risk</h3>
                            <p className="text-sm text-slate-400">
                              {risk.description}
                            </p>
                          </div>
                        </div>
                        <Badge
                          className={`${
                            risk.level === "Critical"
                              ? "bg-red-500"
                              : risk.level === "High"
                              ? "bg-orange-500"
                              : risk.level === "Medium"
                              ? "bg-yellow-500"
                              : "bg-green-500"
                          } `}
                        >
                          {risk.level}
                        </Badge>
                      </div>
                      <div className="text-sm text-slate-300 mb-2">
                        <strong>Mitigation:</strong> {risk.mitigation}
                      </div>
                      <div className="text-xs text-slate-500">
                        Affected areas: {risk.affectedAreas.join(", ")}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}

const UserManagement = () => {
  const translate = useTranslations("Dashboard");
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { user } = useUserStore();
  // const { updateUser } = useUser();
  
  const [formData, setFormData] = useState({
    name: user?.full_name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    department: user?.department || "",
    role: user?.role || "",
    bio: user?.bio || ""
  });

  const handleSave = async () => {
    try {
      // await updateUser(formData);
      setIsEditing(false);
      toast.success(translate("profile_updated_successfully"));
    } catch (error) {
      toast.error(translate("failed_to_update_profile"));
    }
  };

  return (
    <div className="space-y-6">
      <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              {translate("profile_information")}
            </CardTitle>
          </div>
          <Button
            variant={isEditing ? "outline" : "default"}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? translate("cancel") : translate("edit_profile")}
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={user?.avatar_url} />
              <AvatarFallback className="text-lg">
                {user?.full_name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            {isEditing && (
              <Button variant="outline" size="sm">
                <Camera className="h-4 w-4 mr-2" />
                {translate("change_photo")}
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">{translate("full_name")}</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                disabled={!isEditing}
                className="dark:bg-slate-800/50"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">{translate("email")}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  disabled={!isEditing}
                  className="pl-10 dark:bg-slate-800/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">{translate("phone")}</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  disabled={!isEditing}
                  className="pl-10 dark:bg-slate-800/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="department">{translate("department")}</Label>
              <Select
                value={formData.department}
                onValueChange={(value) => setFormData({...formData, department: value})}
                disabled={!isEditing}
              >
                <SelectTrigger className="dark:bg-slate-800/50">
                  <SelectValue placeholder={translate("select_department")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="emergency">{translate("emergency_department")}</SelectItem>
                  <SelectItem value="surgery">{translate("surgery_department")}</SelectItem>
                  <SelectItem value="icu">{translate("intensive_care_unit")}</SelectItem>
                  <SelectItem value="pediatrics">{translate("pediatrics_department")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">{translate("role")}</Label>
              <Select
                value={formData.role}
                onValueChange={(value) => setFormData({...formData, role: value})}
                disabled={!isEditing}
              >
                <SelectTrigger className="dark:bg-slate-800/50">
                  <SelectValue placeholder={translate("select_role")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">{translate("administrator")}</SelectItem>
                  <SelectItem value="supervisor">{translate("supervisor")}</SelectItem>
                  <SelectItem value="operator">{translate("operator")}</SelectItem>
                  <SelectItem value="viewer">{translate("viewer")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">{translate("bio")}</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              disabled={!isEditing}
              className="dark:bg-slate-800/50"
              placeholder={translate("tell_us_about_yourself")}
              rows={3}
            />
          </div>

          {isEditing && (
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                {translate("cancel")}
              </Button>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                {translate("save_changes")}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            {translate("security_settings")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current-password">{translate("current_password")}</Label>
            <div className="relative">
              <Input
                id="current-password"
                type={showPassword ? "text" : "password"}
                className="pr-10 dark:bg-slate-800/50"
                placeholder={translate("enter_current_password")}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="new-password">{translate("new_password")}</Label>
            <Input
              id="new-password"
              type="password"
              className="dark:bg-slate-800/50"
              placeholder={translate("enter_new_password")}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="confirm-password">{translate("confirm_password")}</Label>
            <Input
              id="confirm-password"
              type="password"
              className="dark:bg-slate-800/50"
              placeholder={translate("confirm_new_password")}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="currentPassword">{translate("current_password")}</Label>
            <Input id="currentPassword" type="password" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="newPassword">{translate("new_password")}</Label>
            <Card className="dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>{translate("change_password")}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">{translate("new_password")}</Label>
                    <div className="relative">
                      <Input
                        id="newPassword"
                        type="password"
                        placeholder={translate("enter_new_password")}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">{translate("confirm_new_password")}</Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder={translate("confirm_new_password")}
                      />
                    </div>
                  </div>

                  <Button className="bg-blue-500 hover:bg-blue-600">
                    <Save className="w-4 h-4 mr-2" />
                    {translate("update_password")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-sm text-slate-400">
            <p>{translate("password_requirements")}:</p>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>{translate("min_8_characters")}</li>
              <li>{translate("uppercase_lowercase")}</li>
              <li>{translate("one_number")}</li>
              <li>{translate("special_character")}</li>
            </ul>
          </div>
          
          <Button className="w-full">
            {translate("update_password")}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
