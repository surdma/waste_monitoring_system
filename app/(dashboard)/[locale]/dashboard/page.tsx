"use client";

import AnalyticCard from "@/components/AnalyticCard";
import MetricSection from "@/components/MetricSection";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { initialWards } from "@/constants/data";
import { RobotSystemContext } from "@/contexts/RobotSystemContext";
import { useRouter } from "@/i18n/navigation";
import { WardData } from "@/interfaces";
import { useRobotStore } from "@/stores/useRobotStore";
import { SensorType } from "@/types";
import { getStatusColor } from "@/utils/configs";
import { getTranslation } from "@/utils/formatters";
import { FileText, HospitalIcon, MonitorIcon } from "lucide-react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useContext, useEffect, useState } from "react";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://127.0.0.1:8000";

const CollectionPriorityZ = z.enum([
  "Low",
  "Medium",
  "High",
  "Critical",
  "Emergency",
]);
const BinStatusZ = z.enum([
  "Empty",
  "Low",
  "Medium",
  "High",
  "Critical",
  "Overflow",
]);

const WardDataZ = z.object({
  id: z.string(),
  name: z.string(),
  last_inspection: z.string().transform((s) => new Date(s)),
  bin_id: z.string(),
  collection_priority: CollectionPriorityZ,
  priority_score: z.number(),
  location: z.string(),
  fill_level: z.number().min(0).max(100),
  capacity: z.number().optional(), // optional in backend; UI doesn’t rely on it here
  last_emptied: z.string().transform((s) => new Date(s)),
  last_update: z.string().transform((s) => new Date(s)),
  status: BinStatusZ,
  temperature: z.number(),
  weight: z.number().optional(),
  segregation_type: z.string().optional(),
  collections_today: z.number(),
  estimated_full_time: z
    .string()
    .nullable()
    .optional()
    .transform((s) => (s ? new Date(s) : undefined)),
  last_maintenance: z.string().transform((s) => new Date(s)),
});

const robot_activities = [
  {
    id: 0,
    title: "Location",
    value: "Ward B",
    bgColor: "border-[#2CA0FF]",
  },
  {
    id: 1,
    title: "Current Task",
    value: "Disposing Waste",
    bgColor: "border-[#FF6868]",
  },
  {
    id: 2,
    title: "Upcoming Task",
    value: "Emptying waste Bin",
    bgColor: "border-[#28FFDB]",
  },
  {
    id: 3,
    title: "Status",
    value: "Active",
    bgColor: "border-[#FFA66E]",
  },
];

const trends = [
  {
    name: "Waste Fill Rate",
    value: "75%",
    trend: "+5%",
    sensor_type: "waste_level",
  },
  // {
  //   name: "Alert Frequency",
  //   value: "75%",
  //   trend: "+5%",
  //   sensor_type:"aqi_level"
  // },
  {
    name: "Air Quality Index",
    value: "Good",
    trend: "Good",
    sensor_type: "aqi_level",
  },
];

async function fetchWards(): Promise<WardData[]> {
  const res = await fetch(`${BASE_URL}/wards`, {
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to load wards: ${res.status}`);
  }
  const json = await res.json();
  const parsed = z.array(WardDataZ).safeParse(json);
  if (!parsed.success) {
    throw new Error("Invalid ward data shape");
  }
  return parsed.data as WardData[];
}

export default function Overview() {
  const translate = useTranslations("Dashboard");

  const robotContext = useContext(RobotSystemContext);

  const { robot } = useRobotStore();

  const {
    data: wards = [],
    isLoading: wardsLoading,
    error: wardsErrorObj,
    refetch,
  } = useQuery({
    queryKey: ["wards"],
    queryFn: fetchWards,
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });

  const wardsError = wardsErrorObj ? (wardsErrorObj as Error).message : null;

  return (
    <>
      {robot && (
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden ">
          <PageHeader
            title={`${translate("dashboard_title")}`}
            caption={`${translate("dashboard_subtitle")}`}
            assest={{
              Icon: HospitalIcon,
              PopIcon: MonitorIcon,
              color: "blue-500",
            }}
          />

          <motion.div
            className=""
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <h3 className="font-bold text-2xl mx-6 mb-3">
              {`${translate("kpi_title")}`}
            </h3>

            <MetricSection metrics={robotContext?.overview_metrics || []} />
          </motion.div>

          <motion.div
            className="flex flex-col px-6 space-y-6"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div className="">
              <h3 className="font-bold text-2xl my-6">{`${translate(
                "waste_level"
              )}`}</h3>

              <div className="flex flex-col space-y-2">
                <div className="flex justify-between text-base">
                  <span>{`${translate("average_fill_level")}`}</span>
                  <span>
                    {wards.length
                      ? `${Math.round(
                          wards.reduce(
                            (acc, w) => acc + (w.fill_level || 0),
                            0
                          ) / wards.length
                        )}%`
                      : wardsLoading
                      ? "Loading..."
                      : "—"}
                  </span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${
                        wards.length
                          ? Math.round(
                              wards.reduce(
                                (acc, w) => acc + (w.fill_level || 0),
                                0
                              ) / wards.length
                            )
                          : 0
                      }%`,
                    }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-2 rounded-full transition-all duration-1000 bg-${getStatusColor(
                      "good"
                    )} `}
                  />
                </div>
                <p>{`${translate("across_all_wards")}`}</p>
              </div>
            </div>

            {wardsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[0, 1, 2].map((i) => (
                  <Card key={i} className="w-full backdrop-blur-sm">
                    <CardHeader className="animate-pulse">
                      <div className="h-6 bg-slate-700 rounded w-2/3" />
                    </CardHeader>
                    <CardContent className="p-4 space-y-2 animate-pulse">
                      <div className="flex justify-between text-base">
                        <div className="h-4 bg-slate-700 rounded w-24" />
                        <div className="h-4 bg-slate-700 rounded w-10" />
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2" />
                    </CardContent>
                    <CardFooter className="flex justify-end animate-pulse">
                      <div className="h-8 bg-slate-700 rounded w-24" />
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : wardsError ? (
              <div className="text-red-400">{wardsError}</div>
            ) : (
              <WardSection wards={wards} />
            )}

            <div className="">
              <h3 className="font-bold text-2xl my-6">{`${translate(
                "activity_title"
              )}`}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 w-full justify-between gap-2.5">
                {robot_activities.map((activity, index) => {
                  let activity_value = "";
                  switch (index) {
                    case 1:
                      activity_value = getTranslation(
                        robot.current_task,
                        translate
                      );
                      break;
                    case 2:
                      activity_value = "-";
                      break;
                    case 3:
                      activity_value = getTranslation(robot.mode, translate);
                      break;

                    default:
                      activity_value = getTranslation(
                        robot.current_ward,
                        translate
                      );
                  }
                  return (
                    <div
                      key={index}
                      className={`flex flex-col w-full  p-6 justify-evenly gap-4 rounded-2xl border ${activity.bgColor}`}
                    >
                      <h1 className="text-base">
                        {getTranslation(activity.title, translate)}
                      </h1>
                      <p className="font-bold text-sm">{activity_value}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* <div className="mb-4">
              <h3 className="font-bold text-2xl my-6">{`${translate(
                "weekly_trend_title"
              )}`}</h3>

              <div className="flex flex-col sm:flex-row w-full justify-between gap-4">
                {trends.map((trend, index) => {
                  return (
                    <AnalyticCard
                      key={index}
                      title={trend.name}
                      chart_data={[]}
                      chart_key={trend.sensor_type as SensorType}
                      metrics={[]}
                    />
                  );
                })}
              </div>
            </div> */}
          </motion.div>
        </main>
      )}
    </>
  );
}

const WardSection: React.FC<{ wards: WardData[] }> = ({ wards }) => {
  const navigation = useRouter();
  const translate = useTranslations("Dashboard");

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`backdrop-blur-sm flex w-full flex-col sm:flex-row gap-4  sm:mt-6`}
    >
      {wards.map((ward, idx) => {
        return (
          <Card key={idx} className="w-full backdrop-blur-sm">
            <CardHeader className="">
              <p className="text-2xl text-slate-400 uppercase tracking-wide">
                {getTranslation(ward.name, translate)}
              </p>
            </CardHeader>
            <CardContent className="p-4 flex flex-col space-y-2 ">
              <div className="flex justify-between text-base">
                <span>Bin Level</span>
                <span>{ward.fill_level}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${ward.fill_level}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-2 rounded-full transition-all duration-1000 bg-${getStatusColor(
                    ward.status || "empty"
                  )} `}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end ">
              <Button
                className="cursor-pointer"
                variant={"outline"}
                onClick={() => {
                  navigation.push(`dashboard/wards/${ward.id}`);
                }}
              >
                <FileText className="w-4 h-4 mr-2" />
                View {ward.id}
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </motion.div>
  );
};
