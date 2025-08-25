import { UserRole } from "@/types";
import { useState } from "react";

const useUser = () => {
  const [userRole, setUserRole] = useState<UserRole>("Admin");

  return { userRole, setUserRole };
};

export default useUser;
