import FormField from './FormField'

function LoginForm({ feedback, onSubmit }) {
  return (
    <form className="login-form" onSubmit={onSubmit}>
      <FormField
        autoComplete="username"
        id="username"
        label="Email vagy felhasználónév"
        placeholder="pelda@email.hu"
        required
      />

      <FormField
        autoComplete="current-password"
        id="password"
        label="Jelszó"
        placeholder="Jelszó"
        required
        type="password"
      />

      <button className="login-button" type="submit">
        Bejelentkezés
      </button>
      {feedback && (
        <p className="form-feedback" role="status">
          {feedback}
        </p>
      )}
    </form>
  )
}

export default LoginForm
