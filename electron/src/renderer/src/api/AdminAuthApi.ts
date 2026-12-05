//Kelleni fog igazi adatokhoz
//import { ApiKliens } from './ApiKliens'

export class AdminAuthApi {
  static async belep(azonosito: string, jelszo: string): Promise<{ token: string }> {
    //ideiglenes tesztelelésre
    if (azonosito === 'admin' && jelszo === 'admin') {
      return { token: 'admin-token' }
    }
    throw new Error('Hibás adatok')
    //return ApiKliens.post<{ token: string }>('/auth/admin/belepes', { azonosito, jelszo })
  }
}
