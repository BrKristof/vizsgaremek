import express from "express";
import userRoutes from "../controllers/user/routes.ts";

const app = express();

app.use(express.json());
app.use("/api", userRoutes);

export default app;
