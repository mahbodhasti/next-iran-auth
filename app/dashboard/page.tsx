'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { getUser, clearUser } from '@/lib/storage'
import type { StoredUser } from '@/lib/types'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = React.useState<StoredUser | null>(null)

  React.useEffect(() => {
    const u = getUser()
    if (!u) {
      router.replace('/login')
    } else {
      setUser(u)
    }
  }, [router])

  function logout() {
    clearUser()
    router.replace('/login')
  }

  if (!user) return null

  return (
    <main className="space-y-6">
      <header className="card">
        <div className="card-body flex items-center gap-4">
          <div className="relative h-14 w-14 overflow-hidden rounded-full border border-neutral-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={user.picture} alt={user.name} className="h-full w-full object-cover" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">سلام، {user.name} 👋</h1>
            <p className="muted">{user.email}</p>
          </div>
          <div className="ms-auto">
            <Button onClick={logout} aria-label="خروج">
              خروج
            </Button>
          </div>
        </div>
      </header>

      <section className="card">
        <div className="card-body">
          <h2 className="text-lg font-medium">داشبورد</h2>
          <p className="mt-2 text-sm text-neutral-600">
            ورود موفق بود. این صفحه فقط برای نمایش کاربر ذخیره‌شده در <code>localStorage</code> است.
          </p>
        </div>
      </section>
      <footer className="mt-6 text-center text-xs text-neutral-500">
            
            <p>Copyright (c) 2025 مهبد هستی</p>

          </footer>
    </main>
  )
}
