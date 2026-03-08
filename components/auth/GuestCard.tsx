'use client'

import { useRouter } from 'next/navigation'
import styles from './GuestCard.module.css'

export default function GuestCard() {
  const router = useRouter()

  function continueAsGuest() {
    // Mark guest mode in sessionStorage so the app knows not to require auth
    sessionStorage.setItem('runtrack_guest', 'true')
    router.push('/home')
  }

  return (
    <div className={styles.card}>
      <div className={styles.inner}>
        <div className={styles.icon} aria-hidden="true">👟</div>
        <div className={styles.text}>
          <div className={styles.title}>Just want to run?</div>
          <div className={styles.sub}>
            Continue as a guest — <strong>no account needed</strong> to start tracking.
            Your runs save locally on this device.
          </div>
        </div>
      </div>
      <button className={styles.btn} onClick={continueAsGuest}>
        Continue as Guest →
      </button>
    </div>
  )
}
