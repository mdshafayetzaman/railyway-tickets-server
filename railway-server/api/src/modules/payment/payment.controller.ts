import type { Request, Response } from "express";
import paymentService from "./payment.service.ts";

const getALllPayemts = async (req: Request, res: Response) => {
const payment = await paymentService.loadAllPayments();
  res.json({
 msg: payment
});
}
export default {
  getALllPayemts
}
