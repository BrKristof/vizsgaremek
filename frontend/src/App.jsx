import { useState } from 'react'
import './App.css'

const benefits = [
  {
    title: 'Ellenőrzött tanárok',
    description:
      'Minden tanárprofilt jóváhagyunk, mielőtt órát hirdethet.',
  },
  {
    title: 'Fix 60 perces órák',
    description: 'Az ár mindig egy teljes órára szól, rejtett díj nélkül.',
  },
  {
    title: 'Rugalmas lemondás',
    description:
      '24 órával az óra előtt még teljes visszatérítés jár.',
  },
]

function App() {
  const [feedback, setFeedback] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setFeedback('A bejelentkezéshez még nincs szerverkapcsolat.')
  }

  return (
    <main className="login-page">
      <section className="login-panel" aria-labelledby="login-title">
        <a className="brand" href="/" aria-label="Tutorly főoldal">
          tutorly<span>.</span>
        </a>

        <div className="login-content">
          <h1 id="login-title">Bejelentkezés</h1>
          <p className="login-intro">
            Lépj be, és folytasd ott, ahol abbahagytad.
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="username">Email vagy felhasználónév</label>
              <input
                autoComplete="username"
                id="username"
                name="username"
                placeholder="pelda@email.hu"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="password">Jelszó</label>
              <input
                autoComplete="current-password"
                id="password"
                name="password"
                placeholder="Jelszó"
                required
                type="password"
              />
            </div>

            <button className="login-button" type="submit">
              Bejelentkezés
            </button>
            {feedback && (
              <p className="form-feedback" role="status">
                {feedback}
              </p>
            )}
          </form>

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

      <aside className="promo-panel" aria-label="A Tutorly előnyei">
        <p className="promo-badge">
          <span aria-hidden="true" />
          Online magánórák, 60 percben
        </p>

        <h2 className="promo-heading">
          Tanulj a saját
          <br />
          <span>tempódban.</span>
        </h2>

        <div className="benefits">
          {benefits.map((benefit, index) => (
            <article className="benefit" key={benefit.title}>
              <span
                aria-hidden="true"
                className={`benefit-rule benefit-rule-${index + 1}`}
              />
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </aside>
    </main>
  )
}

export default App
