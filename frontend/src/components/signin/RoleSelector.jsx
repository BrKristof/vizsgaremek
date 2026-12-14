function RoleSelector() {
  return (
    <fieldset className="sign-roles">
      <legend>Hogyan használnád a Tutorlyt?</legend>
      <label>
        <input type="radio" name="role" value="student" defaultChecked />
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6" />
        </svg>
        Diák
      </label>
      <label>
        <input type="radio" name="role" value="teacher" />
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M12 6Q9 3 2 4v15q7-1 10 2 3-3 10-2V4q-7-1-10 2v15" />
        </svg>
        Tanár
      </label>
    </fieldset>
  )
}

export default RoleSelector
