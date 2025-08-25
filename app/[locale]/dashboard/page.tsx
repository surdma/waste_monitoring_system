"use client";

import DiaglogSection from "@/components/dialog-section";
import PageTitle from "@/components/pageTitle";
import RobotConfigSideBar from "@/components/robot-config-sideBar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import useRobotSystem from "@/hooks/use-robot-system";
import useUser from "@/hooks/use-user";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const metrics = [
  {
    name: "Average Fill Rate",
    value: "75%",
    trend: "+5%",
  },
  {
    name: "Total Waste Collected",
    value: "75%",
    trend: "+5%",
  },
  {
    name: "Air Quality Index",
    value: "Good",
    trend: "Good",
  },
  {
    name: "Alerts Triggered",
    value: "7",
    trend: "Last 7 days",
  },
  {
    name: "Robot Availability",
    value: "98%",
    trend: "+2%",
  },
];

const robot_activities = [
  {
    id:0,
    title: "Location",
    value: "Ward B",
    bgColor: "border-[#2CA0FF]",
  },
  {
    id:1,
    title: "Current Task",
    value: "Disposing Waste",
    bgColor: "border-[#FF6868]",
  },
  {
    id:2,
    title: "Upcoming Task",
    value: "Emptying waste Bin",
    bgColor: "border-[#28FFDB]",
  },
  {
    id:3,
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
  },
  {
    name: "Alert Frequency",
    value: "75%",
    trend: "+5%",
  },
  {
    name: "Air Quality Index",
    value: "Good",
    trend: "Good",
  },
];

const data = [
  { date: "Aug 17", aqi: 72 },
  { date: "Aug 18", aqi: 15 },
  { date: "Aug 19", aqi: 80 },
  { date: "Aug 20", aqi: 90 },
  { date: "Aug 21", aqi: 36 },
  { date: "Aug 22", aqi: 88 },
  { date: "Aug 23", aqi: 70 },
  { date: "Aug 24", aqi: 10 },
  { date: "Aug 25", aqi: 50 },
  { date: "Aug 26", aqi: 45 },
  { date: "Aug 27", aqi: 36 },
  { date: "Aug 28", aqi: 28 },
  { date: "Aug 29", aqi: 70 },
];

export default function Dashboard() {
  const userHook = useUser();
  const robotSystem = useRobotSystem();
  const robotFleet = robotSystem.robotFleet;
  return (
    <section className="flex min-h-screen overflow-hidden mt-12">
      <main className="flex-1 flex flex-col min-w-0 p-6 overflow-y-scroll scrollbar-hide mr-84">
        <PageTitle title="Hospital Waste Activities" />

        <div>
          <h3 className="font-bold text-2xl my-3">
            Key Performance Indicators
          </h3>

          <div className="flex flex-col sm:flex-row w-full justify-between gap-2.5">
            {metrics.map((metric, index) => {
              return (
                <Card key={index} className="w-full h-fit">
                  <CardHeader>{metric.name}</CardHeader>
                  <CardDescription className="font-bold text-4xl ml-7">
                    {metric.value}
                  </CardDescription>
                  <CardFooter className="text-green-700">
                    {metric.trend}
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-2xl my-6">Waste Level Fills</h3>

          <div className="flex flex-col space-y-2">
            <div className="flex justify-between text-base">
              <span>Average Fill Level</span>
              <span>75%</span>
            </div>
            <Progress value={75} className="" />
            <p>Across all wards</p>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-2xl my-6">Robot Activity</h3>
          <div className="flex flex-col sm:flex-row w-full justify-between gap-2.5">
            {robot_activities.map((activity, index) => {
            let activity_value = ""
            switch (index) {
                case 1:
                    activity_value = robotFleet.currentTask;
                    break;
                case 2:
                    activity_value = "-";
                    break;
                case 3:
                    activity_value = robotFleet.status;
                    break;
            
                default:
                    activity_value = robotFleet.currentWard;
            }
              return (
                <div
                  key={index}
                  className={`flex flex-col w-full h-fit p-6 justify-evenly gap-4 rounded-2xl border ${activity.bgColor}`}
                >
                  <h1 className="">{activity.title}</h1>
                  <p className="font-bold text-[clamp(1rem, 100%, 2rem)]">
                    {activity_value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-2xl my-6">Weekly Trend Overview</h3>
          <div className="flex flex-col sm:flex-row w-full  mx-auto justify-between gap-4 ">
            {trends.map((trend, index) => {
              return (
                <Card key={index} className="shadow-none w-full ">
                  <CardHeader>{trend.name}</CardHeader>
                  <CardDescription className="font-bold text-4xl ml-7">
                    {trend.value}
                  </CardDescription>
                  <CardContent className="font-bold text-[10px] text-foreground p-2 h-36">
                    <ResponsiveContainer width="100%" height={"100%"}>
                      <LineChart data={data}>
                        <XAxis dataKey="date" />
                        <YAxis
                          label={{
                            value: "AQI",
                            angle: -90,
                            position: "insideLeft",
                          }}
                        />{" "}
                        <Tooltip
                          labelStyle={{
                            color: "black",
                          }}
                        />
                        <Line
                          type="basis"
                          dataKey="aqi"
                          stroke="#8884d8"
                          strokeWidth={1}
                          dot={{ r: 5 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
      <RobotConfigSideBar robotSystem={robotSystem} userHook={userHook} />
      <DiaglogSection robotSystem={robotSystem} userHook={userHook} />
    </section>
  );
}
