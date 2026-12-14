import { datenbank } from '../shared/datenbank.js'
import { alsObjectId, alsText, erzeugeId } from '../shared/objectIds.js'

const haushalte = datenbank.collection('haushalte')

const DEUTSCHE_SORTIERUNG = { locale: 'de' }

function alsHaushalt(dokument) {
    return {
        id: alsText(dokument._id),
        name: dokument.name,
        mitgliedIds: dokument.mitgliedIds.map(alsText),
    }
}

async function aendere(haushaltId, aenderung) {
    const dokument = await haushalte.findOneAndUpdate(
        { _id: alsObjectId(haushaltId) },
        aenderung,
        { returnDocument: 'after' },
    )
    return dokument ? alsHaushalt(dokument) : null
}

export const haushalteRepository = {
    erzeugeId,

    async findeAlleFuerNutzer(nutzerId) {
        const dokumente = await haushalte
            .find({ mitgliedIds: alsObjectId(nutzerId) })
            .sort({ name: 1 })
            .collation(DEUTSCHE_SORTIERUNG)
            .toArray()
        return dokumente.map(alsHaushalt)
    },

    // Liefert den Haushalt nur, wenn die Person Mitglied ist
    async findeFuerNutzer(haushaltId, nutzerId) {
        const objectId = alsObjectId(haushaltId)
        if (!objectId) return null
        const dokument = await haushalte.findOne({ _id: objectId, mitgliedIds: alsObjectId(nutzerId) })
        return dokument ? alsHaushalt(dokument) : null
    },

    async legeAn({ id, name, mitgliedIds }) {
        const dokument = { _id: alsObjectId(id), name, mitgliedIds: mitgliedIds.map(alsObjectId) }
        await haushalte.insertOne(dokument)
        return alsHaushalt(dokument)
    },

    async benenneUm(haushaltId, name) {
        return aendere(haushaltId, { $set: { name } })
    },

    async entferneMitglied(haushaltId, nutzerId) {
        return aendere(haushaltId, { $pull: { mitgliedIds: alsObjectId(nutzerId) } })
    },

    // Löscht nur, wenn wirklich niemand mehr Mitglied ist
    async loescheWennLeer(haushaltId) {
        const ergebnis = await haushalte.deleteOne({
            _id: alsObjectId(haushaltId),
            mitgliedIds: { $size: 0 },
        })
        return ergebnis.deletedCount === 1
    },
}