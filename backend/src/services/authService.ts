import { randomBytes } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import db from "../app/db.ts";
import {rowToUser, type IUserRow, type User} from "../controllers/user/user.ts";
import { HttpError } from "../utils/httpError.ts";
import {
  signToken,
  TOKEN_LIFETIME_SECONDS,
  verifyToken,
  type ITokenPayload,
} from "../utils/jwt.ts";
import { verifyPassword } from "../utils/passwordHash.ts";

export interface AuthRequest extends Request {
  auth?: ITokenPayload;
}

export class AuthService {
  public tokenAuth = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
    const payload = token ? verifyToken(token) : null;

    if (!payload || !(await this.isSessionActive(payload))) {
      return res.status(401).json({ error: "Érvénytelen vagy lejárt token, jelentkezz be újra." });
    }
    req.auth = payload;
    return next();
  };

  public async createSession(user: User): Promise<string> {
    const sessionId = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + TOKEN_LIFETIME_SECONDS * 1000);

    await db.query(
      "INSERT INTO sessions (user_id, session_id, expires_at) VALUES (?, ?, ?)",
      [user.id, sessionId, expiresAt],
    );
    return signToken({ id: user.id, role: user.role, sessionId });
  }

  private async isSessionActive(payload: ITokenPayload): Promise<boolean> {
    const [rows] = await db.query(
      `SELECT sessions.id FROM sessions
         JOIN users ON users.id = sessions.user_id
        WHERE sessions.session_id = ? AND sessions.user_id = ?
          AND sessions.expires_at > NOW() AND users.account_status = 'active'`,
      [payload.sessionId, payload.id],
    );
    return (rows as unknown[]).length > 0;
  }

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
