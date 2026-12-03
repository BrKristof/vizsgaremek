import mysql from "mysql2/promise";
import config from "./serverConfig.ts";

const db = mysql.createPool(config);

export default db;