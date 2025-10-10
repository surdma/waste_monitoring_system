/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { formatFullDateTime } from "@/utils/formatters";
import { BinData } from "@/interfaces";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getChartLabel } from "@/utils/configs";
import ReactECharts from "echarts-for-react";

interface CardProp {
  title: string;
  value: string;
  color: string;
}

type SensorType = keyof Pick<
  BinData,
  "waste_level_percent" | "aqi" | "alcohol_ppm" | "benzene_ppm" | "co2_ppm" | "co_ppm" | "h2s_ppm" | "hydrogen_ppm" | "nh3_ppm" | "ppm" | "smoke_ppm"
>;

interface AnalyticCardProps {
  title: string;
  chart_key: SensorType;
  metrics?: CardProp[];
  chart_data: BinData[] | undefined;
}

const AnalyticCard: React.FC<AnalyticCardProps> = ({
  title,
  metrics,
  chart_data,
  chart_key,
}) => {
  // Determine unit and max value for y-axis based on chart_key
  const getUnitAndMax = (key: SensorType) => {
    switch (key) {
      case "aqi":
        return { unit: "", yMax: 500 }; // AQI is unitless, typical max 500
      case "waste_level_percent":
        return { unit: "%", yMax: 100 }; // Waste level is in percentage
      default:
        return { unit: "ppm", yMax: 1000 }; // Default for gas concentrations
    }
  };

  const { unit, yMax } = getUnitAndMax(chart_key);

  // Sort data by timestamp to ensure chronological order
  const sortedData = chart_data
    ? [...chart_data].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    : [];

  // Prepare chart data, filtering out invalid values
  const chartData = sortedData
    .filter((d) => d[chart_key] != null && !isNaN(new Date(d.timestamp).getTime()))
    .map((d) => [
      new Date(d.timestamp).getTime(),
      d[chart_key],
    ]);

  const chartOptions = {
    tooltip: {
      trigger: "axis",
      formatter: (params: any) => {
        const date = new Date(params[0]?.data[0] || Date.now());
        const value = params[0]?.data[1] ?? "N/A";
        return `
          <div class="bg-slate-800/90 border border-slate-700/50 p-2 rounded">
            <p class="text-[#fff] text-sm">${formatFullDateTime(
              date.toISOString()
            )}</p>
            <p class="text-base text-[#60a5fa]">${getChartLabel(
              chart_key
            )}: ${value}${unit}</p>
          </div>
        `;
      },
    },
    toolbox: {
      feature: {
        dataZoom: { yAxisIndex: false },
        restore: {},
        saveAsImage: {},
      },
      iconStyle: {
        borderColor: "#60a5fa",
      },
    },
    dataZoom: [
      {
        type: "slider",
        xAxisIndex: 0,
        start: 0,
        end: 100,
        height: 25,
        textStyle: { color: "#94a3b8" },
      },
      {
        type: "inside",
        xAxisIndex: 0,
        start: 0,
        end: 100,
      },
    ],
    xAxis: {
      type: "time",
      name: "Time",
      nameTextStyle: { color: "#94a3b8" },
      min: chartData.length ? chartData[0][0] : Date.now() - 24 * 60 * 60 * 1000,
      max: chartData.length ? chartData[chartData.length - 1][0] : Date.now(),
      axisLabel: {
        formatter: (value: number) => {
          const date = new Date(value);
          return `${date.getHours().toString().padStart(2, "0")}:${date
            .getMinutes()
            .toString()
            .padStart(2, "0")}`;
        },
        color: "#94a3b8",
      },
      axisLine: { lineStyle: { color: "#475569" } },
    },
    yAxis: {
      type: "value",
      name: getChartLabel(chart_key),
      nameTextStyle: { color: "#94a3b8" },
      axisLabel: {
        color: "#94a3b8",
        formatter: `{value}${unit}`,
      },
      splitLine: { lineStyle: { color: "#475569" } },
      min: 0,
      max: yMax,
    },
    series: [
      {
        name: getChartLabel(chart_key),
        type: "line",
        data: chartData,
        smooth: true,
        showSymbol: false,
        lineStyle: { color: "#60a5fa", width: 2 },
        itemStyle: { color: "#60a5fa" },
        progressive: 1000, // Optimize for large datasets
      },
    ],
    backgroundColor: "transparent",
    grid: { top: 10, right: 30, bottom: 50, left: 60 },
  };

  return (
    <Card className="w-full dark:bg-slate-800/30 border-slate-700/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {chartData.length === 0 || !chart_data ? (
            <div className="text-center py-8">
              <p className="text-sm text-slate-400">
                No {getChartLabel(chart_key)} data available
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