'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import styles from '../page.module.css'
import formStyles from '@/components/auth/Forms.module.css'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPw, setShowPw] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { error: updateError } = await supabase.auth.updateUser({ password })
    setLoading(false)

    if (updateError) {
      setError('Could not update password. Please try again.')
      return
    }

    router.push('/home')
  }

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

      <div style={{
        background: 'var(--bg-card)',
        borderRadius: '24px',
        boxShadow: 'var(--shadow-lg)',
        padding: '32px 28px',
        width: '100%',
        maxWidth: '400px',
        position: 'relative',
        zIndex: 1,
      }}>
        <h1 className={formStyles.heading}>Set new password</h1>
        <p className={formStyles.subheading}>Choose a strong password for your account.</p>

        {error && (
          <div style={{
            background: 'rgba(239,68,68,0.08)',
            border: '1px solid rgba(239,68,68,0.2)',
            borderRadius: '10px',
            color: 'var(--error)',
            fontSize: '0.85rem',
            padding: '10px 14px',
            marginBottom: '16px',
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className={formStyles.fieldGroup}>
            <div className={formStyles.field}>
              <label className={formStyles.label} htmlFor="password">New password</label>
              <div className={formStyles.fieldWrap}>
                <span className={formStyles.fieldIcon}>🔒</span>
                <input
                  id="password"
                  className={formStyles.input}
                  type={showPw ? 'text' : 'password'}
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className={formStyles.pwToggle}
                  onClick={() => setShowPw(v => !v)}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className={formStyles.field}>
              <label className={formStyles.label} htmlFor="confirm">Confirm password</label>
              <div className={formStyles.fieldWrap}>
                <span className={formStyles.fieldIcon}>🔒</span>
                <input
                  id="confirm"
                  className={formStyles.input}
                  type={showPw ? 'text' : 'password'}
                  placeholder="Repeat your password"
                  value={confirm}
                  onChange={e => setConfirm(e.target.value)}
                  required
                  autoComplete="new-password"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className={`${formStyles.submitBtn}${loading ? ` ${formStyles.loading}` : ''}`}
            disabled={loading}
          >
            <span className={formStyles.btnText}>Update password</span>
            <span className={formStyles.spinner} aria-hidden="true">
              <span className={formStyles.spin} />
            </span>
          </button>
        </form>
      </div>
    </main>
  )
}
