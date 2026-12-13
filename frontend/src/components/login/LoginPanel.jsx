import { useState } from 'react'
import LoginForm from './LoginForm'

function LoginPanel() {
  const [feedback, setFeedback] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setFeedback('A bejelentkezéshez még nincs szerverkapcsolat.')
  }

  return (
    <section className="login-panel" aria-labelledby="login-title">
      <a className="brand" href="/" aria-label="Tutorly főoldal">
        tutorly<span>.</span>
      </a>

      <div className="login-content">
        <h1 id="login-title">Bejelentkezés</h1>
        <p className="login-intro">
          Lépj be, és folytasd ott, ahol abbahagytad.
        </p>

        <LoginForm feedback={feedback} onSubmit={handleSubmit} />

        <p className="register-prompt">
          Még nincs fiókod?{' '}
          <button
            className="text-button"
            onClick={() =>
              setFeedback('A regisztrációs oldal később készül el.')
            }
            type="button"
          >
            Regisztrálj
          </button>
        </p>
      </div>

      <p className="admin-note">
        Az adminisztrátor külön asztali alkalmazásban lép be.
      </p>
    </section>
  )
}

export default LoginPanel
