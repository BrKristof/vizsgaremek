import { randomBytes } from "node:crypto";
import type { ResultSetHeader } from "mysql2/promise";
import db from "../app/db.ts";
import {
  rowToUser,
  type IUserRow,
  type Role,
  type User,
} from "../controllers/user/user.ts";
import { HttpError } from "../utils/httpError.ts";
import { hashPassword } from "../utils/passwordHash.ts";
import { emailService, type EmailService } from "./emailService.ts";

const VERIFICATION_LINK_MINUTES = 30;
const APP_URL = "http://localhost:3000";

export interface IRegisterData {
  username: string;
  email: string;
  password: string;
  role: Role;
  bio?: string | null;
}

export class UserService {
  private emailService: EmailService;

  constructor(emailService: EmailService) {
    this.emailService = emailService;
  }

  public async register(data: IRegisterData): Promise<User> {
    const [rows] = await db.query(
      "SELECT username, email FROM users WHERE username = ? OR email = ?",
      [data.username, data.email],
    );
    const existing = rows as { username: string; email: string }[];
    const username = data.username.toLowerCase();
    if (existing.some((u) => u.username.toLowerCase() === username)) {
      throw new HttpError(409, "Ez a felhasználónév már foglalt.");
    }
    if (existing.length) {
      throw new HttpError(409, "Ezzel az e-mail címmel már regisztráltak.");
    }

    const code = randomBytes(32).toString("hex"); //
    const expires = new Date(
      Date.now() + VERIFICATION_LINK_MINUTES * 60 * 1000,
    );
    const passwordHash = await hashPassword(data.password);

    let newId: number;
    try {
      const [result] = await db.query<ResultSetHeader>(
        `INSERT INTO users
           (username, email, password_hash, role, bio,
            approval_status, verification_code, verification_code_expires)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.username,
          data.email,
          passwordHash,
          data.role,
          data.bio ?? null,
          data.role === "teacher" ? "pending" : null,
          code,
          expires,
        ],
      );
      newId = result.insertId;
    } catch (err) {
      // If two requests register the same data at once, the UNIQUE key catches it.
      if ((err as { code?: string }).code === "ER_DUP_ENTRY") {
        throw new HttpError(
          409,
          "A felhasználónév vagy az e-mail cím már foglalt.",
        );
      }
      throw err;
    }

    await this.emailService.send(data.email, "email-verification", {
      username: data.username,
      link: `${APP_URL}/api/auth/verify-email/${code}`,
      expiresInMinutes: VERIFICATION_LINK_MINUTES,
    });

    const [newRows] = await db.query("SELECT * FROM users WHERE id = ?", [
      newId,
    ]);
    return rowToUser((newRows as IUserRow[])[0]!);
  }

  public async verifyEmail(code: string): Promise<void> {
    const [result] = await db.query<ResultSetHeader>(
      `UPDATE users
          SET email_verified = TRUE, verification_code = NULL, verification_code_expires = NULL
        WHERE verification_code = ? AND verification_code_expires > NOW()`,
      [code],
    );
    if (result.affectedRows === 0) {
      throw new HttpError(400, "A megerősítő link érvénytelen vagy lejárt.");
    }
  }
}

export const userService = new UserService(emailService);
