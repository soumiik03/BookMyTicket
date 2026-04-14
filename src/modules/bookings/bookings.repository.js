import pool from "../../config/db.js";

export const getConnection = async () => pool.connect();