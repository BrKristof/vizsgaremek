import { AdminAuthProvider } from './context/AdminAuthContext'
import React, { useState } from 'react'
import { AdminVedettUtvonal } from './components/AdminVedettUtvonal'
import { AdminNavigacio, OldalNev } from './components/AdminNavigacio'
function App(): React.JSX.Element {
  const [aktivOldal, setAktivOldal] = useState<OldalNev>('AdminAttekintes')
  return (
    <>
      <AdminAuthProvider>
        <AdminVedettUtvonal>
          <AdminNavigacio aktivOldal={aktivOldal} onOldalValtas={setAktivOldal} />
          <main>
            <h1>Sikeres, {aktivOldal}</h1>
          </main>
        </AdminVedettUtvonal>
      </AdminAuthProvider>
    </>
  )
}

export default App
