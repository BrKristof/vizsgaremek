import SignHeader from '../components/signin/SignHeader'
import SignCard from '../components/signin/SignCard'

function SignPage() {
  return (
    <div className="sign-page">
      <title>Regisztráció | Tutorly</title>
      <SignHeader />
      <main className="sign-content">
        <SignCard />
      </main>
    </div>
  )
}

export default SignPage
