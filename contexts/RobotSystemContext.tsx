import useRobotSystem from "@/hooks/use-robot-system";
import { createContext } from "react";

export type RobotSystemContextType = ReturnType<typeof useRobotSystem>;

export const RobotSystemContext = createContext<RobotSystemContextType | null>(
  null
);
