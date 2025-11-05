"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { auth } from "@/lib/firebase";
import { useUserStore } from "@/stores/userStore";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";

export default function AppProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setUser } = useUserStore();

  const pathName = usePathname();
  const navigate = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User is signed in
        try {
          const userData = await getUserData(user.uid);
          if (userData) {
            setUser({ ...userData, uid: user.uid });
          } else {
            // Create user data if it doesn't exist (for OAuth users)
            const newUserData = {
              uid: user.uid,
              full_name: user.displayName || "User",
              role: "Admin" as const,
              email: user.email || "",
            };
            setUser(newUserData);
          }
          
          // Redirect to dashboard if on home page
          if (pathName === "/") {
            navigate.push("/dashboard");
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        // User is signed out
        setUser(null);
        // Redirect to home if on protected pages
        if (pathName.startsWith("/dashboard")) {
          navigate.push("/");
        }
      }
    });
    return unsubscribe;
  }, [pathName, navigate, setUser]);

  const getUserData = async (uid: string) => {
    try {
      const { doc, getDoc } = await import("firebase/firestore");
      const { firestore_db } = await import("@/lib/firebase");
      
      const docRef = doc(firestore_db, "users", uid);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return docSnap.data();
      }
      return null;
    } catch (error) {
      console.error("Error getting user data:", error);
      return null;
    }
  };

  return <>{children}</>;
}
