//Kelleni fog igazi adatokhoz
//import { ApiKliens } from './ApiKliens'

export class AdminAuthApi {
  static async belep(azonosito: string, jelszo: string): Promise<{ token: string }> {
    const AdminAzonosito = import.meta.env.VITE_ADMIN_AZONOSITO
    const AdminJelszo = import.meta.env.VITE_ADMIN_JELSZO
    //ideiglenes tesztelelésre
    if (azonosito === AdminAzonosito && jelszo === AdminJelszo) {
      return { token: 'admin-token' }
    }
    throw new Error('Hibás adatok')
    //return ApiKliens.post<{ token: string }>('/auth/admin/belepes', { azonosito, jelszo })
  }
}
