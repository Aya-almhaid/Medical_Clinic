import { register } from "../controllers/auth.Controller";
import express from "express";
import { validate } from "../middleware/validate.MiddleWare.js";
import { registerValidation } from "../validaition/user.Validation.js";


const router= express.Router();
router.post("/auth/register", validate(registerSchema), register);

export default router;