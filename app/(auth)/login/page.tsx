'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { isValidIranianMobile } from '@/lib/irPhone'
import { saveUser, getUser } from '@/lib/storage'
import type { StoredUser } from '@/lib/types'

type RandomUser = {
  results: Array<{
    name: { first: string; last: string }
    email: string
    picture: { large: string; medium: string; thumbnail: string }
  }>
}

export default function LoginPage() {
  const router = useRouter()
  const [phone, setPhone] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)

  // If already logged in, go to dashboard
  React.useEffect(() => {
    const u = getUser()
    if (u) router.replace('/dashboard')
  }, [router])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!isValidIranianMobile(phone)) {
      setError('شماره موبایل معتبر نیست. یکی از فرمت‌های 09xxxxxxxxx یا +989xxxxxxxxx یا 00989xxxxxxxxx را وارد کنید.')
      return
    }

    try {
      setLoading(true)
      const res = await fetch('https://randomuser.me/api/?results=1&nat=us', { method: 'GET' })
      if (!res.ok) throw new Error('خطا در دریافت اطلاعات کاربر')
      const data: RandomUser = await res.json()
      const userData = data.results[0]
      const user: StoredUser = {
        name: `${userData.name.first} ${userData.name.last}`,
        email: userData.email,
        picture: userData.picture.large,
        phone,
      }
      saveUser(user)
      router.push('/dashboard')
    } catch {
      setError('مشکلی پیش آمد. دوباره تلاش کنید.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="grid min-h-[70vh] place-items-center">
      <section className="card w-full max-w-md">
        <div className="card-body">
          <header className="mb-6 text-center">
            <h1 className="heading">ورود</h1>
            <p className="mt-1 muted">شماره موبایل ایران را وارد کنید</p>
          </header>

          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <Input
              id="phone"
              label="شماره موبایل"
              dir="ltr"
              inputMode="numeric"
              placeholder="09xxxxxxxxx یا +989xxxxxxxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              hint="فرمت‌های مجاز: 09xxxxxxxxx، +989xxxxxxxxx، 00989xxxxxxxxx"
              error={error ?? undefined}
              aria-required="true"
              autoComplete="tel"
            />
            <Button type="submit" loading={loading} disabled={loading}>
              ورود
            </Button>
          </form>

          <footer className="mt-6 text-center text-xs text-neutral-500">
            Demo فقط برای نمایش — هیچ پیامکی ارسال نمی‌شود.
            <p>Copyright (c) 2025 مهبد هستی</p>

          </footer>
        </div>
      </section>
    </main>
  )
}
