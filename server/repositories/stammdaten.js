import { datenbank } from '../datenbank.js'
import { alsObjectId, alsText } from './objectIds.js'

const haushalte = datenbank.collection('haushalte')
const mitglieder = datenbank.collection('mitglieder')
const kategorien = datenbank.collection('kategorien')

// Nur die Felder, die die API nach außen gibt
function alsHaushalt(dokument) {
    return { id: alsText(dokument._id), name: dokument.name }
}

export function alsMitglied(dokument) {
    return {
        id: alsText(dokument._id),
        name: dokument.name,
        initial: dokument.initial,
        farbe: dokument.farbe,
        email: dokument.email,
    }
}

function alsKategorie(dokument) {
    return {
        id: alsText(dokument._id),
        name: dokument.name,
        symbol: dokument.symbol,
        farbe: dokument.farbe,
    }
}

export const stammdatenRepository = {
    async findeHaushalt(haushaltId) {
        const dokument = await haushalte.findOne({ _id: alsObjectId(haushaltId) })
        return dokument ? alsHaushalt(dokument) : null
    },

    async findeMitglieder(haushaltId) {
        const dokumente = await mitglieder.find({ haushaltId: alsObjectId(haushaltId) }).toArray()
        return dokumente.map(alsMitglied)
    },

    async findeKategorien(haushaltId) {
        const dokumente = await kategorien
            .find({ haushaltId: alsObjectId(haushaltId) })
            .sort({ _id: 1 })
            .toArray()
        return dokumente.map(alsKategorie)
    },

    async findeZugang(email) {
        const dokument = await mitglieder.findOne({ email })
        if (!dokument) return null
        return {
            mitglied: alsMitglied(dokument),
            haushaltId: alsText(dokument.haushaltId),
            passwortHash: dokument.passwortHash,
        }
    },
}