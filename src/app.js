import express from "express";
import cors from "cors";

import authRoutes from "./modules/auth/auth.routes.js";
import seatRoutes from "./modules/seats/seats.routes.js";
import bookingRoutes from "./modules/bookings/bookings.routes.js";
import { errorMiddleware } from "./common/middleware/error.middleware.js";

const app=express();

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("BookMYTicket API is running");
});

app.use("/auth",authRoutes);
app.use("/seats",seatRoutes);
app.use("/bookings",bookingRoutes);

app.use(errorMiddleware);

export default app;