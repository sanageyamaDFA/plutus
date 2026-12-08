import { datenbank } from '../datenbank.js'
import { alsObjectId, alsText } from './objectIds.js'

const haushalte = datenbank.collection('haushalte')

function alsHaushalt(dokument) {
    return {
        id: alsText(dokument._id),
        name: dokument.name,
        mitgliedIds: dokument.mitgliedIds.map(alsText),
    }
}

export const haushaltRepository = {
    async findeAlleFuerNutzer(nutzerId) {
        const dokumente = await haushalte
            .find({ mitgliedIds: alsObjectId(nutzerId) })
            .sort({ name: 1 })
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
}