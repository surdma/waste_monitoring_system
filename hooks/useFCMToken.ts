"use client";
import { useSettingStore } from "@/stores/useSettingStore";
import { getFCMToken, onMessage, messaging } from "@/lib/firebase";
import { useEffect, useState } from "react";
import { useUserStore } from "@/stores/userStore";

const useFcmToken = () => {
  const [permission, setPermission] =
    useState<NotificationPermission>("default");
  const { fcmToken, setFCMToken } = useSettingStore();
  const {updateUser} = useUserStore();

  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      console.log("Notifications not supported or running on server");
      return;
    }

    const initializeNotifications = async () => {
      try {
        setPermission(Notification.permission);

        if (Notification.permission === "default") {
          const result = await Notification.requestPermission();
          setPermission(result);
        }

        if (Notification.permission === "granted" && messaging) {
          const token = await getFCMToken();
          if (token) {
            setFCMToken(token);
            updateUser({fcmToken: token});
          } else {
            console.log("No FCM token available");
          }

          const unsubscribe = onMessage((payload) => {
            // console.log("Foreground message received:", payload);
            // toast(payload.notification?.title || "New Message", {
            //   description: payload.notification?.body,
            //   icon: payload.notification?.icon || "/alert-icon.png",
            // //   duration: 5000,
            // });

            try {
              const notification = new Notification(
                payload.notification?.title || "New Message",
                {
                  body:
                    payload.notification?.body || "You have a new notification",
                  icon: payload.notification?.icon || "/alert-icon.png",
                }
              );
              notification.onclick = () => {
                window.focus();
                notification.close();
              };
            } catch (error) {
              console.error("Failed to create browser notification:", error);
            }
          });

          return () => unsubscribe();
        } else {
          console.log(
            "Notification permission denied or messaging not initialized"
          );
        }
      } catch (error) {
        console.error("Error initializing notifications:", error);
      }
    };

    initializeNotifications();
  }, [setFCMToken, updateUser]);

  return { fcmToken, permission };
};

export default useFcmToken;
