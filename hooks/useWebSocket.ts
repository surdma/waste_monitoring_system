/* eslint-disable @typescript-eslint/no-explicit-any */
import { AlertItem, RobotData } from "@/interfaces";
import { useRobotStore } from "@/stores/useRobotStore";
import { useEffect, useRef, useState, useCallback } from "react";

interface WebSocketMessage {
  type: string;
  data: any;
}

interface UseWebSocketOptions {
  reconnectAttempts?: number;
  reconnectInterval?: number;
  onConnect?: () => void;
  onDisconnect?: () => void;
  onError?: (error: Event) => void;
  onMessage?: (message: WebSocketMessage) => void;
}

const URL_PATH = process.env.NEXT_PUBLIC_BASE_URL || "http://127.0.0.1:8000";
const BASE_URL = URL_PATH.replace("http", "ws");
const defaultUrl = `${BASE_URL}/ws?device=listener`;

const useWebSocket = (options: UseWebSocketOptions = {}) => {
  const { setRobot, addAlert } = useRobotStore();
  const [messages, setMessages] = useState<WebSocketMessage[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionState, setConnectionState] = useState<"connecting" | "connected" | "disconnected" | "error">("disconnected");
  const [reconnectCount, setReconnectCount] = useState(0);

  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mountedRef = useRef(true);

  const {
    reconnectAttempts = 5,
    reconnectInterval = 3000,
    onConnect,
    onDisconnect,
    onError,
  } = options;

  const cleanup = useCallback(() => {
    if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
    if (wsRef.current) {
      wsRef.current.onopen = null;
      wsRef.current.onclose = null;
      wsRef.current.onmessage = null;
      wsRef.current.onerror = null;
      if (wsRef.current.readyState === WebSocket.OPEN || wsRef.current.readyState === WebSocket.CONNECTING) {
        wsRef.current.close();
      }
      wsRef.current = null;
    }
  }, []);

  const connect = useCallback(() => {
    if (!mountedRef.current) return;
    cleanup();
    setConnectionState("connecting");

    try {
      wsRef.current = new WebSocket(defaultUrl);

      wsRef.current.onopen = () => {
        if (!mountedRef.current) return;
        setIsConnected(true);
        setConnectionState("connected");
        setReconnectCount(0);
        onConnect?.();
      };

      wsRef.current.onmessage = (event) => {
        if (!mountedRef.current) return;
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === "alert") {
            const newAlert = payload.data as AlertItem;
            addAlert(newAlert);
          } else if (payload.type === "robot_state") {
            const robot = payload.data as RobotData;
           
            setRobot(robot);
            //  console.log({robot});
          } else if (payload.image) {
             // Handle image frame: convert hex to base64 for img src
            const hex = payload.image;
            const bytes = new Uint8Array(hex.length / 2);
            for (let i = 0; i < hex.length; i += 2) {
              bytes[i / 2] = parseInt(hex.substring(i, i + 2), 16);
            }
            const blob = new Blob([bytes], { type: "image/jpeg" });
            const url = URL.createObjectURL(blob);
            // Dispatch custom event for components to listen to new frames
            window.dispatchEvent(new CustomEvent("newFrame", { detail: { url } }));
            // Revoke old URLs in components to avoid memory leaks
          }
        } catch (error) {
          console.error("Error parsing WebSocket message:", error);
        }
      };

      wsRef.current.onerror = (error) => {
        if (!mountedRef.current) return;
        setIsConnected(false);
        setConnectionState("error");
        onError?.(error);
      };

      wsRef.current.onclose = (event) => {
        if (!mountedRef.current) return;
        setIsConnected(false);
        setConnectionState("disconnected");
        onDisconnect?.();
        if (event.code !== 1000 && reconnectCount < reconnectAttempts) {
          reconnectTimeoutRef.current = setTimeout(() => {
            if (mountedRef.current) {
              setReconnectCount((prev) => prev + 1);
              connect();
            }
          }, reconnectInterval);
        }
      };
    } catch (error) {
      setConnectionState("error");
    }
  }, [cleanup, onConnect, addAlert, setRobot, onError, onDisconnect, reconnectCount, reconnectAttempts, reconnectInterval]);

  const sendMessage = useCallback((message: any) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
      return true;
    }
    return false;
  }, []);

  const reconnect = useCallback(() => {
    setReconnectCount(0);
    connect();
  }, [connect]);

  const disconnect = useCallback(() => {
    mountedRef.current = false;
    cleanup();
    setIsConnected(false);
    setConnectionState("disconnected");
  }, [cleanup]);

  useEffect(() => {
    mountedRef.current = true;
    connect();
    return () => {
      mountedRef.current = false;
      cleanup();
    };
  }, [connect, cleanup]);

  return {
    messages,
    isConnected,
    connectionState,
    reconnectCount,
    sendMessage,
    reconnect,
    disconnect,
    clearMessages: () => setMessages([]),
  };
};

export default useWebSocket;