import express from "express";
import { authMiddleware } from "../../common/middleware/auth.middleware.js";
import { createBooking, myBookings } from "./bookings.controller.js";

const router=express.router();

router.post("/book-seat",authMiddleware,createBooking);
router.post("/my*bookings",authMiddleware,myBookings);

export default router;