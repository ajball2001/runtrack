'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import SocialButtons from './SocialButtons'
import styles from './Forms.module.css'

interface Props {
  onAlert: (alert: { type: 'error' | 'success'; message: string } | null) => void
}

type StrengthLevel = 'weak' | 'fair' | 'strong' | ''

function getStrength(pw: string): { score: number; level: StrengthLevel; label: string } {
  if (!pw) return { score: 0, level: '', label: '' }
  let score = 0
  if (pw.length >= 8) score++
  if (pw.length >= 12) score++
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score++
  if (/[^a-zA-Z0-9]/.test(pw)) score++
  const levels: StrengthLevel[] = ['', 'weak', 'fair', 'fair', 'strong']
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong']
  return { score, level: levels[score], label: labels[score] }
}

export default function SignUpForm({ onAlert }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [strength, setStrength] = useState(getStrength(''))

  useEffect(() => { setStrength(getStrength(password)) }, [password])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onAlert(null)

    if (!name.trim()) { onAlert({ type: 'error', message: '⚠️ Please enter your name.' }); return }
    if (!email || !email.includes('@')) { onAlert({ type: 'error', message: '⚠️ Please enter a valid email address.' }); return }
    if (password.length < 8) { onAlert({ type: 'error', message: '⚠️ Password must be at least 8 characters.' }); return }

    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: name.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    setLoading(false)

    if (error) {
      onAlert({ type: 'error', message: `⚠️ ${error.message}` })
      return
    }

    onAlert({
      type: 'success',
      message: `✅ Welcome, ${name.trim()}! Check your email to verify your account before signing in.`,
    })
  }

  return (
    <div>
      <h1 className={styles.heading}>Create your account</h1>
      <p className={styles.subheading}>Start tracking runs, journaling, and syncing across all your devices.</p>

      <SocialButtons mode="signup" />

      <div className={styles.divider}>or sign up with email</div>

      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.fieldGroup}>
          <div className={styles.field}>
            <label htmlFor="signup-name" className={styles.label}>Your name</label>
            <div className={styles.fieldWrap}>
              <span className={styles.fieldIcon} aria-hidden="true">👤</span>
              <input
                id="signup-name"
                type="text"
                className={styles.input}
                placeholder="First name"
                autoComplete="given-name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="signup-email" className={styles.label}>Email address</label>
            <div className={styles.fieldWrap}>
              <span className={styles.fieldIcon} aria-hidden="true">✉️</span>
              <input
                id="signup-email"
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
            <label htmlFor="signup-password" className={styles.label}>Password</label>
            <div className={styles.fieldWrap}>
              <span className={styles.fieldIcon} aria-hidden="true">🔒</span>
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                className={styles.input}
                placeholder="At least 8 characters"
                autoComplete="new-password"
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

            {password && (
              <div className={styles.strengthWrap} aria-label={`Password strength: ${strength.label}`}>
                <div className={styles.strengthBar}>
                  {[0,1,2,3].map(i => (
                    <div
                      key={i}
                      className={`${styles.seg} ${i < strength.score ? styles[strength.level] : ''}`}
                    />
                  ))}
                </div>
                <span className={`${styles.strengthLabel} ${strength.level ? styles[strength.level] : ''}`}>
                  {strength.label}
                </span>
              </div>
            )}
          </div>
        </div>

        <p className={styles.termsText}>
          By creating an account you agree to our{' '}
          <span className={styles.termsLink}>Terms of Service</span> and{' '}
          <span className={styles.termsLink}>Privacy Policy</span>.
          Your run data is stored securely via Supabase and never sold to third parties.
        </p>

        <button type="submit" className={`${styles.submitBtn} ${loading ? styles.loading : ''}`} disabled={loading}>
          <span className={styles.btnText}>Create Account</span>
          <div className={styles.spinner} aria-hidden="true">
            <div className={styles.spin}></div>
          </div>
        </button>
      </form>
    </div>
  )
}
