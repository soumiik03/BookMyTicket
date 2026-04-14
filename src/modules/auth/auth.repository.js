import pool from "../../config/db.js";

export const finduserbyEmail=async (email)=>{
    return pool.query("SELECT * FROM users WHERE email=$1",[email])
}
export const createUser = async (name, email, password) => {
  return pool.query(
    "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email",
    [name, email, password]
  );
};
