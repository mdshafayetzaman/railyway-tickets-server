import type { Request, Response } from 'express'
import { ObjectId } from 'mongodb'
import type { Train } from './trains.model.ts'

export const loadAllTrains = async (): Promise<Train[]> => {
  return fakeTrains
}

export const fakeTrains: Train[] = [
  {
    _id: new ObjectId(),
    name: 'Dhaka Express',
    number: 'EX-101',
    origin: 'Dhaka',
    destination: 'Chattogram',
    departureTime: '08:30',
    arrivalTime: '17:45',
    timezone: 'Asia/Dhaka',
    fare: {
      amountMinor: 85000,
      currency: 'BDT',
    },
    capacity: 100,
    confirmedCount: 37,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: new ObjectId(),
    name: 'Subarna Express',
    number: 'EX-702',
    origin: 'Dhaka',
    destination: 'Chattogram',
    departureTime: '15:00',
    arrivalTime: '20:30',
    timezone: 'Asia/Dhaka',
    fare: {
      amountMinor: 120000,
      currency: 'BDT',
    },
    capacity: 150,
    confirmedCount: 85,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: new ObjectId(),
    name: 'Silk City Express',
    number: 'EX-753',
    origin: 'Dhaka',
    destination: 'Rajshahi',
    departureTime: '14:30',
    arrivalTime: '20:15',
    timezone: 'Asia/Dhaka',
    fare: {
      amountMinor: 65000,
      currency: 'BDT',
    },
    capacity: 120,
    confirmedCount: 50,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]
