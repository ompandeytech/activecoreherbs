import React, { createContext, useContext, useState } from 'react'

const ProfileContext = createContext(null)
const PROFILE_KEY = 'activeCoreDemoProfile'

const readProfile = () => {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null')
  } catch {
    return null
  }
}

export const useProfile = () => {
  const context = useContext(ProfileContext)
  if (!context) throw new Error('useProfile must be used within ProfileProvider')
  return context
}

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState(readProfile)

  const saveProfile = (details) => {
    const nextProfile = { ...details, userId: details.userId || `ACH-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}` }
    localStorage.setItem(PROFILE_KEY, JSON.stringify(nextProfile))
    setProfile(nextProfile)
    return nextProfile
  }

  const logout = () => {
    localStorage.removeItem(PROFILE_KEY)
    setProfile(null)
  }

  return <ProfileContext.Provider value={{ profile, saveProfile, logout }}>{children}</ProfileContext.Provider>
}
