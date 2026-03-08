import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import TimerPreview from '@/components/home/TimerPreview'
import RecentRuns from '@/components/home/RecentRuns'
import styles from './page.module.css'

export const metadata = { title: 'Home – RunTrack' }

function formatDuration(seconds: number) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function getWeekStart() {
  const d = new Date()
  d.setDate(d.getDate() - d.getDay())
  d.setHours(0, 0, 0, 0)
  return d.toISOString()
}

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let recentRuns: any[] = []
  let weeklyMiles = 0
  let weeklyRuns = 0
  let streak = 0
  let displayName = 'Runner'

  if (user) {
    displayName = user.user_metadata?.display_name ?? user.email?.split('@')[0] ?? 'Runner'

    const { data: recentRaw } = await supabase
      .from('runs')
      .select('id, type, date, duration, distance, unit, pace, journal_entries(feel)')
      .eq('user_id', user.id)
      .eq('deleted', false)
      .order('date', { ascending: false })
      .limit(5)

    const { data: weeklyRaw } = await supabase
      .from('runs')
      .select('distance, unit, date')
      .eq('user_id', user.id)
      .eq('deleted', false)
      .gte('date', getWeekStart())

    type WeeklyRow = { distance: number | null; unit: string; date: string }
    type DateRow = { date: string }

    recentRuns = (recentRaw ?? []) as any[]
    const weekly = (weeklyRaw ?? []) as WeeklyRow[]
    weeklyRuns = weekly.length
    weeklyMiles = weekly.reduce((sum, r) => {
      const d = r.distance ?? 0
      return sum + (r.unit === 'km' ? d * 0.621371 : d)
    }, 0)

    // Simple streak: count consecutive days with runs up to today
    const { data: allDatesRaw } = await supabase
      .from('runs')
      .select('date')
      .eq('user_id', user.id)
      .eq('deleted', false)
      .order('date', { ascending: false })

    const allDates = (allDatesRaw ?? []) as DateRow[]
    if (allDates.length > 0) {
      const days = new Set(allDates.map(r => r.date.slice(0, 10)))
      let check = new Date()
      while (days.has(check.toISOString().slice(0, 10))) {
        streak++
        check.setDate(check.getDate() - 1)
      }
    }
  }

  const runTypeIcons: Record<string, string> = {
    'Easy Run': '🌿', 'Long Run': '🏔️', 'Tempo Run': '🎯',
    'Interval Run': '⚡', 'Hill Run': '⛰️', 'Race': '🏁',
    'Trail Run': '🌲', 'Recovery Run': '💤', 'Walk/Run': '🚶', 'Custom': '✏️',
  }

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.eyebrow}>
          <span className={styles.liveDot} aria-hidden="true" />
          Your Running Companion
        </div>
        <h1 className={styles.heroTitle}>
          Run smarter,<br /><em>not just harder.</em>
        </h1>
        {user ? (
          <p className={styles.heroSub}>
            Welcome back, <strong>{displayName}</strong>. Ready to go?
          </p>
        ) : (
          <p className={styles.heroSub}>
            Timer, lap tracking, weather-matched outfit advice, and a journal that actually helps you improve.
          </p>
        )}
        <div className={styles.heroCta}>
          <Link href="/run" className={styles.btnPrimary}>
            ▶&nbsp; Start a Run
          </Link>
          <Link href="/log" className={styles.btnSecondary}>
            📋&nbsp; Log Past Run
          </Link>
        </div>
      </section>

      {/* Live timer preview */}
      <div className={styles.timerWrap}>
        <TimerPreview />
      </div>

      <div className={styles.divider} />

      {/* Weekly stats */}
      <section className={styles.section}>
        <div className={styles.sectionLabel}>Your Week</div>
        <div className={styles.sectionTitle}>Progress at a glance</div>
        <div className={styles.statsStrip}>
          <div className={styles.statCard}>
            <div className={styles.statVal}>
              {weeklyMiles.toFixed(1)}
              <span className={styles.statUnit}> mi</span>
            </div>
            <div className={styles.statLabel}>This Week</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statVal}>{weeklyRuns}</div>
            <div className={styles.statLabel}>Runs</div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.statVal} ${streak > 0 ? styles.statAccent : ''}`}>
              {streak > 0 ? `🔥 ${streak}` : '—'}
            </div>
            <div className={styles.statLabel}>Day Streak</div>
          </div>
        </div>

        {/* Recent runs */}
        <div className={styles.sectionLabel} style={{ marginTop: '28px' }}>Recent Runs</div>
        <RecentRuns
          runs={recentRuns}
          runTypeIcons={runTypeIcons}
          formatDuration={formatDuration}
          isGuest={!user}
        />
      </section>

      <div className={styles.divider} />

      {/* Quick links to gear */}
      <section className={styles.section}>
        <div className={styles.sectionLabel}>Before You Run</div>
        <div className={styles.sectionTitle}>Check today&apos;s conditions</div>
        <p className={styles.sectionBody}>
          Get weather-matched clothing recommendations before you head out.
        </p>
        <Link href="/gear" className={styles.btnOutline}>
          🧥&nbsp; View Gear Recommendations
        </Link>
      </section>
    </div>
  )
}
