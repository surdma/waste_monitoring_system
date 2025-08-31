import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import {
  getMessaging,
  getToken,
  Messaging,
  onMessage,
} from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBre0u4WuqQJyiKyEmDepHbBCSsVRRT5tY",
  authDomain: "projectx-370c2.firebaseapp.com",
  projectId: "projectx-370c2",
  storageBucket: "projectx-370c2.firebasestorage.app",
  messagingSenderId: "863336927980",
  appId: "1:863336927980:web:db650b20ec3966cd594bc9",
  measurementId: "G-3VKTV5NPM5",
};

const vapidKey =
  "BHRg-fs_brdp7fprCjUBvtmZRLrY6zoWKsUtEdjY7-arRSlfmYAHK7t75i5erAtNfo0xHl97avlchJqUWFPJt48";


const app = initializeApp(firebaseConfig);
let messaging: Messaging | null = null;

if (typeof window !== "undefined") {
  messaging = getMessaging(app);
}

const getFCMToken = async (): Promise<string | null> => {
  if (!messaging) {
    console.warn("Firebase Messaging not available (likely server-side)");
    return null;
  }
  
  try {
    const token = await getToken(messaging, { 
      vapidKey: vapidKey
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

export { messaging, getFCMToken, onMessageListener as onMessage };