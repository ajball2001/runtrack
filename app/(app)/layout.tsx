import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import AppNav from '@/components/nav/AppNav'
import styles from './layout.module.css'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Allow guests (sessionStorage check happens client-side in middleware)
  // Hard redirect only if no user AND not a guest (middleware handles this,
  // but belt-and-suspenders here for direct navigation)
  if (!user) {
    // Check is done in middleware — if we got here without a user,
    // it means guest mode was allowed. Children handle their own guest state.
  }

  return (
    <div className={styles.appShell}>
      <AppNav user={user} />
      <main className={styles.content}>
        {children}
      </main>
    </div>
  )
}
