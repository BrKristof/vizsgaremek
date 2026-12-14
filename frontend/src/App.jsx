import './App.css'
import LoginPage from './pages/LoginPage'
import SignPage from './pages/SignPage'

function App() {
  if (window.location.pathname === '/regisztracio') {
    return <SignPage />
  }

  return <LoginPage />
}

export default App
