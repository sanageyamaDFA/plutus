import { datenbank } from '../shared/datenbank.js'
import { alsObjectId, alsText } from '../shared/objectIds.js'

const ausgaben = datenbank.collection('ausgaben')

function alsAusgabe(dokument) {
    return {
        id: alsText(dokument._id),
        beschreibung: dokument.beschreibung,
        betragInCent: dokument.betragInCent,
        kategorieId: alsText(dokument.kategorieId),
        datum: dokument.datum,
        bezahltVon: alsText(dokument.bezahltVon),
        notiz: dokument.notiz,
        erstelltAm: dokument.erstelltAm,
    }
}

// Die Prüfung stellt sicher, dass die Verweise gültige IDs des Haushalts sind
function alsDokumentfelder(daten) {
    return {
        ...daten,
        kategorieId: alsObjectId(daten.kategorieId),
        bezahltVon: alsObjectId(daten.bezahltVon),
    }
}

function filter(haushaltId, id) {
    return { _id: alsObjectId(id), haushaltId: alsObjectId(haushaltId) }
}

export const ausgabenRepository = {
    async findeAlle(haushaltId) {
        const dokumente = await ausgaben.find({ haushaltId: alsObjectId(haushaltId) }).toArray()
        return dokumente.map(alsAusgabe)
    },

    async finde(haushaltId, id) {
        if (!alsObjectId(id)) return null
        const dokument = await ausgaben.findOne(filter(haushaltId, id))
        return dokument ? alsAusgabe(dokument) : null
    },

    async legeAn(haushaltId, daten) {
        const dokument = {
            ...alsDokumentfelder(daten),
            haushaltId: alsObjectId(haushaltId),
            erstelltAm: new Date(),
        }
        const ergebnis = await ausgaben.insertOne(dokument)
        return alsAusgabe({ ...dokument, _id: ergebnis.insertedId })
    },

    async aktualisiere(haushaltId, id, daten) {
        if (!alsObjectId(id)) return null
        const dokument = await ausgaben.findOneAndUpdate(
            filter(haushaltId, id),
            { $set: alsDokumentfelder(daten) },
            { returnDocument: 'after' },
        )
        return dokument ? alsAusgabe(dokument) : null
    },

    async loesche(haushaltId, id) {
        if (!alsObjectId(id)) return false
        const ergebnis = await ausgaben.deleteOne(filter(haushaltId, id))
        return ergebnis.deletedCount === 1
    },

    async loescheAlle(haushaltId) {
        await ausgaben.deleteMany({ haushaltId: alsObjectId(haushaltId) })
    },

    // Alle Personen, die im Haushalt schon einmal etwas bezahlt haben
    async findeZahlerIds(haushaltId) {
        const ids = await ausgaben.distinct('bezahltVon', { haushaltId: alsObjectId(haushaltId) })
        return ids.map(alsText)
    },
}