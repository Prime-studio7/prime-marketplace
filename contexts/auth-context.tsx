"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { SessionUser } from "@/lib/auth";

interface AuthContextType {
  user: SessionUser | null;
  loading: boolean;
  login: (token: string, user: SessionUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session from cookie or localStorage
    const token = localStorage.getItem("fenix_session");
    if (token) {
      try {
        const userData = JSON.parse(localStorage.getItem("fenix_user") || "null");
        if (userData) {
          setUser(userData);
        }
      } catch {
        // ignore parse errors
      }
    }
    setLoading(false);
  }, []);

  const login = (token: string, userData: SessionUser) => {
    localStorage.setItem("fenix_session", token);
    localStorage.setItem("fenix_user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("fenix_session");
    localStorage.removeItem("fenix_user");
    setUser(null);
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useSession must be used within AuthProvider");
  return ctx;
}
