import React, { useState } from 'react'
import { useAdminAuth } from '@renderer/context/AdminAuthContext'
import { ApiHiba } from '@renderer/api/ApiHiba'
import background from '@renderer/assets/background.png'
function AdminBelepesOldal(): React.JSX.Element {
  const { belep: contextBelep } = useAdminAuth()
  const [azonosito, setAzonosito] = useState('')
  const [jelszo, setJelszo] = useState('')
  const [hiba, setHiba] = useState<string | null>(null)
  const belep = async (): Promise<void> => {
    setHiba(null)
    try {
      await contextBelep(azonosito, jelszo)
    } catch (error) {
      if (error instanceof ApiHiba) {
        setHiba(error.uzenet)
      } else {
        setHiba('Nem jó jelszó vagy felhasznaló név')
      }
    }
  }
  return (
    <div className="relative flex min-h-screen items-center justify-center gap-4">
      <img src={background} className="absolute -z-10 h-full w-full object-cover opacity-25" />

      <input
        type="text"
        className="w-64 border px-2 py-1"
        placeholder="Add meg a felhasználó neved"
        value={azonosito}
        onChange={(e) => setAzonosito(e.target.value)}
      />
      <input
        type="password"
        className="w-64 border px-2 py-1"
        placeholder="Add meg a jelszavad"
        value={jelszo}
        onChange={(e) => setJelszo(e.target.value)}
      />
      <button className="border px-1" type="button" onClick={belep}>
        Bejelentkezés
      </button>
    </div>
  )
}

export default AdminBelepesOldal
