import dotenv from "dotenv";

dotenv.config();

class ServerConfig {
  constructor() {
    return {
      database: process.env.DATABASE || "tutorly",
      host: process.env.HOST || "localhost",
      user: process.env.USER || "root",
      password: process.env.PASSWORD || "jelszo",
    };
  }
}

const config = new ServerConfig();

export default config;
