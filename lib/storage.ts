'use client'

import type { StoredUser } from '@/lib/types'

const KEY = 'demo_user'

export function saveUser(user: StoredUser) {
  try {
    localStorage.setItem(KEY, JSON.stringify(user))
  } catch {}
}

export function getUser(): StoredUser | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as StoredUser) : null
  } catch {
    return null
  }
}

export function clearUser() {
  try {
    localStorage.removeItem(KEY)
  } catch {}
}

export function isLoggedIn() {
  return !!getUser()
}
