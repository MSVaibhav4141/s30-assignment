import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { assignConvo, createConvo } from "../controller/convoController.js";

export const router = Router()

router.post('/',auth, createConvo)
router.post('/:id/assign',auth, assignConvo)
