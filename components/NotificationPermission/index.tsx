"use client";

import { useEffect } from "react";
import { onMessage } from "@/lib/firebase";
import useFcmToken from "@/hooks/useFCMToken";
import { toast } from "sonner";

export default function NotificationPermission() {
  const { fcmToken, permission } = useFcmToken();

  //   useEffect(() => {
  //     if (fcmToken) {
  //       onMessage((payload) => {
  //         console.log("Foreground message received:", payload);
 
  //       });
  //     }
  //   }, [fcmToken]);

  console.log({ fcmToken });

  if (permission === "denied") {
    return (
      <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        Notifications are blocked. Please enable them in your browser settings.
      </div>
    );
  }

  return null;
}
