'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useUserStore } from '../store/useUserStore'
import { toast } from 'sonner'


export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { setUser, clearUser, isAuthenticated } = useUserStore()
  const router = useRouter()

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search)
    const urlToken = searchParams.get('token')
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'

    if (urlToken) {
      // 1. Clean token from URL query parameters immediately to keep history clean
      searchParams.delete('token')
      const newQuery = searchParams.toString()
      const cleanPath = window.location.pathname + (newQuery ? `?${newQuery}` : '')
      window.history.replaceState(null, '', cleanPath)

      // 2. Fetch user profile from backend immediately using the session cookie set by the callback redirect
      fetch(`${baseUrl}/api/v1/me`, {
        method: 'GET',
        // Include credentials (cookies) in cross-origin requests
        credentials: 'include'
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error('Unauthorized')
          }
          return res.json()
        })
        .then((user) => {
          // Set user in Zustand store
          setUser(user)
          toast.success('Successfully logged in! Welcome back.')
          // Redirect to dashboard immediately on successful login
          router.push('/dashboard')
        })
        .catch((err) => {
          console.error('Initial login validation failed:', err)
          toast.error('Authentication failed. Please try again.')
          clearUser()
        })
    } else if (isAuthenticated) {
      // 3. Silently verify session status on mount if already authenticated in store
      fetch(`${baseUrl}/api/v1/me`, {
        method: 'GET',
        credentials: 'include'
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error('Session expired')
          }
          return res.json()
        })
        .then((user) => {
          setUser(user)
        })
        .catch((err) => {
          console.warn('Silent session validation failed:', err)
          clearUser()
        })
    }
  }, [setUser, clearUser, isAuthenticated])

  return <>{children}</>
}
