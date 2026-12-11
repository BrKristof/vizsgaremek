import type { Request, Response } from "express";
import { authService } from "../../services/authService.ts";
import { userService } from "../../services/userService.ts";
import { HttpError } from "../../utils/httpError.ts";
import { signToken } from "../../utils/jwt.ts";


function handleError(res: Response, err: unknown) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }
  console.error(err);
  return res.status(500).json({ error: "Szerverhiba." });
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_.]{5,50}$/;


export async function register(req: Request, res: Response) {
  const { username, email, password, role, bio } = req.body ?? {};

  if (typeof username !== "string" || !USERNAME_PATTERN.test(username)) {
    return res.status(400).json({ error: "A felhasználónév 5-50 karakter: betű, szám, _ vagy pont." });
  }
  if (typeof email !== "string" || email.length > 255 || !EMAIL_PATTERN.test(email.trim())) {
    return res.status(400).json({ error: "Érvénytelen e-mail cím." });
  }
  if (typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ error: "A jelszó legalább 8 karakter legyen." });
  }
  if (role !== "student" && role !== "teacher") {
    return res.status(400).json({ error: "A szerep csak 'student' vagy 'teacher' lehet." });
  }
  if (bio != null && typeof bio !== "string") {
    return res.status(400).json({ error: "A bemutatkozás szöveg legyen." });
  }

  try {
    const user = await userService.register({
      username,
      email: email.trim().toLowerCase(),
      password,
      role,
      bio: bio || null,
    });
    return res.status(201).json({
      message: "Sikeres regisztráció. A megerősítő linket elküldtük e-mailben.",
      user,
    });
  } catch (err) {
    return handleError(res, err);
  }
}

export async function verifyEmail(req: Request, res: Response) {
  try {
    await userService.verifyEmail(String(req.params.code));
    return res.status(200).json({ message: "Az e-mail cím megerősítve, most már beléphetsz." });
  } catch (err) {
    return handleError(res, err);
  }
}

export async function login(req: Request, res: Response) {
  const { identifier, password } = req.body ?? {};

  if (typeof identifier !== "string" || typeof password !== "string" || !identifier || !password) {
    return res.status(400).json({ error: "Az azonosító és a jelszó megadása kötelező." });
  }

  try {
    const user = await authService.login(identifier.trim(), password);
    const token = signToken({ id: user.id, role: user.role });
    return res.status(200).json({ message: "Sikeres belépés.", token, user });
  } catch (err) {
    return handleError(res, err);
  }
}
