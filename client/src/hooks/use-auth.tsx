import { createContext, useContext, ReactNode } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { User, InsertUser } from "@shared/schema";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

/* ================= TYPES ================= */

interface AuthContextType {
  user: User | null | undefined;
  isLoading: boolean;
  error: Error | null;

  login: UseMutationResult<User, Error, InsertUser, unknown>;
  register: UseMutationResult<User, Error, InsertUser, unknown>;
  logout: UseMutationResult<void, Error, void, unknown>;
}

/* ================= CONTEXT ================= */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/* ================= PROVIDER ================= */

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  /* ---------- CURRENT USER ---------- */
  const {
    data: user,
    isLoading,
    error,
  } = useQuery<User | null>({
    queryKey: [api.auth.me.path],
    queryFn: async () => {
      const res = await fetch(api.auth.me.path, {
        credentials: "include", // 🔑 REQUIRED for session auth
      });

      if (res.status === 401) return null;
      if (!res.ok) throw new Error("Failed to fetch user");

      return res.json();
    },
    retry: false,
  });

  /* ---------- LOGIN ---------- */
  const login = useMutation<User, Error, InsertUser>({
    mutationFn: async (credentials) => {
      const res = await fetch(api.auth.login.path, {
        method: api.auth.login.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include", // 🔑 REQUIRED
        body: JSON.stringify(credentials),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Login failed");
      }

      return res.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData([api.auth.me.path], data);
      setLocation("/");
    },
    onError: (err) => {
      toast({
        title: "Login failed",
        description: err.message,
        variant: "destructive",
      });
    },
  });

  /* ---------- REGISTER ---------- */
  const register = useMutation<User, Error, InsertUser>({
    mutationFn: async (credentials) => {
      const res = await fetch(api.auth.register.path, {
        method: api.auth.register.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include", // 🔑 REQUIRED
        body: JSON.stringify(credentials),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Registration failed");
      }

      return res.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData([api.auth.me.path], data);
      setLocation("/");
    },
    onError: (err) => {
      toast({
        title: "Registration failed",
        description: err.message,
        variant: "destructive",
      });
    },
  });

  /* ---------- LOGOUT ---------- */
  const logout = useMutation<void, Error>({
    mutationFn: async () => {
      await fetch(api.auth.logout.path, {
        method: api.auth.logout.method,
        credentials: "include",
      });
    },
    onSuccess: () => {
      queryClient.setQueryData([api.auth.me.path], null);
      setLocation("/auth");
    },
  });

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        error: error as Error | null,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/* ================= HOOK ================= */

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
