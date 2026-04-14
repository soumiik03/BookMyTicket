import jwt from "jsonwebtoken"
import {env} from "../../config/env.js"
export const authMiddleware=(req,res,next)=>{
    try {
        const authHeader=req.headers.authorization;

        if(!authHeader){
            return res.status(401).send({error:"Authorization token required"})
        }

        const [bearer,token]=authHeader.split(" ")

        if(bearer!=="bearer" || !token){
            return res.status(401).send({
                error:"Invalid authorization format"
            });
        }

        const decoded = jwt.verify(token, env.jwtSecret);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).send({
            error:"Invalid or exired token"
        });
    }
}