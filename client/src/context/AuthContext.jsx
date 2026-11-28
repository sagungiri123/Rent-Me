import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, getStoredToken, setStoredToken } from "../lib/api";

const AuthContext = createContext(null);

function extractSavedIds(user) {
  const ids = new Set();
  if (!user?.savedListings) return ids;
  for (const item of user.savedListings) {
    if (typeof item === "string") {
      ids.add(item);
    } else if (item && typeof item === "object" && "_id" in item) {
      ids.add(item._id);
    }
  }
  return ids;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState(new Set());

  const refreshUser = useCallback(async () => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setSavedIds(new Set());
      setLoading(false);
      return;
    }
    try {
      const me = await api.getMe();
      setUser(me);
      setSavedIds(extractSavedIds(me));
    } catch {
      setStoredToken(null);
      setUser(null);
      setSavedIds(new Set());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const login = useCallback(async (email, password) => {
    const { user: loggedInUser, token } = await api.login({ email, password });
    setStoredToken(token);
    setUser(loggedInUser);
    setSavedIds(extractSavedIds(loggedInUser));
    return loggedInUser;
  }, []);

  const register = useCallback(async (payload) => {
    const { user: createdUser, token } = await api.register(payload);
    setStoredToken(token);
    setUser(createdUser);
    setSavedIds(extractSavedIds(createdUser));
    return createdUser;
  }, []);

  const logout = useCallback(() => {
    setStoredToken(null);
    setUser(null);
    setSavedIds(new Set());
  }, []);

  const toggleSave = useCallback(async (listingId) => {
    const saved = await api.toggleSaveListing(listingId);
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (saved) {
        next.add(listingId);
      } else {
        next.delete(listingId);
      }
      return next;
    });
    return saved;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        savedIds,
        login,
        register,
        logout,
        refreshUser,
        toggleSave,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
