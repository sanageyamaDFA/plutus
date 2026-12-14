import { ObjectId } from 'mongodb'
import { hashePasswort } from '../nutzer/passwoerter.js'
import { ausgaben, haushalte, kategorien, nutzer } from './beispieldaten.js'
import { datenbank, trenneDatenbank, verbindeDatenbank } from '../shared/datenbank.js'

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

const nutzerDokumente = await Promise.all(
    nutzer.map(async ({ id, ...rest }) => ({
        _id: neueId(id),
        ...rest,
        passwortHash: await hashePasswort(TESTPASSWORT),
    })),
)

const haushaltDokumente = haushalte.map(({ id, mitgliedIds, ...rest }) => ({
    _id: neueId(id),
    ...rest,
    mitgliedIds: mitgliedIds.map(verweis),
}))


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
await datenbank.collection('nutzer').insertMany(nutzerDokumente)
await datenbank.collection('haushalte').insertMany(haushaltDokumente)
await datenbank.collection('kategorien').insertMany(kategorieDokumente)
await datenbank.collection('ausgaben').insertMany(ausgabeDokumente)


await datenbank.collection('nutzer').createIndex({ email: 1 }, { unique: true })
await datenbank.collection('haushalte').createIndex({ mitgliedIds: 1 })
await datenbank.collection('kategorien').createIndex({ haushaltId: 1 })
await datenbank.collection('ausgaben').createIndex({ haushaltId: 1, datum: -1 })

console.log(
    `Datenbank befüllt: ${nutzerDokumente.length} Nutzer, ${haushaltDokumente.length} Haushalte, ` +
    `${ausgabeDokumente.length} Ausgaben`,
)
await trenneDatenbank()