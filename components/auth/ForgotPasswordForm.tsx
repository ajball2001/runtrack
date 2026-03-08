'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import styles from './Forms.module.css'

interface Props {
  onBack: () => void
  onAlert: (alert: { type: 'error' | 'success'; message: string } | null) => void
}

export default function ForgotPasswordForm({ onBack, onAlert }: Props) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onAlert(null)

    if (!email || !email.includes('@')) {
      onAlert({ type: 'error', message: '⚠️ Please enter a valid email address.' })
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`,
    })
    setLoading(false)

    if (error) {
      onAlert({ type: 'error', message: '⚠️ Could not send reset email. Please try again.' })
      return
    }

    // Always show success even if email not found — prevents enumeration
    onAlert({ type: 'success', message: '✅ Reset link sent! Check your inbox (and spam folder).' })
  }

  return (
    <div>
      <button type="button" className={styles.backBtn} onClick={onBack}>
        ← Back to sign in
      </button>

      <h1 className={styles.heading}>Reset password</h1>
      <p className={styles.subheading}>
        Enter your email and we&apos;ll send you a link to reset your password.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.fieldGroup}>
          <div className={styles.field}>
            <label htmlFor="reset-email" className={styles.label}>Email address</label>
            <div className={styles.fieldWrap}>
              <span className={styles.fieldIcon} aria-hidden="true">✉️</span>
              <input
                id="reset-email"
                type="email"
                className={styles.input}
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>
        </div>

        <button type="submit" className={`${styles.submitBtn} ${loading ? styles.loading : ''}`} disabled={loading}>
          <span className={styles.btnText}>Send Reset Link</span>
          <div className={styles.spinner} aria-hidden="true">
            <div className={styles.spin}></div>
          </div>
        </button>
      </form>
    </div>
  )
}
