import { useState } from "react";
import { AuthContext } from "../lib/auth-context";
import { getToken, getUser, saveToken, saveUser, clearToken, clearUser } from "../lib/auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = getUser();
    if (getToken() && storedUser) return storedUser;
    clearToken(); clearUser();
    return null;
  });
  function signIn({ accessToken, user }) {
    const publicUser = { id: user.id, displayName: user.displayName };
    saveToken(accessToken); saveUser(publicUser); setUser(publicUser);
  }
  function signOut() { clearToken(); clearUser(); setUser(null); }
  return <AuthContext.Provider value={{ user, signIn, signOut }}>{children}</AuthContext.Provider>;
}
