import { Balkendiagramm } from '../components/auswertung/Balkendiagramm'
import { Personenanteile } from '../components/auswertung/Personenanteile'
import { Zeitraumsteuerung } from '../components/auswertung/Zeitraumsteuerung'
import { Karte } from '../components/ui/Karte'
import { filtereNachZeitraum } from '../utils/ausgaben'
import { berechneGesamtbetrag, berechnePersonenSummen, berechneVeraenderung } from '../utils/berechnungen'
import { formatiereEuro, formatiereVeraenderung } from '../utils/format'
import { beschreibeZeitraum, ermittleVerlauf, verschiebeZeitraum } from '../utils/zeitraum'
import './Statistikseite.css'

function summiereZeitraum(ausgaben, zeitraum) {
    return berechneGesamtbetrag(filtereNachZeitraum(ausgaben, zeitraum))
}

function beschreibeVergleich(summe, summeVorher, vorzeitraum) {
    const veraenderung = berechneVeraenderung(summe, summeVorher)
    const zeitangabe = beschreibeZeitraum(vorzeitraum)
    if (veraenderung === null) {
        return `Keine Ausgaben ${zeitangabe}`
    }
    return `${formatiereVeraenderung(veraenderung)} gegenüber ${formatiereEuro(summeVorher)} ${zeitangabe}`
}

function berechneAnteileNachPerson(ausgaben, mitglieder, ehemaligeMitglieder) {
    return [
        ...berechnePersonenSummen(ausgaben, mitglieder),
        ...berechnePersonenSummen(ausgaben, ehemaligeMitglieder).filter((person) => person.betrag > 0),
    ]
}

export function Statistikseite({ ausgaben, mitglieder, ehemaligeMitglieder = [], zeitraum, onZeitraumAenderung }) {
    const ausgabenImZeitraum = filtereNachZeitraum(ausgaben, zeitraum)
    const summe = berechneGesamtbetrag(ausgabenImZeitraum)
    const vorzeitraum = verschiebeZeitraum(zeitraum, -1)
    const summeVorher = summiereZeitraum(ausgaben, vorzeitraum)
    const personen = berechneAnteileNachPerson(ausgabenImZeitraum, mitglieder, ehemaligeMitglieder)

    const verlauf = ermittleVerlauf(zeitraum).map((abschnitt) => ({
        ...abschnitt,
        id: abschnitt.zeitraum.bezugsdatum,
        betrag: summiereZeitraum(ausgaben, abschnitt.zeitraum),
    }))

    return (
        <div className="statistikseite">
            <h1 className="seitentitel">Statistik</h1>
            <Zeitraumsteuerung zeitraum={zeitraum} onAenderung={onZeitraumAenderung} />

            <div className="statistikseite__karten">
                <Karte titel="Verlauf" className="statistikseite__verlauf">
                    <Balkendiagramm eintraege={verlauf} beschriftung="Ausgaben im Verlauf" />
                </Karte>

                <Karte titel="Vergleich">
                    <p className="statistikseite__summe">{formatiereEuro(summe)}</p>
                    <p className="statistikseite__hinweis">Ausgaben {beschreibeZeitraum(zeitraum)}</p>
                    <p className="statistikseite__hinweis">
                        {beschreibeVergleich(summe, summeVorher, vorzeitraum)}
                    </p>
                </Karte>

                <Karte titel="Nach Person">
                    <Personenanteile personen={personen} gesamtbetrag={summe} />
                </Karte>
            </div>
        </div>
    )
}