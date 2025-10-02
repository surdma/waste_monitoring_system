import { AlertItem, RobotData } from "@/interfaces";
import { create } from "zustand";

interface RobotState {
  robot: RobotData | null;
  setRobot: (robot: RobotData) => void;
  updateRobot: (updates: Partial<RobotData>) => void;
  resetRobot: () => void;

  alerts: AlertItem[];
  setAlerts: (alerts: AlertItem[]) => void;
  addAlert: (alert: AlertItem) => void;
  updateAlert: (id: string, updates: Partial<AlertItem>) => void;
}

export const useRobotStore = create<RobotState>((set) => ({
  robot: null,
  setRobot: (robot: RobotData) => set({ robot }),
  updateRobot: (updates: Partial<RobotData>) =>
    set((state) => ({
      robot: state.robot ? { ...state.robot, ...updates } : null,
    })),
  resetRobot: () => set({ robot: null, alerts: [] }),

  alerts: [],
  setAlerts: (alerts: AlertItem[]) => set({ alerts }),
  addAlert: (alert: AlertItem) =>
    set((state) => ({
      alerts: [alert, ...state.alerts],
    })),
  updateAlert: (id, updates) =>
    set((state) => ({
      alerts: state.alerts.map((alert) =>
        alert.id === id ? { ...alert, ...updates } : alert
      ),
    })),
}));
