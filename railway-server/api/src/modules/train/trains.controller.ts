import { type Request, type Response } from 'express'
import { loadAllTrains } from './trains.server.ts'

export const getalltrain = async (_req: Request, res: Response) => {
  const trains = await loadAllTrains()
  res.json(trains)
}
const controller = {
  getalltrain,
}
export default controller
