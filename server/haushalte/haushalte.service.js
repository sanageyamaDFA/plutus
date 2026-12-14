import { STANDARDKATEGORIEN } from '../kategorien/standardkategorien.js'
import { ausgabenRepository } from '../ausgaben/ausgaben.repository.js'
import { haushalteRepository } from './haushalte.repository.js'
import { kategorienRepository } from '../kategorien/kategorien.repository.js'
import { nutzerRepository } from '../nutzer/nutzer.repository.js'

// Ohne Transaktionen ist die Reihenfolge der Schritte so gewählt, dass ein Abbruch
// mittendrin nur Daten hinterlässt, die zu keinem sichtbaren Haushalt gehören.

export async function legeHaushaltAn(name, nutzerId) {
    const haushaltId = haushalteRepository.erzeugeId()
    await kategorienRepository.legeMehrereAn(haushaltId, STANDARDKATEGORIEN)
    return haushalteRepository.legeAn({ id: haushaltId, name, mitgliedIds: [nutzerId] })
}

export async function ladeHaushaltsdetails(haushalt) {
    const zahlerIds = await ausgabenRepository.findeZahlerIds(haushalt.id)
    const ehemaligeIds = zahlerIds.filter((id) => !haushalt.mitgliedIds.includes(id))

    const [mitglieder, ehemaligeMitglieder] = await Promise.all([
        nutzerRepository.findeMehrere(haushalt.mitgliedIds),
        nutzerRepository.findeMehrere(ehemaligeIds),
    ])
    return { id: haushalt.id, name: haushalt.name, mitglieder, ehemaligeMitglieder }
}

export async function verlasseHaushalt(haushaltId, nutzerId) {
    const haushalt = await haushalteRepository.entferneMitglied(haushaltId, nutzerId)
    if (haushalt?.mitgliedIds.length === 0) {
        await loescheVerlassenenHaushalt(haushaltId)
    }
}

async function loescheVerlassenenHaushalt(haushaltId) {
    const wurdeGeloescht = await haushalteRepository.loescheWennLeer(haushaltId)
    if (!wurdeGeloescht) return

    await Promise.all([
        ausgabenRepository.loescheAlle(haushaltId),
        kategorienRepository.loescheAlle(haushaltId),
    ])
}