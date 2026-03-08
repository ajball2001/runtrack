'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import SocialButtons from './SocialButtons'
import styles from './Forms.module.css'

interface Props {
  onForgotPassword: () => void
  onAlert: (alert: { type: 'error' | 'success'; message: string } | null) => void
}

export default function SignInForm({ onForgotPassword, onAlert }: Props) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onAlert(null)

    if (!email || !email.includes('@')) {
      onAlert({ type: 'error', message: '⚠️ Please enter a valid email address.' })
      return
    }
    if (!password) {
      onAlert({ type: 'error', message: '⚠️ Please enter your password.' })
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)

    if (error) {
      // Never reveal whether email or password is wrong (AU-004)
      onAlert({ type: 'error', message: '⚠️ Incorrect email or password. Please try again or reset your password.' })
      return
    }

    router.push('/home')
    router.refresh()
  }

  return (
    <div>
      <h1 className={styles.heading}>Welcome back</h1>
      <p className={styles.subheading}>Sign in to access your run history and sync across devices.</p>

      <SocialButtons />

      <div className={styles.divider}>or sign in with email</div>

      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.fieldGroup}>
          <div className={styles.field}>
            <label htmlFor="signin-email" className={styles.label}>Email address</label>
            <div className={styles.fieldWrap}>
              <span className={styles.fieldIcon} aria-hidden="true">✉️</span>
              <input
                id="signin-email"
                type="email"
                className={styles.input}
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="signin-password" className={styles.label}>Password</label>
            <div className={styles.fieldWrap}>
              <span className={styles.fieldIcon} aria-hidden="true">🔒</span>
              <input
                id="signin-password"
                type={showPassword ? 'text' : 'password'}
                className={styles.input}
                placeholder="Your password"
                autoComplete="current-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button
                type="button"
                className={styles.pwToggle}
                onClick={() => setShowPassword(v => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
        </div>

        <div className={styles.fieldRow}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={e => setRememberMe(e.target.checked)}
            />
            Remember me
          </label>
          <button type="button" className={styles.forgotLink} onClick={onForgotPassword}>
            Forgot password?
          </button>
        </div>

        <button type="submit" className={`${styles.submitBtn} ${loading ? styles.loading : ''}`} disabled={loading}>
          <span className={styles.btnText}>Sign In</span>
          <div className={styles.spinner} aria-hidden="true">
            <div className={styles.spin}></div>
          </div>
        </button>
      </form>
    </div>
  )
}
