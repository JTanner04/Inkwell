const TOKEN_KEY = "inkwell_access_token";
const USER_KEY = "inkwell_user";

export const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export const saveUser = (user) => localStorage.setItem(USER_KEY, JSON.stringify(user));
export const getUser = () => {
  const raw = localStorage.getItem(USER_KEY);
  try {
    const user = raw ? JSON.parse(raw) : null;
    return user && typeof user.id === "string" && typeof user.displayName === "string"
      ? { id: user.id, displayName: user.displayName } : null;
  } catch { return null; }
};
export const clearUser = () => localStorage.removeItem(USER_KEY);
