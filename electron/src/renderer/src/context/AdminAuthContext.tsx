import { AdminAuthApi } from '@renderer/api/AdminAuthApi'
import { useState, createContext, useContext } from 'react'

interface IAdminAuthContextType {
  bejelentkezve: boolean
  token: string | null
  belep(azonosito: string, jelszo: string): Promise<void>
  kilep: () => void
}

const AdminAuthContext = createContext<IAdminAuthContextType | undefined>(undefined)

export function AdminAuthProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('admin_token'))
  const bejelentkezve = Boolean(token)

  const belep = async (azonosito: string, jelszo: string): Promise<void> => {
    const valasz = await AdminAuthApi.belep(azonosito, jelszo)
    localStorage.setItem('admin_token', valasz.token)
    setToken(valasz.token)
  }
  const kilep = (): void => {
    localStorage.removeItem('admin_token')
    setToken(null)
  }
  return (
    <AdminAuthContext.Provider value={{ bejelentkezve, token, belep, kilep }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

//Az eslint gyorsaság végett ezt nem engedné alapból szoval ezt hozzákell adnom
// eslint-disable-next-line react-refresh/only-export-components
export function useAdminAuth(): IAdminAuthContextType {
  const context = useContext(AdminAuthContext)
  if (!context) {
    throw new Error('Nem használod jó helyen')
  }
  return context
}
