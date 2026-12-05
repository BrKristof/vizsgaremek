import React from 'react'
import { useAdminAuth } from '@renderer/context/AdminAuthContext'
import AdminBelepesOldal from '@renderer/pages/AdminBelepesOldal'

export function AdminVedettUtvonal({ children }: { children: React.ReactNode }): React.JSX.Element {
  const { bejelentkezve } = useAdminAuth()
  if (!bejelentkezve) {
    return <AdminBelepesOldal />
  }
  return <>{children}</>
}
