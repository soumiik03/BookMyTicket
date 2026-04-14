import { ApiError } from "../../common/utils/apiError.js";
import { getConnection } from "./bookings.repository.js";

export const bookSeat = async ({ seatId, userId, userName }) => {
  const conn = await getConnection();

  try {
    await conn.query("BEGIN");

    const seatResult = await conn.query(
      "SELECT * FROM seats WHERE id = $1 AND isbooked = 0 FOR UPDATE",
      [seatId]
    );

    if (seatResult.rowCount === 0) {
      throw new ApiError(400, "Seat already booked");
    }

    await conn.query(
      "UPDATE seats SET isbooked = 1, name = $2 WHERE id = $1",
      [seatId, userName]
    );

    await conn.query(
      "INSERT INTO bookings (user_id, seat_id) VALUES ($1, $2)",
      [userId, seatId]
    );

    await conn.query("COMMIT");
    return { seatId, userId };
  } catch (error) {
    await conn.query("ROLLBACK");
    throw error;
  } finally {
    conn.release();
  }
};

export const getUserBookings = async (userId) => {
  const conn = await getConnection();

  try {
    const result = await conn.query(
      `SELECT b.id, b.seat_id, b.booked_at
       FROM bookings b
       WHERE b.user_id = $1
       ORDER BY b.booked_at DESC`,
      [userId]
    );

    return result.rows;
  } finally {
    conn.release();
  }
};