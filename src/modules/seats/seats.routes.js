import express from "express"
import { fetchSeats } from "./seats.controller"

const router=express.Router();

router.get("/",fetchSeats);

export default router;