/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { formatFullDateTime } from "@/utils/formatters";
import { useState } from "react";
import { BinData } from "@/interfaces";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  filterDataByTimeRange,
  getChartLabel,
  getTickFormatter,
  getXAxisConfig,
} from "@/utils/configs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SensorType } from "@/types";
import ReactECharts from "echarts-for-react";

interface CardProp {
  title: string;
  value: string;
  color: string;
}

interface AnalyticCardProps {
  title: string;
  chart_key: SensorType;
  metrics?: CardProp[];
  chart_data: BinData[] | undefined;
  // timeRange: string;
  // setTimeRange: any;
}

const AnalyticCard: React.FC<AnalyticCardProps> = ({
  title,
  metrics,
  chart_data,
  chart_key,
  // timeRange,
  // setTimeRange,
}) => {
  const [timeRange, setTimeRange] = useState<string>("7d");

  const filteredData = filterDataByTimeRange(timeRange, chart_key, chart_data);

  // Get x-axis config based on time range
  //   "2025-09-16T13:23:00+01:00"
  const now = new Date();
  const { min, max, interval } = getXAxisConfig(timeRange, now);

  const chartOptions = {
    // title: {
    //   text: title,
    //   textStyle: { color: "#fff" },
    // },
    tooltip: {
      trigger: "axis",
      formatter: (params: any) => {
        const date = new Date(params[0].data[0]);
        const value = params[0].data[1];

        return `
          <div class="bg-slate-800/90 border border-slate-700/50 p-2 rounded ">
            <p  class=" text-[#fff] text-sm">${formatFullDateTime(
              date.toISOString()
            )}</p>
            <p class="text-base text-[#60a5fa]">${getChartLabel(
              chart_key
            )}: ${value.toFixed(2)}${chart_key === "aqi_level" ? "" : "%"}</p>
          </div>
        `;
      },
    },
    toolbox: {
      feature: {
        dataZoom: { yAxisIndex: false }, // Zoom controls
        restore: {}, // Reset button
        saveAsImage: {}, // Export as image
      },
      iconStyle: {
        borderColor: "#60a5fa",
      },
    },
    dataZoom: [
      {
        type: "slider", // Bottom slider for pan/zoom
        xAxisIndex: 0,
        start: 0,
        end: 100,
        height: 25,
        textStyle: { color: "#94a3b8" },
      },
      {
        type: "inside", // Mouse wheel/pinch zoom
        xAxisIndex: 0,
        start: 0,
        end: 100,
      },
    ],
    xAxis: {
      type: "time",
      name: "Time",
      nameTextStyle: { color: "#94a3b8" },
      min,
      max,
      interval,
      axisLabel: {
        formatter: getTickFormatter(timeRange),
        color: "#94a3b8",
      },
      //   axisLine: { lineStyle: { color: "#475569" } },
    },
    yAxis: {
      type: "value",
      name: getChartLabel(chart_key),
      nameTextStyle: { color: "#94a3b8" },
      axisLabel: { color: "#94a3b8" },
      splitLine: { lineStyle: { color: "#475569" } },
      min: 0,
      max: 100,
    },
    series: [
      {
        name: getChartLabel(chart_key),
        type: "line",
        data: filteredData.map((d) => [
          new Date(d.timestamp).getTime(),
          d.value,
        ]),
        smooth: true,
        showSymbol: false,
        lineStyle: { color: "#60a5fa", width: 2 },
        itemStyle: { color: "#60a5fa" },
        progressive: 1000, // Better perf for many points
      },
    ],
    backgroundColor: "transparent",
    grid: { top: 10, right: 30, bottom: 50, left: 60 },
  };

  return (
    <Card className="w-full dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="">{title}</CardTitle>
          <div className="flex items-center space-x-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="dark:bg-slate-800/50 border-slate-700/50">
                <SelectValue placeholder="Select range" />
              </SelectTrigger>
              <SelectContent className="dark:bg-slate-800 border-slate-700/50">
                <SelectItem value="hourly">Last Hour</SelectItem>
                <SelectItem value="24h">Last 24 Hours</SelectItem>
                <SelectItem value="7d">Last 7 Days</SelectItem>
                <SelectItem value="30d">Last 30 Days</SelectItem>
                <SelectItem value="3m">Last 3 Months</SelectItem>
                <SelectItem value="6m">Last 6 Months</SelectItem>
                <SelectItem value="1y">Last 1 Year</SelectItem>
                <SelectItem value="customDays">Custom Days</SelectItem>
                <SelectItem value="customMonths">Custom Months</SelectItem>
                <SelectItem value="customYears">Custom Years</SelectItem>
              </SelectContent>
            </Select>

            {/* <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "justify-start text-left font-normal dark:bg-slate-800/50 border-slate-700/50",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  autoFocus
                />
              </PopoverContent>
            </Popover> */}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {filteredData.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-slate-400">
                No {getChartLabel(chart_key)} data available for the selected
                time range
              </p>
            </div>
          ) : (
            <div className="h-80">
              <ReactECharts
                option={chartOptions}
                style={{ height: "100%", width: "100%" }}
                opts={{ renderer: "canvas" }}
              />
            </div>
          )}
        
        </div>
      </CardContent>

      <CardFooter className="w-full flex">
          {metrics && (
            <div className="w-full flex justify-evenly gap-4 text-center">
              {metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="w-full border-2 dark:bg-slate-800/50 rounded-lg p-3"
                >
                  <div className={`text-lg font-bold text-${metric.color}-400`}>
                    {metric.value}
                  </div>
                  <div className="text-xs text-slate-400">{metric.title}</div>
                </div>
              ))}
            </div>
          )}
      </CardFooter>
    </Card>
  );
};

export default AnalyticCard;
