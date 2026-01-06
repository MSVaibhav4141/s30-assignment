import { Router } from "express";
import { getMe, singIn, singUp } from "../controller/controller.js";
import { auth } from "../middleware/auth.js";
import { assignConvo, createConvo } from "../controller/convoController.js";

export const router = Router()

router.post('/signup', singUp)
router.post('/login', singIn)
router.get('/me',auth, getMe)


//convo routes
