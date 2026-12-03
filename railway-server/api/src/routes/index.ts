import { Router } from 'express'
import { trainsRouter } from '../modules/train/trains.routes.ts'
import { availabilityRouter } from '../modules/availability/availability.route.ts'
import { paymentRouter } from '../modules/payment/payment.route.ts'

const router = Router()
router.use('/availability', availabilityRouter)
router.use('/trains', trainsRouter);
router.use('/payment',paymentRouter)
export default router
