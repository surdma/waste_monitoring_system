import { initializeApp } from "firebase/app";

// import { getAnalytics } from "firebase/analytics";
import {
  getMessaging,
  getToken,
  Messaging,
  onMessage,
} from "firebase/messaging";

import { getAuth } from "firebase/auth";
import { initializeFirestore } from "firebase/firestore";
import { setLogLevel } from "firebase/firestore";
import { getDatabase } from "firebase/database";

// setLogLevel("debug");

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_MEASUREMENT_ID,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DB_URL,
};

const vapidKey =
  "BHRg-fs_brdp7fprCjUBvtmZRLrY6zoWKsUtEdjY7-arRSlfmYAHK7t75i5erAtNfo0xHl97avlchJqUWFPJt48";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const firestore_db = initializeFirestore(
  app,
  { experimentalAutoDetectLongPolling: true },
  "(default)"
);
const firebase_db = getDatabase(app);

let messaging: Messaging | null = null;

try {
  if (typeof window !== "undefined") {
    messaging = getMessaging(app);
  }
} catch (error) {
  console.error("Error initializing FCM:", error);
}

const getFCMToken = async (): Promise<string | null> => {
  if (!messaging) {
    console.warn("Firebase Messaging not available (likely server-side)");
    return null;
  }

  try {
    const token = await getToken(messaging, {
      vapidKey: vapidKey,
    });
    return token;
  } catch (error) {
    console.error("Error getting FCM token:", error);
    return null;
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const onMessageListener = (callback: (payload: any) => void) => {
  if (!messaging) {
    console.warn("Firebase Messaging not available");
    return () => {};
  }

  return onMessage(messaging, callback);
};

export { firestore_db,firebase_db, auth, messaging, getFCMToken, onMessageListener as onMessage };
