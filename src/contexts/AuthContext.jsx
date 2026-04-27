import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => localStorage.getItem("nexus_user") || null);

  const login  = (u) => { setUser(u); localStorage.setItem("nexus_user", u); };
  const logout = ()  => { setUser(null); localStorage.removeItem("nexus_user"); };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
