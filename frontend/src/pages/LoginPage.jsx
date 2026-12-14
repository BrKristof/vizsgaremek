import LoginPanel from '../components/login/LoginPanel'
import PromoPanel from '../components/login/PromoPanel'

function LoginPage() {
  return (
    <main className="login-page">
      <title>Bejelentkezés | Tutorly</title>
      <LoginPanel />
      <PromoPanel />
    </main>
  )
}

export default LoginPage
