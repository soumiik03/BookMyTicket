import { asyncHandler } from "../../common/utils/asyncHandler.js";
import { getAllSeats } from "./seats.service.js";

export const fetchSeats = asyncHandler(async (req, res) => {
  const seats = await getAllSeats();
  res.send(seats);
});