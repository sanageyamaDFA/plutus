import { datenbank } from "../datenbank.js"

// Platzhalter -- Anfragen gehören zum ersten Haushalt der Datenbank
export async function setzeBeispielhaushalt(req, res, next) {
    const haushalt = await datenbank.collection('haushalte').findOne()
    if (!haushalt) {
        console.error('Kein Haushalt in der Datenbank gefunden. Bitte "npm run seed" ausführen.')
        return res.status(500).json({ fehler: 'Kein Haushalt in der Datenbank vorhanden.' })
    }
    req.haushaltId = haushalt._id.toHexString()
    next()
}