importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
);

// firebase.initializeApp({
//   apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
//   authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
//   projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
//   storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
//   appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
// });

firebase.initializeApp({
  apiKey: "AIzaSyBre0u4WuqQJyiKyEmDepHbBCSsVRRT5tY",
  authDomain: "projectx-370c2.firebaseapp.com",
  projectId: "projectx-370c2",
  storageBucket: "projectx-370c2.firebasestorage.app",
  messagingSenderId: "863336927980",
  appId: "1:863336927980:web:db650b20ec3966cd594bc9",
  measurementId: "G-3VKTV5NPM5",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log(
    "[firebase-messaging-sw.js] Received background message ",
    payload
  );
  const notificationTitle = payload.notification.title || "New Message";
  const notificationOptions = {
    body: payload.notification?.body || "You have a new notification",
    icon: payload.notification?.icon || "/alert-icon.png",
  };

  const notification = self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
  notification.onclick = () => {
    window.focus();
    notification.close();
  };
});
