'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'
import styles from './AppNav.module.css'

interface AppNavProps {
  user: User | null
}

const bottomTabs = [
  { href: '/home',    label: 'Home',    icon: '🏠' },
  { href: '/run',     label: 'Run',     icon: '▶️' },
  { href: '/gear',    label: 'Gear',    icon: '🧥' },
  { href: '/journal', label: 'Journal', icon: '📓' },
  { href: '/history', label: 'History', icon: '📊' },
]

export default function AppNav({ user }: AppNavProps) {
  const pathname = usePathname()
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth')
  }

  const displayName = user?.user_metadata?.display_name
    ?? user?.email?.split('@')[0]
    ?? 'Runner'

  return (
    <>
      {/* Top nav */}
      <header className={styles.topNav}>
        <div className={styles.topNavInner}>
          <Link href="/home" className={styles.logo}>
            <span className={styles.logoIcon}>🏃</span>
            <span className={styles.logoText}>RunTrack</span>
          </Link>
          <div className={styles.topRight}>
            {user ? (
              <div className={styles.userMenu}>
                <span className={styles.avatar}>
                  {displayName.charAt(0).toUpperCase()}
                </span>
                <button className={styles.signOutBtn} onClick={handleSignOut}>
                  Sign out
                </button>
              </div>
            ) : (
              <Link href="/auth" className={styles.signInLink}>Sign in</Link>
            )}
          </div>
        </div>
      </header>

      {/* Bottom tab nav */}
      <nav className={styles.bottomNav} aria-label="Main navigation">
        {bottomTabs.map(tab => {
          const active = pathname === tab.href || pathname.startsWith(tab.href + '/')
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`${styles.tab}${active ? ` ${styles.tabActive}` : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              <span className={styles.tabIcon} aria-hidden="true">{tab.icon}</span>
              <span className={styles.tabLabel}>{tab.label}</span>
            </Link>
          )
        })}
      </nav>
    </>
  )
}
