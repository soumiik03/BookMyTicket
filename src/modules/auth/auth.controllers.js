import { asyncHandler } from "../../common/utils/asyncHandler.js";
import { apiResponse } from "../../common/utils/apiResponse.js";
import { loginUser, registerUser } from "./auth.service.js";

export const register=asyncHandler(async(req,res)=>{
    const user= await registerUser(req.body);
    res.status(201).send(apiResponse("User registered successfully",user));
});
export const login=asyncHandler(async(req,res)=>{
    const result=await loginUser(req.body);
    res.send(apiResponse("Login successful",result));
} );
