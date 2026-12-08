import { haushaltRepository } from '../repositories/haushalte.js'

export async function pruefeMitgliedschaft(req, res, next) {
    const haushalt = await haushaltRepository.findeFuerNutzer(req.params.haushaltId, req.nutzer.id)
    if (!haushalt) {
        // Bewusst 404 statt 403: Fremde Haushalte sollen nicht einmal als vorhanden erkennbar sein
        return res.status(404).json({ fehler: 'Haushalt nicht gefunden.' })
    }

    req.haushalt = haushalt
    req.haushaltId = haushalt.id
    next()
}