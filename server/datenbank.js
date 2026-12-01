import { MongoClient } from 'mongodb'

const URL = process.env.MONGODB_URL ?? 'mongodb://localhost:27017'
const NAME = 'plutus'

const client = new MongoClient(URL, { serverSelectionTimeoutMS: 10000 })

export const datenbank = client.db(NAME)

export async function verbindeDatenbank() {
    await client.connect()
}

export async function trenneDatenbank() {
    await client.close()
}