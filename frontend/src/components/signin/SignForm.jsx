import FormField from '../login/FormField'
import RoleSelector from './RoleSelector'

function SignForm() {
  return (
    <form className="sign-form" noValidate onSubmit={(event) => event.preventDefault()}>
      <RoleSelector />
      <FormField
        id="username"
        label="Felhasználónév"
        placeholder="kissanna"
        autoComplete="username"
      />
      <FormField
        id="email"
        label="Email cím"
        type="email"
        placeholder="pelda@email.hu"
        autoComplete="email"
      />
      <div className="sign-passwords">
        <FormField
          id="password"
          label="Jelszó"
          type="password"
          placeholder="Legalább 8 karakter"
          autoComplete="new-password"
        />
        <FormField
          id="passwordConfirm"
          label="Jelszó újra"
          type="password"
          placeholder="Ugyanaz még egyszer"
          autoComplete="new-password"
        />
      </div>
      <button className="login-button" type="submit">
        Fiók létrehozása
      </button>
    </form>
  )
}

export default SignForm
