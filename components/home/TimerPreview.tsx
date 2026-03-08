'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import styles from './TimerPreview.module.css'

const DEMO_START_OFFSET = (28 * 60 + 14) * 1000 // 28:14 ahead

export default function TimerPreview() {
  const [elapsed, setElapsed] = useState(28 * 60 + 14)
  const startRef = useState(() => Date.now() - DEMO_START_OFFSET)[0]

  useEffect(() => {
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startRef) / 1000))
    }, 1000)
    return () => clearInterval(id)
  }, [startRef])

  function fmt(secs: number) {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  return (
    <div className={styles.card}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.header}>
        <span className={styles.typePill}>⚡ Interval / Speed</span>
        <span className={styles.lapBadge}>Lap 4 of 8</span>
      </div>

      <div className={styles.timer} aria-label={`${fmt(elapsed)} elapsed`}>
        {fmt(elapsed)}
      </div>

      <div className={styles.statsRow}>
        <div className={styles.stat}>
          <span className={styles.statVal}>4.2 <span className={styles.unit}>mi</span></span>
          <span className={styles.statLabel}>Distance</span>
        </div>
        <span className={styles.dot} aria-hidden="true">·</span>
        <div className={styles.stat}>
          <span className={styles.statVal}>6:42</span>
          <span className={styles.statLabel}>Avg Pace</span>
        </div>
        <span className={styles.dot} aria-hidden="true">·</span>
        <div className={styles.stat}>
          <span className={styles.statVal}>1:58</span>
          <span className={styles.statLabel}>This Lap</span>
        </div>
      </div>

      <div className={styles.laps}>
        <div className={`${styles.lapRow} ${styles.fastest}`}>
          <span className={styles.lapNum}>Lap 3</span>
          <span className={styles.lapTime}>1:52</span>
          <span className={styles.lapSplit}>26:16 total</span>
          <span className={`${styles.lapTag} ${styles.tagFast}`}>Fastest</span>
        </div>
        <div className={styles.lapRow}>
          <span className={styles.lapNum}>Lap 2</span>
          <span className={styles.lapTime}>2:01</span>
          <span className={styles.lapSplit}>24:24 total</span>
          <span className={styles.lapTagBlank} />
        </div>
        <div className={styles.lapRow}>
          <span className={styles.lapNum}>Lap 1</span>
          <span className={styles.lapTime}>2:08</span>
          <span className={styles.lapSplit}>22:23 total</span>
          <span className={`${styles.lapTag} ${styles.tagSlow}`}>Slowest</span>
        </div>
      </div>

      <div className={styles.controls}>
        <Link href="/run" className={styles.btnLap}>◉ Lap</Link>
        <Link href="/run" className={styles.btnRun}>▶ Start Your Run</Link>
        <span className={styles.btnStop}>■ Stop</span>
      </div>
    </div>
  )
}
