import { create } from "zustand";

interface SettingState {
  fcmToken: string | null;
  setFCMToken: (token: string) => void;

  isMobileMenuOpen: boolean;
  setMobileMenu: (value: boolean) => void;

  editSettingsOpen: boolean;
  setEditSettingsOpen: (value: boolean) => void;

  maintenanceOpen: boolean;
  setMaintenanceOpen: (value: boolean) => void;

  robotDetailsOpen: boolean;
  setRobotDetailsOpen: (value: boolean) => void;
}

export const useSettingStore = create<SettingState>((set) => ({
  fcmToken: null,
  setFCMToken: (value: string) => set({ fcmToken: value }),

  isMobileMenuOpen: false,
  setMobileMenu: (value: boolean) => set({ isMobileMenuOpen: value }),

  editSettingsOpen: false,
  setEditSettingsOpen: (value: boolean) => set({ editSettingsOpen: value }),

  maintenanceOpen: false,
  setMaintenanceOpen: (value: boolean) => set({ maintenanceOpen: value }),

  robotDetailsOpen: false,
  setRobotDetailsOpen: (value: boolean) => set({ robotDetailsOpen: value }),
}));
