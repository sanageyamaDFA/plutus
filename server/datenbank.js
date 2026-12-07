import { konfiguration } from './konfiguration.js'
import { MongoClient } from 'mongodb'

const NAME = 'plutus'

const client = new MongoClient(konfiguration.mongodbUrl, { serverSelectionTimeoutMS: 10000 })

export const datenbank = client.db(NAME)

export async function verbindeDatenbank() {
    await client.connect()
}

export async function trenneDatenbank() {
    await client.close()
}