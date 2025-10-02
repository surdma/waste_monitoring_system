"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { User } from "@/interfaces";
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
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      const uid = user?.uid;
      if (pathName === "/" && uid) {
        // navigate.push("/dashboard");
        // const userData: User = {
        //   uid: user.uid,
        //   role: "Admin",
        //   email: user.email!,
        //   full_name: user.displayName || "Admin",

        // };
        // setUser(userData);
      }
      //
    });
    return unsubscribe;
  }, []);

  return <>{children}</>;
}
