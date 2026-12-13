import "dotenv/config";
import jwt from "jsonwebtoken";
import type { Role } from "../controllers/user/user.ts";

export const TOKEN_LIFETIME_SECONDS = 60 * 60;

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from the .env file.");
}

export interface ITokenPayload {
  id: number;
  role: Role;
  sessionId: string;
}

export function signToken(payload: ITokenPayload): string {
  return jwt.sign(payload, JWT_SECRET!, {
    algorithm: "HS256",
    expiresIn: TOKEN_LIFETIME_SECONDS,
  });
}

export function verifyToken(token: string): ITokenPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET!, { algorithms: ["HS256"] });
    if (typeof decoded === "string" || typeof decoded.sessionId !== "string") return null;
    return { id: decoded.id, role: decoded.role, sessionId: decoded.sessionId };
  } catch {
    return null;
  }
}
