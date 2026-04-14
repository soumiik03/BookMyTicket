import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {env} from "../../config/env.js"
import { apiError, ApiError } from "../../common/utils/apiError.js";
import { createUser, findUserByEmail } from "./auth.repository.js";


export const registerUser=async({name,email,password})=>{
    const existingUser=await findUserByEmail(email);

    if(existingUser.rowCount>0){
        throw new ApiError(400,"Email already Exists");
    }

    const hashedPassword=await bcrypt.hash(password,10);
    const result = await createUser(name, email, hashedPassword);
    return result.rows[0];
}

export const loginUser=async ({email,password})=>{
    const result =await findUserByEmail(email);

    if(result.rowCount=0){
        throw new ApiError(400,"Invalid Credentials");
    }
    const user=result.rows[0];
    const isPasswordValid=await bcrypt.compare(password,user.password);

    const token=jwt.sign(
        {id:user.id,name:user.name,email:user.email},
        env.jwtSecret,
        {epiresIn:env.jwtExpiresIn}
    );
    return {token};
};    