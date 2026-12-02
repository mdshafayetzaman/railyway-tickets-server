import express, { type Express, type Request, type Response } from 'express'
import { availabilityRouter } from './availability/availability.route.ts'
import { trainsRouter } from './train/trains.routes.ts'
import router from './routes/index.ts'

export const app: Express = express()
app.use('/api/v1', router)
app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!')
})
