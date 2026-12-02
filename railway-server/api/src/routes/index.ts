import { Router } from "express";
import { trainsRouter } from "../train/trains.routes.ts";
import { availabilityRouter } from "../availability/availability.route.ts";


const router=Router()
router.use('/availability', availabilityRouter)
router.use('/trains', trainsRouter)
export default router
