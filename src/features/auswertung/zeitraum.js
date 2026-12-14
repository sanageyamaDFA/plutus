import { alsIsoDatum, ausIsoDatum } from '../../shared/lib/datum'


const TAG_MONAT_JAHR = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'short', year: 'numeric' })
const TAG_MONAT = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'short' })
const TAG_UND_MONAT_ZAHL = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'numeric' })
const MONAT_JAHR = new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric' })

const MONAT = new Intl.DateTimeFormat('de-DE', { month: 'long' })
const MONAT_BUCHSTABE = new Intl.DateTimeFormat('de-DE', { month: 'narrow' })
const MONAT_KURZ = new Intl.DateTimeFormat('de-DE', { month: 'short' })

const ANZAHL_VERLAUFSABSCHNITTE = 6

export const ZEITRAUMARTEN = Object.freeze({
    WOCHE: 'woche',
    MONAT: 'monat',
    JAHR: 'jahr',
})

const VERLAUFSARTEN = {
    [ZEITRAUMARTEN.WOCHE]: { abschnitte: letzteAbschnitte, kurzform: TAG_UND_MONAT_ZAHL, letzterHervorgehoben: true },
    [ZEITRAUMARTEN.MONAT]: { abschnitte: letzteAbschnitte, kurzform: MONAT_KURZ, letzterHervorgehoben: true },
    [ZEITRAUMARTEN.JAHR]: { abschnitte: monateDesJahres, kurzform: MONAT_BUCHSTABE, letzterHervorgehoben: false },
}


function ermittleDaten(zeitraum) {
    const { start, ende } = berechneGrenzen(zeitraum)
    const letzterTag = ausIsoDatum(ende)
    letzterTag.setDate(letzterTag.getDate() - 1)
    return { erster: ausIsoDatum(start), letzter: letzterTag }
}

// Überschrift der Auswahl, z. B. „9.–15. Nov. 2026“, „November 2026“, „2026“
export function formatiereZeitraum(zeitraum) {
    const { erster, letzter } = ermittleDaten(zeitraum)
    if (zeitraum.art === ZEITRAUMARTEN.WOCHE) return TAG_MONAT_JAHR.formatRange(erster, letzter)
    if (zeitraum.art === ZEITRAUMARTEN.MONAT) return MONAT_JAHR.format(erster)
    return String(erster.getFullYear())
}

// Für Sätze wie „Ausgaben im November“ oder „Ausgaben vom 9.–15. Nov“
export function beschreibeZeitraum(zeitraum) {
    const { erster, letzter } = ermittleDaten(zeitraum)
    if (zeitraum.art === ZEITRAUMARTEN.WOCHE) return `vom ${TAG_MONAT.formatRange(erster, letzter)}`
    if (zeitraum.art === ZEITRAUMARTEN.MONAT) return `im ${MONAT.format(erster)}`
    return `im Jahr ${erster.getFullYear()}`
}

export function berechneGrenzen({ art, bezugsdatum }) {
    const datum = ausIsoDatum(bezugsdatum)
    const jahr = datum.getFullYear()
    const monat = datum.getMonth()

    switch (art) {
        case ZEITRAUMARTEN.WOCHE: {
            const tageSeitMontag = (datum.getDay() + 6) % 7
            const start = new Date(jahr, monat, datum.getDate() - tageSeitMontag)
            const ende = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7)
            return { start: alsIsoDatum(start), ende: alsIsoDatum(ende) }
        }
        case ZEITRAUMARTEN.MONAT:
            return {
                start: alsIsoDatum(new Date(jahr, monat, 1)),
                ende: alsIsoDatum(new Date(jahr, monat + 1, 1)),
            }
        case ZEITRAUMARTEN.JAHR:
            return {
                start: alsIsoDatum(new Date(jahr, 0, 1)),
                ende: alsIsoDatum(new Date(jahr + 1, 0, 1)),
            }
        default:
            throw new Error(`Unbekannte Zeitraumart: ${art}`)
    }
}

export function verschiebeZeitraum(zeitraum, schritte) {
    const neu = ausIsoDatum(berechneGrenzen(zeitraum).start)

    if (zeitraum.art === ZEITRAUMARTEN.WOCHE) {
        neu.setDate(neu.getDate() + 7 * schritte)
    } else if (zeitraum.art === ZEITRAUMARTEN.MONAT) {
        neu.setMonth(neu.getMonth() + schritte)
    } else {
        neu.setFullYear(neu.getFullYear() + schritte)
    }

    return { ...zeitraum, bezugsdatum: alsIsoDatum(neu) }
}

export function wechsleZeitraumart(zeitraum, art, heute) {
    const { start, ende } = berechneGrenzen(zeitraum)
    const enthaeltHeute = heute >= start && heute < ende
    return { art, bezugsdatum: enthaeltHeute ? heute : zeitraum.bezugsdatum }
}


function letzteAbschnitte(zeitraum) {
    return Array.from({ length: ANZAHL_VERLAUFSABSCHNITTE }, (_, index) =>
        verschiebeZeitraum(zeitraum, index - ANZAHL_VERLAUFSABSCHNITTE + 1),
    )
}

function monateDesJahres(zeitraum) {
    const jahr = ausIsoDatum(berechneGrenzen(zeitraum).start).getFullYear()
    return Array.from({ length: 12 }, (_, monat) => ({
        art: ZEITRAUMARTEN.MONAT,
        bezugsdatum: alsIsoDatum(new Date(jahr, monat, 1)),
    }))
}

export function ermittleVerlauf(zeitraum) {
    const verlaufsart = VERLAUFSARTEN[zeitraum.art]
    if (!verlaufsart) {
        throw new Error(`Unbekannte Zeitraumart: ${zeitraum.art}`)
    }

    const abschnitte = verlaufsart.abschnitte(zeitraum)
    return abschnitte.map((abschnitt, index) => ({
        zeitraum: abschnitt,
        kurzbeschriftung: verlaufsart.kurzform.format(ausIsoDatum(berechneGrenzen(abschnitt).start)),
        beschriftung: formatiereZeitraum(abschnitt),
        istHervorgehoben: verlaufsart.letzterHervorgehoben && index === abschnitte.length - 1,
    }))
}

export function filtereNachZeitraum(ausgaben, zeitraum) {
    const { start, ende } = berechneGrenzen(zeitraum)
    return ausgaben.filter((ausgabe) => ausgabe.datum >= start && ausgabe.datum < ende)
}
