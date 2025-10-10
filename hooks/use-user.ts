import { auth, firestore_db } from "@/lib/firebase";
import { useUserStore } from "@/stores/userStore";
import { UserRole } from "@/types";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { collection, doc, getDoc, getDocs, setDoc } from "firebase/firestore";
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
  formData: FormData;
  handleFormData: (event: ChangeEvent<HTMLInputElement>) => void;
  onLoginUser: () => Promise<void>;
  onRegisterUser: () => Promise<void>;
  getUser: (userId: string) => Promise<FormData | null>;
  fetchAllUsers: () => Promise<User[] | null>;
  logout: () => Promise<void>;
}

const useUser = (): UseUserReturn => {
  const { setUser, resetUser } = useUserStore();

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
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password!
      );

      if (!auth.currentUser) throw new Error("User not authenticated");

      const uid = userCredential.user.uid;

      const access_token = await userCredential.user.getIdToken()

      console.log({access_token})

      const userData = await getUser(uid);

      if (userData) {
        setUser({ ...userData, uid: uid });
        toast.success("Login successful.");
        // navigate.push("/dashboard");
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

      await setDoc(doc(firestore_db, "users", userCredential.user.uid), userData);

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

  const logout = async () => {
    try {
      setLoading(true);
      await signOut(auth);
      resetUser();
      navigate.push("/");
    } catch (error) {
      const message = handleFirebaseError(error, "Failed to register.");
      toast.error(message);
      console.error("Registration error:", error);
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

  return {
    isLoading,
    formData,
    handleFormData,
    onLoginUser,
    onRegisterUser,
    getUser,
    fetchAllUsers,
    logout,
  };
};

export default useUser;
