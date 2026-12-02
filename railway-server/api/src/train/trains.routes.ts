import { Router } from "express";
import express, { type Express, type Request, type Response } from 'express'
import trainsController, { getalltrain } from "./trains.controller.ts";


export const trainsRouter = Router();
trainsRouter.get("/", trainsController.getalltrain);



