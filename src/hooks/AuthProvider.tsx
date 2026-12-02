'use client'

import { invoiceApi } from "@/lib/invoiceApiCall";
import { usePathname } from "next/navigation";
import React, { createContext, useContext, useEffect, useState } from "react";

type User = { id: string; email: string; name: string };


type AuthContextType = {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>
}




const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const pathname = usePathname()

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        const { data, status } = await invoiceApi.getCurrentUser({ signal: controller.signal })
        if (controller.signal.aborted) return;

        setUser(status === 200 && data.success ? data.user : null)

      } catch {
        if (controller.signal.aborted) return;
        setUser(null);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })()

    return () => controller.abort()

  }, [pathname])


  async function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ loading, user, logout }}>
      {children}
    </AuthContext.Provider>
  )

}


export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

