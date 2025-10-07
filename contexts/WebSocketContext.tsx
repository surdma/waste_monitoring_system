import { createContext } from "react";
import useWebSocket from "@/hooks/useWebSocket";

export type WebSocketContextType = ReturnType<typeof useWebSocket>;

export const WebSocketContext = createContext<WebSocketContextType | null>(null);