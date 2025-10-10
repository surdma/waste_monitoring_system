import useRealtime from "@/hooks/useRealtime";
import { createContext } from "react";

export type RealtimeContextType = ReturnType<typeof useRealtime>;

export const RealtimeContext = createContext<RealtimeContextType | null>(null)