'use client'

import { useState } from 'react'
import SignInForm from './SignInForm'
import SignUpForm from './SignUpForm'
import ForgotPasswordForm from './ForgotPasswordForm'
import GuestCard from './GuestCard'
import styles from './AuthCard.module.css'

type Tab = 'signin' | 'signup'
type View = 'tabs' | 'forgot'

interface AuthCardProps {
  initialTab?: Tab
}

export default function AuthCard({ initialTab = 'signin' }: AuthCardProps) {
  const [tab, setTab] = useState<Tab>(initialTab)
  const [view, setView] = useState<View>('tabs')
  const [alert, setAlert] = useState<{ type: 'error' | 'success'; message: string } | null>(null)

  function switchTab(newTab: Tab) {
    setTab(newTab)
    setView('tabs')
    setAlert(null)
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        {view === 'tabs' && (
          <>
            {/* Tab switcher */}
            <div className={styles.tabRow} role="tablist">
              <button
                className={`${styles.tabBtn} ${tab === 'signin' ? styles.tabActive : ''}`}
                onClick={() => switchTab('signin')}
                role="tab"
                aria-selected={tab === 'signin'}
              >
                Sign In
              </button>
              <button
                className={`${styles.tabBtn} ${tab === 'signup' ? styles.tabActive : ''}`}
                onClick={() => switchTab('signup')}
                role="tab"
                aria-selected={tab === 'signup'}
              >
                Create Account
              </button>
            </div>

            {/* Alert banner */}
            {alert && (
              <div className={`${styles.alert} ${styles[alert.type]}`} role="alert">
                {alert.message}
              </div>
            )}

            {tab === 'signin' ? (
              <SignInForm
                onForgotPassword={() => { setView('forgot'); setAlert(null) }}
                onAlert={setAlert}
              />
            ) : (
              <SignUpForm onAlert={setAlert} />
            )}
          </>
        )}

        {view === 'forgot' && (
          <>
            {alert && (
              <div className={`${styles.alert} ${styles[alert.type]}`} role="alert">
                {alert.message}
              </div>
            )}
            <ForgotPasswordForm
              onBack={() => { setView('tabs'); setAlert(null) }}
              onAlert={setAlert}
            />
          </>
        )}
      </div>

      <GuestCard />
    </div>
  )
}
