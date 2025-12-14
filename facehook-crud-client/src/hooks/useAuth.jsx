import { useContext, useDebugValue } from "react";
import { AuthContext } from "../context";

export const useAuth = () => {
  const { auth } = useContext(AuthContext);

  useDebugValue(auth, (auth) => {
    auth?.user ? "User Loged In" : "User Loged Out";
  });

  return useContext(AuthContext);
};
