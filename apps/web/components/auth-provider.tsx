'use client'

import React, { useEffect } from 'react'
import { useUserStore } from '../store/useUserStore'
import { toast } from 'sonner'


export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { setUser, clearUser, isAuthenticated } = useUserStore()

  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'

    // Always validate the session via the HttpOnly cookie.
    // After OAuth callback, the backend sets the cookie and redirects to /dashboard.
    // The /me endpoint will succeed if the cookie is valid.
    fetch(`${baseUrl}/api/v1/me`, {
      method: 'GET',
      credentials: 'include'
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Unauthorized')
        }
        return res.json()
      })
      .then((user) => {
        const wasAuthenticated = isAuthenticated
        setUser(user)
        if (!wasAuthenticated) {
          toast.success('Successfully logged in! Welcome back.')
        }
      })
      .catch((err) => {
        console.warn('Session validation failed:', err)
        clearUser()
      })
  }, [setUser, clearUser, isAuthenticated])

  return <>{children}</>
}
