import express from "express";
import {login,register} from "./auth.controllers.js"

const router=express.router();

router.post("/register",register);
router.post("/login",login);

export default router;