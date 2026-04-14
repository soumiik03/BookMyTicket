import { asyncHandler } from "../../common/utils/asyncHandler.js";
import { apiResponse } from "../../common/utils/apiResponse.js";
import { bookSeat, getUserBookings } from "./bookings.service.js";

export const createBooking=asyncHandler(async(req,res)=>{
    const {seatID}=req.body;
    const result=await bookSeat({
        seatId,
        userId:req.user.id,
        userName:req.user.name,
    })

    res.status(201).send(apiResponse("Seat booked Successfully",result));
});

export const myBookings=asyncHandler(async(req,res)=>{
    const bookings=await getUserBookings(req.user.id);
    res.send(apiResponse("Bookings fetched successfully",bookings))
});

