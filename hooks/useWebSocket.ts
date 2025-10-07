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

const URL_PATH = process.env.NEXT_PUBLIC_BASE_URL || "http://127.0.0.1:8000"

const BASE_URL = URL_PATH.replace("http", "ws")

const useWebSocket = (url?: string, options: UseWebSocketOptions = {}) => {
  const { setRobot, addAlert } = useRobotStore();

  const [messages, setMessages] = useState<WebSocketMessage[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionState, setConnectionState] = useState<
    "connecting" | "connected" | "disconnected" | "error"
  >("disconnected");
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
    onMessage,
  } = options;
  const defaultUrl = url || `${BASE_URL}/ws?device=listener`;

  console.log(defaultUrl);

  const cleanup = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    if (wsRef.current) {
      // Remove event listeners before closing
      wsRef.current.onopen = null;
      wsRef.current.onclose = null;
      wsRef.current.onmessage = null;
      wsRef.current.onerror = null;

      if (
        wsRef.current.readyState === WebSocket.OPEN ||
        wsRef.current.readyState === WebSocket.CONNECTING
      ) {
        wsRef.current.close();
      }
      wsRef.current = null;
    }
  }, []);

  const connect = useCallback(() => {
    if (!mountedRef.current) return;

    // Clean up existing connection
    cleanup();

    setConnectionState("connecting");

    try {
      wsRef.current = new WebSocket(defaultUrl);

      // Handle connection open
      wsRef.current.onopen = () => {
        if (!mountedRef.current) return;

        console.log("WebSocket connected successfully");
        setIsConnected(true);
        setConnectionState("connected");
        setReconnectCount(0);
        onConnect?.();
      };

      // Handle incoming messages
      wsRef.current.onmessage = (event) => {
        if (!mountedRef.current) return;

        try {
          const payload = JSON.parse(event.data);
          console.log("WebSocket message received:", payload);
          if (payload && payload.type) {
            if (payload.type === "alert") {
              const newAlert = payload.data as AlertItem;
              addAlert(newAlert);
              notification("New Alert", newAlert.message);
            } else if (payload.type === "robot_state") {
              const robot = payload.data as RobotData;
              setRobot(robot);
            }
          } else if (payload && payload.image) {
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

      // Handle connection errors
      wsRef.current.onerror = (error) => {
        if (!mountedRef.current) return;

        console.error("WebSocket error:", error);
        setIsConnected(false);
        setConnectionState("error");
        onError?.(error);
      };

      // Handle connection close
      wsRef.current.onclose = (event) => {
        if (!mountedRef.current) return;

        console.log(
          `WebSocket disconnected. Code: ${event.code}, Reason: ${event.reason}`
        );
        setIsConnected(false);
        setConnectionState("disconnected");
        onDisconnect?.();

        // Attempt reconnection if not a normal closure and we haven't exceeded max attempts
        if (event.code !== 1000 && reconnectCount < reconnectAttempts) {
          console.log(
            `Attempting to reconnect... (${
              reconnectCount + 1
            }/${reconnectAttempts})`
          );

          reconnectTimeoutRef.current = setTimeout(() => {
            if (mountedRef.current) {
              setReconnectCount((prev) => prev + 1);
              connect();
            }
          }, reconnectInterval);
        } else if (reconnectCount >= reconnectAttempts) {
          console.error("Max reconnection attempts reached");
        }
      };
    } catch (error) {
      console.error("Failed to create WebSocket connection:", error);
      setConnectionState("error");
    }
  }, [
    cleanup,
    defaultUrl,
    onConnect,
    addAlert,
    setRobot,
    onError,
    onDisconnect,
    reconnectCount,
    reconnectAttempts,
    reconnectInterval,
  ]);

  const notification = (title: string, message: string) => {
    try {
      const notification = new Notification(title, {
        body: message,
        // icon: payload.notification?.icon || "/alert-icon.png",
      });
      notification.onclick = () => {
        window.focus();
        notification.close();
      };
    } catch (error) {
      console.error("Failed to create browser notification:", error);
    }
  };

  // Function to send messages
  const sendMessage = useCallback((message: any) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      try {
        console.log(message)
        wsRef.current.send(JSON.stringify(message));
        return true;
      } catch (error) {
        console.error("Error sending WebSocket message:", error);
        return false;
      }
    } else {
      console.error(
        "WebSocket is not connected. Current state:",
        wsRef.current ? wsRef.current.readyState : "null"
      );
      return false;
    }
  }, []);

  // Function to manually reconnect
  const reconnect = useCallback(() => {
    setReconnectCount(0);
    connect();
  }, [connect]);

  // Function to disconnect
  const disconnect = useCallback(() => {
    mountedRef.current = false;
    cleanup();
    setIsConnected(false);
    setConnectionState("disconnected");
  }, [cleanup]);

  useEffect(() => {
    mountedRef.current = true;

    // Initial connection
    connect();

    // Cleanup on unmount
    return () => {
      mountedRef.current = false;
      cleanup();
    };
  }, []); // Empty dependency array to prevent reconnection on every render

  return {
    messages,
    isConnected,
    connectionState,
    reconnectCount,
    sendMessage,
    reconnect,
    disconnect,
    clearMessages: () => setMessages([]),
    onMessage,
    onError,
  };
};

export default useWebSocket;