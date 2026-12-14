import { datenbank } from '../shared/datenbank.js'
import { alsObjectId, alsText } from '../shared/objectIds.js'

const kategorien = datenbank.collection('kategorien')

function alsKategorie(dokument) {
    return {
        id: alsText(dokument._id),
        name: dokument.name,
        symbol: dokument.symbol,
        farbe: dokument.farbe,
    }
}

export const kategorienRepository = {
    async findeAlle(haushaltId) {
        const dokumente = await kategorien
            .find({ haushaltId: alsObjectId(haushaltId) })
            .sort({ _id: 1 })
            .toArray()
        return dokumente.map(alsKategorie)
    },

    async legeMehrereAn(haushaltId, vorlagen) {
        // Neue Objekte, weil insertMany jedem übergebenen Objekt eine _id hinzufügt
        const dokumente = vorlagen.map(({ name, symbol, farbe }) => ({
            haushaltId: alsObjectId(haushaltId),
            name,
            symbol,
            farbe,
        }))
        await kategorien.insertMany(dokumente)
    },

    async loescheAlle(haushaltId) {
        await kategorien.deleteMany({ haushaltId: alsObjectId(haushaltId) })
    },
}

