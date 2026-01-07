import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { assignConvo, closeConvo, createConvo, getConvo } from "../controller/convoController.js";

export const router = Router()

router.post('/',auth, createConvo)
router.post('/:id/assign',auth, assignConvo)
router.post('/:id/close',auth, closeConvo)
router.get('/:id',auth, getConvo)
