import { auth, firestore_db } from "@/lib/firebase";
import { useUserStore } from "@/stores/userStore";
import { UserRole } from "@/types";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  signInAnonymously,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
} from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { FirebaseError } from "firebase/app";
import { ChangeEvent, useState } from "react";
import { toast } from "sonner";
import { User } from "@/interfaces";
import { useRouter } from "@/i18n/navigation";

// Define user data type for Firestore
interface FormData {
  full_name: string;
  email: string;
  role: UserRole;
  password: string;
  c_password: string;
}

// Define return type for the hook
interface UseUserReturn {
  isLoading: boolean;
  authMode: AUTHMODE;
  formData: FormData;
  handleFormData: (event: ChangeEvent<HTMLInputElement>) => void;
  onLoginUser: () => Promise<void>;
  onRegisterUser: () => Promise<void>;
  onGoogleLogin: (mode: AUTHMODE) => Promise<void>;
  onGuestLogin: () => void;
  handleForgotPassword: () => Promise<void>;
  getUser: (userId: string) => Promise<FormData | null>;
  fetchAllUsers: () => Promise<User[] | null>;
  logout: () => Promise<void>;
  resetForm: () => void;
  updateProfile: (userId: string, profileData: Partial<User>) => Promise<void>;
  changePassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<void>;
}

export type AUTHMODE = "basic_login" | "google_signin" | "google_signup" | "basic_signup" | "guest" | "logout" | "none";

const useUser = (): UseUserReturn => {
  const { setUser, resetUser } = useUserStore();
  const [authMode, setAuthMode] = useState<AUTHMODE>("none");

  const navigate = useRouter();

  const [formData, setFormData] = useState<FormData>({
    full_name: "",
    email: "",
    role: "Admin",
    password: "",
    c_password: "",
  });
  const [isLoading, setLoading] = useState(false);

  const handleFormData = (event: ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    const value = event.target.value;
    const name = event.target.name;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFirebaseError = (error: unknown, defaultMessage: string) => {
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case "auth/invalid-credential":
          return "Invalid email or password.";
        case "auth/email-already-in-use":
          return "Email is already registered.";
        case "auth/weak-password":
          return "Password is too weak.";
        case "auth/network-request-failed":
          return "Poor internet connectivity";
        default:
          return defaultMessage;
      }
    }
    return defaultMessage;
  };

  const onLoginUser = async () => {
    if (!formData.email || !formData.password) {
      toast.error("Please provide a valid email and password.");
      return;
    }

    setLoading(true);
    setAuthMode("basic_login");
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password!
      );

      if (!auth.currentUser) throw new Error("User not authenticated");

      const uid = userCredential.user.uid;

      const access_token = await userCredential.user.getIdToken();

      console.log({ access_token });

      const userData = await getUser(uid);

      if (userData) {
        setUser({ ...userData, uid: uid });
        toast.success("Login successful.");
        navigate.push("/dashboard");
      } else {
        toast.error("User data not found.");
      }
    } catch (error) {
      const message = handleFirebaseError(error, "Failed to login.");
      toast.error(message);
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  const onRegisterUser = async () => {
    if (
      !formData.full_name ||
      !formData.email ||
      !formData.password ||
      !formData.role
    ) {
      toast.error("Please provide all required fields.");
      return;
    }

    if (formData.password !== formData.c_password) {
      toast.error("Please provide valid password");
      return;
    }

    setLoading(true);
    setAuthMode("basic_signup");
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      if (!auth.currentUser) throw new Error("User not authenticated");

      const userData = {
        uid: userCredential.user.uid,
        full_name: formData.full_name,
        role: formData.role,
        email: formData.email,
      };

      await setDoc(
        doc(firestore_db, "users", userCredential.user.uid),
        userData
      );

      setUser(userData);
      toast.success("Registration successful.");
      navigate.push("/dashboard");
    } catch (error) {
      const message = handleFirebaseError(error, "Failed to register.");
      toast.error(message);
      console.error("Registration error:", error);
    } finally {
      setLoading(false);
    }
  };

  const onGoogleLogin = async (mode: AUTHMODE) => {
    setLoading(true);
    try {
      setAuthMode(mode);
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);

      if (!auth.currentUser) throw new Error("User not authenticated");

      const uid = userCredential.user.uid;
      let userData = await getUser(uid);

      // If user doesn't exist in Firestore, create their profile
      if (!userData) {
        const newUserData = {
          uid: uid,
          full_name: userCredential.user.displayName || "User",
          role: "Admin" as UserRole,
          email: userCredential.user.email || "",
        };

        await setDoc(doc(firestore_db, "users", uid), newUserData);
        userData = { ...newUserData, password: "", c_password: "" };
      }

      setUser({ ...userData, uid: uid });
      navigate.push("/dashboard");
      toast.success("Google login successful.");
    } catch (error) {
      const message = handleFirebaseError(
        error,
        "Failed to login with Google."
      );
      toast.error(message);
      console.error("Google login error:", error);
    } finally {
      setLoading(false);
    }
  };

  const onGuestLogin = async () => {
    try {
      setLoading(true);
      setAuthMode("guest");
      const guest = await signInAnonymously(auth);
      const user = guest.user;

      const guestUser: User = {
        uid: user.uid,
        full_name: "Guest User",
        role: "Guest",
        email: user.email || "guest@projectx.com",
      };
      setUser(guestUser);
      navigate.push("/dashboard");
      toast.success("Logged in as guest.");
    } catch (error) {
      const message = handleFirebaseError(
        error,
        "Failed to login with Google."
      );
      toast.error(message);
      console.error("Google login error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!formData.email) {
      toast.error("Please enter your email address first.");
      return;
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, formData.email);
      toast.success("Password reset email sent. Check your inbox.");
    } catch (error) {
      const message = handleFirebaseError(
        error,
        "Failed to send password reset email."
      );
      toast.error(message);
      console.error("Password reset error:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      full_name: "",
      email: "",
      role: "Admin",
      password: "",
      c_password: "",
    });
  };

  const logout = async () => {
    try {
      setLoading(true);
      setAuthMode("logout");
      await signOut(auth);
      resetUser();
      resetForm();
      navigate.push("/");
    } catch (error) {
      const message = handleFirebaseError(error, "Failed to logout.");
      toast.error(message);
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getUser = async (userId: string): Promise<FormData | null> => {
    try {
      const docRef = doc(firestore_db, "users", userId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data() as FormData;
      }
      console.log("No such document!");
      return null;
    } catch (error) {
      console.error("Error fetching user:", error);
      return null;
    }
  };

  async function fetchAllUsers(): Promise<User[]> {
    const usersRef = collection(firestore_db, "users");
    const snapshot = await getDocs(usersRef);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as User));
  }

  const updateProfile = async (
    userId: string,
    profileData: Partial<User>
  ): Promise<void> => {
    try {
      const userRef = doc(firestore_db, "users", userId);
      const updateData = {
        ...profileData,
        updated_at: new Date().toISOString(),
      };
      await updateDoc(userRef, updateData);
    } catch (error) {
      console.error("Error updating profile:", error);
      throw error;
    }
  };

  const changePassword = async (
    currentPassword: string,
    newPassword: string
  ): Promise<void> => {
    try {
      const user = auth.currentUser;
      if (!user || !user.email) {
        throw new Error("No authenticated user found");
      }

      // Re-authenticate user with current password
      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword
      );
      await reauthenticateWithCredential(user, credential);

      // Update password
      await updatePassword(user, newPassword);
    } catch (error) {
      console.error("Error changing password:", error);
      if (error instanceof FirebaseError) {
        if (error.code === "auth/wrong-password") {
          throw new Error("Current password is incorrect");
        } else if (error.code === "auth/weak-password") {
          throw new Error("New password is too weak");
        }
      }
      throw error;
    }
  };

  return {
    isLoading,
    formData,
    authMode,
    handleFormData,
    onLoginUser,
    onRegisterUser,
    onGoogleLogin,
    onGuestLogin,
    handleForgotPassword,
    getUser,
    fetchAllUsers,
    logout,
    resetForm,
    updateProfile,
    changePassword,
  };
};

export default useUser;
