import { ApiHiba } from './ApiHiba'

export class ApiKliens {
  private static _alapUrl = 'http://localhost:3000/api'

  public static async get<T>(url: string): Promise<T> {
    const token = localStorage.getItem('admin_token')
    const valasz = await fetch(`${this._alapUrl}${url}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    })

    if (!valasz.ok) {
      await ApiKliens.hibaKezeles(valasz)
    }
    return valasz.json()
  }

  public static async post<T>(url: string, adat: unknown): Promise<T> {
    const token = localStorage.getItem('admin_token')
    const valasz = await fetch(`${this._alapUrl}${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: adat ? JSON.stringify(adat) : undefined
    })
    if (!valasz.ok) {
      await ApiKliens.hibaKezeles(valasz)
    }
    return valasz.json()
  }

  public static async put<T>(url: string, adat: unknown): Promise<T> {
    const token = localStorage.getItem('admin_token')
    const valasz = await fetch(`${this._alapUrl}${url}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: adat ? JSON.stringify(adat) : undefined
    })
    if (!valasz.ok) {
      await ApiKliens.hibaKezeles(valasz)
    }
    return valasz.json()
  }
  public static async delete<T>(url: string): Promise<T> {
    const token = localStorage.getItem('admin_token')
    const valasz = await fetch(`${this._alapUrl}${url}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    })

    if (!valasz.ok) {
      await ApiKliens.hibaKezeles(valasz)
    }
    return valasz.json()
  }

  private static async hibaKezeles(valasz: Response): Promise<never> {
    let uzenet = 'Valami problémába akadt'
    try {
      const valaszAdat = await valasz.json()
      if (valaszAdat.hiba) {
        uzenet = valaszAdat.hiba
      }
    } catch {
      uzenet = valasz.statusText || uzenet
    }
    throw new ApiHiba(valasz.status, uzenet)
  }
}
