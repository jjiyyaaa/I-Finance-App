import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { resolveRoleFromEmail, type UserRole } from "../lib/roles";
const STORAGE_KEY = "ifinance_session_email";

type AuthValue = {
  email: string | null;
  role: UserRole;
  login: (email: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const login = async (emailInput: string) => {
    try {
      // Bypassing Firebase Authentication so nasabah can easily check
      setEmail(emailInput); 
      localStorage.setItem(STORAGE_KEY, emailInput);
      
      console.log("Login Masuk (No Password):", emailInput);
    } catch (error) {
      console.error("Login Gagal: ", error);
      alert("Terjadi kesalahan!");
    }
  };

  const logout = useCallback(() => {
    setEmail(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const role = useMemo(() => resolveRoleFromEmail(email), [email]);

  const value = useMemo(
    () => ({
      email,
      role,
      login,
      logout,
    }),
    [email, role, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus di dalam AuthProvider");
  return ctx;
}
