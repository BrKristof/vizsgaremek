import React from 'react'
export type OldalNev =
  'AdminAttekintes' | 'TanariKerelmek' | 'Panaszok' | 'Statisztika' | 'AdminEmailek' | 'Naplo'

interface IAdminNavigacioProps {
  aktivOldal: OldalNev
  onOldalValtas: (oldal: OldalNev) => void
}

export function AdminNavigacio({
  aktivOldal,
  onOldalValtas
}: IAdminNavigacioProps): React.JSX.Element {
  return (
    <nav className="border-b border-[#E6E2DC]  px-10">
      <div className="flex items-center gap-8">
        <button
          className={`py-3.5 text-sm 
            ${aktivOldal === 'AdminAttekintes' ? ' border-b-2 text-[#74485F]' : 'text-[#797168]'}
              `}
          onClick={() => onOldalValtas('AdminAttekintes')}
        >
          Áttekintes
        </button>
        <button
          className={`py-3.5 text-sm 
            ${aktivOldal === 'TanariKerelmek' ? ' border-b-2 text-[#74485F]' : 'text-[#797168]'}
              `}
          onClick={() => onOldalValtas('TanariKerelmek')}
        >
          Tanari Kerelmek
        </button>
        <button
          className={`py-3.5 text-sm 
            ${aktivOldal === 'Panaszok' ? ' border-b-2 text-[#74485F]' : 'text-[#797168]'}
              `}
          onClick={() => onOldalValtas('Panaszok')}
        >
          Panaszok
        </button>
        <button
          className={`py-3.5 text-sm 
            ${aktivOldal === 'Statisztika' ? ' border-b-2 text-[#74485F]' : 'text-[#797168]'}
              `}
          onClick={() => onOldalValtas('Statisztika')}
        >
          Statisztika
        </button>
        <button
          className={`py-3.5 text-sm 
            ${aktivOldal === 'AdminEmailek' ? ' border-b-2 text-[#74485F]' : 'text-[#797168]'}
              `}
          onClick={() => onOldalValtas('AdminEmailek')}
        >
          Admin Emailek
        </button>
        <button
          className={`py-3.5 text-sm 
            ${aktivOldal === 'Naplo' ? ' border-b-2 text-[#74485F]' : 'text-[#797168]'}
              `}
          onClick={() => onOldalValtas('Naplo')}
        >
          Napló
        </button>
      </div>
    </nav>
  )
}
