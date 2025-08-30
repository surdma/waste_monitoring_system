import { RobotData } from "@/interfaces";
import { create } from "zustand";

interface RobotState {
  robot: RobotData | null;
  setRobot: (robot: RobotData) => void;
  updateRobot: (updates: Partial<RobotState["robot"]>) => void;
  resetRobot: () => void;
}

export const useRobotStore = create<RobotState>((set) => ({
  robot: null,
  setRobot: (robot: RobotData) => set({ robot: robot }),
  updateRobot: (updates) =>
    set((state) => ({ robot: { ...state.robot!, ...updates } })),
  resetRobot: () => set({ robot: null }),
}));
