import { trainCollection, type Train } from './trains.model.ts'

export const loadAllTrains = async (): Promise<Train[]> => {
  const cursor = trainCollection.find()
  return cursor.toArray()
}
