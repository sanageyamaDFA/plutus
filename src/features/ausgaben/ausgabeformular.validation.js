import { leseBetrag } from '../../shared/lib/zahlenformat'

export function pruefeAusgabeEingaben(eingaben) {
    const fehler = {}
    const betrag = leseBetrag(eingaben.betrag)

    if (betrag === null) {
        fehler.betrag = 'Gib einen Betrag ein.'
    } else if (betrag === 0) {
        fehler.betrag = 'Der Betrag muss größer als 0 sein.'
    }

    if (eingaben.beschreibung.trim() === '') {
        fehler.beschreibung = 'Gib an, wofür die Ausgabe war.'
    }

    if (eingaben.datum === '') {
        fehler.datum = 'Wähle ein Datum.'
    }

    return fehler
}
