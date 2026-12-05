import React from 'react'
import { useAdminAuth } from '@renderer/context/AdminAuthContext'

export type OldalNev = 'AdminAttekintes' | 'TanariKerelmek' | 'Panaszok' | 'Statiszika'

interface IAdminNavigacioProps {
  aktivOldal: OldalNev
  onOldalValtas: (oldal: OldalNev) => void
}

export function AdminNavigacio({
  aktivOldal,
  onOldalValtas
}: IAdminNavigacioProps): React.JSX.Element {
  const { kilep } = useAdminAuth()
  return (
    <nav>
      <button
        className={aktivOldal === 'AdminAttekintes' ? 'font-bold underline' : ''}
        onClick={() => onOldalValtas('AdminAttekintes')}
      >
        Admin Attekintes
      </button>
      <button
        className={aktivOldal === 'TanariKerelmek' ? 'font-bold underline' : ''}
        onClick={() => onOldalValtas('TanariKerelmek')}
      >
        Tanari Kerelmek
      </button>
      <button
        className={aktivOldal === 'Panaszok' ? 'font-bold underline' : ''}
        onClick={() => onOldalValtas('Panaszok')}
      >
        Panaszok
      </button>
      <button
        className={aktivOldal === 'Statiszika' ? 'font-bold underline' : ''}
        onClick={() => onOldalValtas('Statiszika')}
      >
        Statiszika
      </button>
      <button onClick={kilep}>Kilépés</button>
    </nav>
  )
}
