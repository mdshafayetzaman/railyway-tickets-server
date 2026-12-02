import { ObjectId } from 'mongodb'

export interface Train {
  _id: ObjectId
  name: string
  number: string
  origin: string
  destination: string
  departureTime: string
  arrivalTime: string
  timezone: string
  fare: {
    amountMinor: number
    currency: string
  }
  capacity: number
  confirmedCount: number
  createdAt: Date
  updatedAt: Date
}
