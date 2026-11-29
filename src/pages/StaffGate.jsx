import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'

// Light lock for the staff-only pages (price chart and plan sheets).
// It lives in the browser, so it keeps casual visitors out, not a determined one.
const STAFF_ID = 'muscle_power'
const STAFF_PASSWORD = 'muscle_power'
const KEY = 'mp-staff'

function remembered() {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export default function StaffGate() {
  const [ok, setOk] = useState(remembered)
  const [id, setId] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [show, setShow] = useState(false)

  if (ok) return <Outlet />

  function submit(event) {
    event.preventDefault()
    if (id.trim() !== STAFF_ID || password !== STAFF_PASSWORD) {
      setError('Wrong ID or password.')
      return
    }
    try {
      localStorage.setItem(KEY, '1')
    } catch {
      // Still let them in for this visit
    }
    setOk(true)
  }

  return (
    <main id="top">
      <section className="page-hero">
        <div className="container">
          <p className="crumbs">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            Staff
          </p>
          <h1 className="display">
            Staff <span>login.</span>
          </h1>
        </div>
      </section>

      <section className="section paper staff-wrap">
        <div className="container">
          <form className="staff-login" onSubmit={submit} noValidate>
            <div className="staff-head">
              <span className="staff-badge" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
              </span>
              <h2>Staff only</h2>
              <p>Log in to open the price chart and plan sheets.</p>
            </div>

            <label className="staff-field">
              <span>Staff ID</span>
              <input
                value={id}
                onChange={(event) => {
                  setId(event.target.value)
                  setError('')
                }}
                autoComplete="username"
                autoCapitalize="off"
                spellCheck="false"
                aria-invalid={Boolean(error)}
                required
              />
            </label>
            <label className="staff-field">
              <span>Password</span>
              <div className="staff-pass">
                <input
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value)
                    setError('')
                  }}
                  autoComplete="current-password"
                  aria-invalid={Boolean(error)}
                  required
                />
                <button
                  type="button"
                  className="staff-eye"
                  onClick={() => setShow((value) => !value)}
                  aria-label={show ? 'Hide password' : 'Show password'}
                  aria-pressed={show}
                >
                  {show ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>
            {error && (
              <p className="staff-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn staff-submit" disabled={!id.trim() || !password}>
              Log in
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
