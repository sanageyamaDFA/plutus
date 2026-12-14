import { datenbank } from '../shared/datenbank.js'
import { alsObjectId, alsText } from '../shared/objectIds.js'

const nutzer = datenbank.collection('nutzer')

function alsNutzer(dokument) {
    return {
        id: alsText(dokument._id),
        name: dokument.name,
        initial: dokument.initial,
        farbe: dokument.farbe,
        email: dokument.email,
    }
}

export const nutzerRepository = {
    async findeZugang(email) {
        const dokument = await nutzer.findOne({ email })
        if (!dokument) return null
        return { nutzer: alsNutzer(dokument), passwortHash: dokument.passwortHash }
    },

    async findeMehrere(ids) {
        const dokumente = await nutzer
            .find({ _id: { $in: ids.map(alsObjectId) } })
            .sort({ name: 1 })
            .toArray()
        return dokumente.map(alsNutzer)
    },
}