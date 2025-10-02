"use client";

import useFcmToken from "@/hooks/useFCMToken";

export default function NotificationPermission() {
  const { fcmToken, permission } = useFcmToken();


  if (permission === "denied") {
    return (
      <div className="fixed z-50 bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        Notifications are blocked. Please enable them in your browser settings.
      </div>
    );
  }

  return null;
}
