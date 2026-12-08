import db from "../app/db.ts";
import {rowToUser, type IUserRow, type User,} from "../controllers/user/user.ts";
import { HttpError } from "../utils/httpError.ts";
import { verifyPassword } from "../utils/passwordHash.ts";

export class AuthService {
  public async login(identifier: string, password: string): Promise<User> {
    const [rows] = await db.query(
      "SELECT * FROM users WHERE username = ? OR email = ? LIMIT 1",
      [identifier, identifier],
    );
    const row = (rows as IUserRow[])[0];
    const user = row ? rowToUser(row) : undefined;

    if (!user || !(await verifyPassword(user.password_hash, password))) {
      throw new HttpError(401, "Hibás azonosító vagy jelszó.");
    }
    if (user.account_status !== "active") {
      throw new HttpError(403, "A fiók nem aktív.");
    }
    if (!user.email_verified) {
      throw new HttpError(403, "Az e-mail cím nincs megerősítve.");
    }
    return user;
  }
}

export const authService = new AuthService();
