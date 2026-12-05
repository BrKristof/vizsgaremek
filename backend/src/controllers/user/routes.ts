import { Router } from "express";
import { login, register, verifyEmail } from "./userControllers.ts";

const router = Router();

router.post("/auth/register", register);
router.get("/auth/verify-email/:code", verifyEmail);
router.post("/auth/login", login);

export default router;
