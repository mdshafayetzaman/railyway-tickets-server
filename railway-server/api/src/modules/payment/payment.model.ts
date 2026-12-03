import { db } from "../../config/db.ts"

export interface Money {
  amountMinor: number
  currency: string
}

export interface Payment {
  _id?: string
  bookingId?: string
  amount: Money
  status?: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED'
  transactionId?: string
  receivedAt: Date
  createdAt: Date
  updatedAt: Date
}


export const paymentCollection = db.collection<Payment>('payment')
