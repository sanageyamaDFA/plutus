import { pruefePasswort } from '../auth/passwoerter.js'
import { stammdatenRepository } from '../repositories/stammdaten.js'

const PRAEFIX = 'Basic '

function leseZugangsdaten(req) {
    const header = req.get('Authorization') ?? ''
    if (!header.startsWith(PRAEFIX)) return null

    const dekodiert = Buffer.from(header.slice(PRAEFIX.length), 'base64').toString('utf8')
    // Am ersten Doppelpunkt trennen: Das Passwort darf selbst Doppelpunkte enthalten
    const trenner = dekodiert.indexOf(':')
    if (trenner === -1) return null

    return {
        email: dekodiert.slice(0, trenner).trim().toLowerCase(),
        passwort: dekodiert.slice(trenner + 1),
    }
}

function verweigere(res) {
    // Bewusst ohne Header „WWW-Authenticate“, sonst öffnet der Browser ein eigenes Anmeldefenster
    return res.status(401).json({ fehler: 'Anmeldung erforderlich.' })
}

export async function pruefeAnmeldung(req, res, next) {
    const zugangsdaten = leseZugangsdaten(req)
    if (!zugangsdaten) return verweigere(res)

    const zugang = await stammdatenRepository.findeZugang(zugangsdaten.email)
    if (!zugang) return verweigere(res)

    const istPasswortRichtig = await pruefePasswort(zugangsdaten.passwort, zugang.passwortHash)
    if (!istPasswortRichtig) return verweigere(res)

    req.mitglied = zugang.mitglied
    req.haushaltId = zugang.haushaltId
    next()
}