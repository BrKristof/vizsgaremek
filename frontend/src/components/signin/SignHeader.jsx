function SignHeader() {
  return (
    <header className="sign-header">
      <span className="brand">
        tutorly<span>.</span>
      </span>
      <p className="sign-login-prompt">
        Már van profilod?
        <a className="login-button" href="/">
          Bejelentkezés
        </a>
      </p>
    </header>
  )
}

export default SignHeader
