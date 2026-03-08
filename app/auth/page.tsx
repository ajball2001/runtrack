import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import AuthCard from '@/components/auth/AuthCard'
import styles from './page.module.css'

export const metadata = {
  title: 'Sign In – RunTrack',
}

export default async function AuthPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) redirect('/home')

  return (
    <main className={styles.main}>
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.blob1} />
        <div className={styles.blob2} />
      </div>
      <div className={styles.logoWrap}>
        <span className={styles.logoIcon}>🏃</span>
        <span className={styles.logoText}>RunTrack</span>
      </div>
      <AuthCard />
    </main>
  )
}
