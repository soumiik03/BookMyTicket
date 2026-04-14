import pool from "../../config/db.js"
export const getAllSeatsQuery=async()=>{
    return pool.query("SELECT * FROM seats ORDER BY id")
}
