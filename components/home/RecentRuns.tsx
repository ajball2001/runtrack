'use client'

import Link from 'next/link'
import styles from './RecentRuns.module.css'

interface Run {
  id: number
  type: string
  date: string
  duration: number
  distance?: number
  unit?: string
  pace?: string
  journal_entries?: { feel?: string }[]
}

interface Props {
  runs: Run[]
  runTypeIcons: Record<string, string>
  formatDuration: (s: number) => string
  isGuest: boolean
}

function relativeDate(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const diff = Math.floor((now.getTime() - d.getTime()) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function RecentRuns({ runs, runTypeIcons, formatDuration, isGuest }: Props) {
  if (isGuest || runs.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>🏃</div>
        <p className={styles.emptyText}>
          {isGuest
            ? 'Sign in to see your run history here.'
            : "You haven't logged any runs yet."}
        </p>
        <Link href="/run" className={styles.emptyBtn}>
          Start your first run
        </Link>
      </div>
    )
  }

  return (
    <div className={styles.feed}>
      {runs.map(run => {
        const icon = runTypeIcons[run.type] ?? '🏃'
        const feel = run.journal_entries?.[0]?.feel
        return (
          <Link key={run.id} href={`/history?run=${run.id}`} className={styles.item}>
            <div className={styles.icon}>{icon}</div>
            <div className={styles.main}>
              <div className={styles.title}>{run.type}</div>
              <div className={styles.meta}>
                {relativeDate(run.date)}
                {run.distance ? ` · ${run.distance} ${run.unit ?? 'mi'}` : ''}
                {run.pace ? ` · ${run.pace} pace` : ''}
              </div>
            </div>
            <div className={styles.right}>
              <div className={styles.time}>{formatDuration(run.duration)}</div>
              {feel && <div className={styles.feel}>{feel}</div>}
            </div>
          </Link>
        )
      })}
      <Link href="/history" className={styles.viewAll}>
        View all runs →
      </Link>
    </div>
  )
}
