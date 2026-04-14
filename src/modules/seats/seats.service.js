import { getAllSeatsQuery } from "./seats.repository";
export const getAllSeats=async ()=>{
    const result=await getAllSeatsQuery();
    return result.rows;
};
