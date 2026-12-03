import { Router, type Request, type Response } from "express";

export const availabilityRouter = Router();
availabilityRouter.get("/", (req:Request, res:Response) => {
  res.send("Availability route is working!");
});
