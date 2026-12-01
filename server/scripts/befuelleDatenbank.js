import { ObjectId } from 'mongodb'
import { hashePasswort } from '../auth/passwoerter.js'
import { ausgaben, haushalte, kategorien, mitglieder } from '../data/beispieldaten.js'
import { datenbank, trenneDatenbank, verbindeDatenbank } from '../datenbank.js'

const TESTPASSWORT = 'plutus'

// Ordnet jeder kurzen ID aus den Beispieldaten eine neue ObjectId zu
const objectIds = new Map()

function neueId(alteId) {
    const objectId = new ObjectId()
    objectIds.set(alteId, objectId)
    return objectId
}

function verweis(alteId) {
    return objectIds.get(alteId)
}

const haushaltDokumente = haushalte.map(({ id, ...rest }) => ({ _id: neueId(id), ...rest }))

const mitgliedDokumente = await Promise.all(
    mitglieder.map(async ({ id, haushaltId, ...rest }) => ({
        _id: neueId(id),
        haushaltId: verweis(haushaltId),
        ...rest,
        passwortHash: await hashePasswort(TESTPASSWORT)
    }))
)

const kategorieDokumente = kategorien.map(({ id, haushaltId, ...rest }) => ({
    _id: neueId(id),
    haushaltId: verweis(haushaltId),
    ...rest,
}))

const ausgabeDokumente = ausgaben.map(({ id, haushaltId, kategorieId, bezahltVon, erstelltAm, ...rest }) => ({
    _id: neueId(id),
    haushaltId: verweis(haushaltId),
    kategorieId: verweis(kategorieId),
    bezahltVon: verweis(bezahltVon),
    erstelltAm: new Date(erstelltAm),
    ...rest,
}))

await verbindeDatenbank()

await datenbank.dropDatabase()
await datenbank.collection('haushalte').insertMany(haushaltDokumente)
await datenbank.collection('mitglieder').insertMany(mitgliedDokumente)
await datenbank.collection('kategorien').insertMany(kategorieDokumente)
await datenbank.collection('ausgaben').insertMany(ausgabeDokumente)

await datenbank.collection('mitglieder').createIndex({ email: 1 }, { unique: true })
await datenbank.collection('ausgaben').createIndex({ haushaltId: 1, datum: -1 })

console.log(`Datenbank befüllt: ${ausgabeDokumente.length} Ausgaben, ${kategorieDokumente.length} Kategorien`)
await trenneDatenbank()