"use client";

import { Clock, MapPin } from "lucide-react";

import { motion } from "motion/react";

const PageHeader: React.FC<{
  title: string;
  assest: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Icon: React.ComponentType<any>;
    color: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    PopIcon: React.ComponentType<any>;
  };
  caption?: string;
  location?: string;
  timestamp?: string;
  children?: React.ReactNode;
}> = ({ title, assest, caption, location, timestamp, children }) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="px-6 py-6 backdrop-blur-sm"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-start sm:justify-between">
        <div className="flex items-center space-x-4">
           <div
              className={`relative w-16 h-16 rounded-2xl bg-${assest.color}/10 flex items-center justify-center`}
            >
              <assest.Icon
                className={`w-8 h-8 text-${assest.color} animate-pulse
                  `}
              />
              <div
                className={`absolute -top-2 -right-2 w-6 h-6 bg-${assest.color} rounded-full flex items-center justify-center border-2 darK:border-slate-900`}
              >
                <assest.PopIcon className="w-3 h-3 " />
              </div>
            </div>

          <div>
            <h1 className="text-base sm:text-2xl font-bold ">{title}</h1>
            <p className="text-xs sm:text-base text-slate-400">{caption}</p>

            <div className="flex items-center space-x-4 mt-2">
              {location && (
                <div className="flex items-center space-x-2 text-xs sm:text-base text-slate-400">
                  <MapPin className="w-4 h-4" />
                  <span className="">{location}</span>
                </div>
              )}
              {timestamp && (
                <div className="flex items-center space-x-2 text-xs sm:text-base text-slate-400">
                  <Clock className="w-4 h-4 " />
                  <span className="">{timestamp}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex mt-6">{children}</div>
      </div>

    </motion.div>
  );
};

export default PageHeader;
