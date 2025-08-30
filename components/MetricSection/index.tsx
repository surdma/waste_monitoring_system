"use client";

import { Card, CardContent } from "@/components/ui/card";

import { Metric } from "@/interfaces";
import { motion } from "motion/react";
import { Badge } from "../ui/badge";
import {
  getMetricValue,
  getBatteryColor,
  getStatusColor,
} from "@/utils/configs";
import { useTranslations } from "next-intl";
import { getTranslation } from "@/utils/formatters";

const MetricSection: React.FC<{ metrics: Metric[] }> = ({ metrics }) => {
  const translate = useTranslations("Dashboard");
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`px-6 backdrop-blur-sm grid grid-cols-2 ${
        metrics.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-5"
      } gap-4  sm:mt-6`}
    >
      {metrics.map((metric, idx) => {
        const { MetricIcon, color, metric_value } = getMetricValue(metric);

        const progress_color = metric.title.toLowerCase().includes("battery")
          ? `bg-gradient-to-r ${getBatteryColor(metric.value, true)}`
          : `bg-${metric.status ? getStatusColor(metric.status) : "blue-500"}`;

        return (
          <Card key={idx} className=" backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <p className="text-xs text-slate-400 uppercase tracking-wide">
                    {getTranslation(metric.title, translate)}
                  </p>
                  <p className="text-2xl font-bold ">
                    {getTranslation(metric_value, translate)}
                  </p>
                </div>

                {metric.caption ? (
                  <div
                    className={`p-2 rounded-lg ${color && `bg-${color}/10`}`}
                  >
                    <MetricIcon
                      className={`w-6 h-6 ${
                        color
                          ? `text-${color}`
                          : getBatteryColor(metric.value, false)
                      }`}
                    />
                  </div>
                ) : (
                  <div className="text-right">
                    {metric.status && (
                      <>
                        {" "}
                        <Badge
                          className={`text-xs text-${getStatusColor(
                            metric.status
                          )} bg-transparent border border-current`}
                        >
                          {getTranslation(metric.status, translate)}
                        </Badge>
                        <p className="text-xs text-slate-400 mt-1">
                          {Math.round((metric.value / 100) * 150)}L / {150}L
                        </p>
                      </>
                    )}
                  </div>
                )}
              </div>
              {metric.caption ? (
                <p
                  className={`text-xs ${
                    [1, 2].includes(idx) ? `text-${color}` : "text-slate-400"
                  } mt-2`}
                >
                  {getTranslation(metric.caption, translate)}
                </p>
              ) : (
                <div className="mt-2">
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.value}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-2 rounded-full transition-all duration-1000 
${progress_color}
                        `}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </motion.div>
  );
};
export default MetricSection;
