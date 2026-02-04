import { MongoClient, Db } from 'mongodb'

const uri = process.env.MONGODB_URI
if (!uri) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env')
}

let cachedClient: MongoClient | null = null
let cachedDb: Db | null = null

export async function getDb() {
  if (cachedDb) return cachedDb
  const client = new MongoClient(uri)
  await client.connect()
  const dbName = process.env.MONGODB_DB || client.db().databaseName || 'optivon-admin'
  const db = client.db(dbName)
  cachedClient = client
  cachedDb = db
  return db
}
