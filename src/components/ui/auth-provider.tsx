"use client"

import type React from "react"

import { createContext, useEffect, useState } from "react"
import { onAuthStateChanged, type User } from "firebase/auth"
import { auth } from "../../lib/firebase"
import { getUserRole } from "../../lib/firebase/firestore"
import { LoadingSkeleton } from "../ui/skeleton"

type UserWithRole = User & { role?: string }

interface AuthContextType {
  user: UserWithRole | null
  loading: boolean
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserWithRole | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const role = await getUserRole(firebaseUser.uid)
          const userWithRole = { ...firebaseUser, role }
          setUser(userWithRole)
        } catch (error) {
          console.error("Error fetching user role:", error)
          setUser(firebaseUser)
        }
      } else {
        setUser(null)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="space-y-4 w-full max-w-md">
          <LoadingSkeleton/>
          <LoadingSkeleton/>
          <LoadingSkeleton/>
        </div>
      </div>
    )
  }

  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>
}
