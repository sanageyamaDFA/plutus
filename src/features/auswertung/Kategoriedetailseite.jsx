import { Ausgabenliste } from '../ausgaben/Ausgabenliste'
import { KategorieSymbol } from '../kategorien/KategorieSymbol'
import { ZurueckButton } from '../../shared/ui/ZurueckButton'
import { sortiereNeuesteZuerst } from '../ausgaben/ausgabenAbfragen'
import { berechneAnteil, berechneGesamtbetrag } from './berechnungen'
import { formatiereEuro } from '../../shared/lib/zahlenformat'
import { beschreibeZeitraum, filtereNachZeitraum } from './zeitraum'
import './Kategoriedetailseite.css'

export function Kategoriedetailseite({
    kategorie,
    ausgaben,
    kategorien,
    personen,
    zeitraum,
    onZurueck,
    onAusgabeAuswahl,
}) {
    const ausgabenImZeitraum = filtereNachZeitraum(ausgaben, zeitraum)
    const ausgabenDerKategorie = sortiereNeuesteZuerst(
        ausgabenImZeitraum.filter((ausgabe) => ausgabe.kategorieId === kategorie.id),
    )
    const summe = berechneGesamtbetrag(ausgabenDerKategorie)
    const anteil = berechneAnteil(summe, berechneGesamtbetrag(ausgabenImZeitraum))
    const beschreibung = beschreibeZeitraum(zeitraum)

    return (
        <>
            <ZurueckButton onClick={onZurueck} />

            <header className="kategoriedetailseite__kopf">
                <KategorieSymbol symbol={kategorie.symbol} farbe={kategorie.farbe} groesse="gross" />
                <h1 className="kategoriedetailseite__titel">{kategorie.name}</h1>
                <p className="kategoriedetailseite__zusammenfassung">
                    {formatiereEuro(summe)} {beschreibung} · {Math.round(anteil)} %
                </p>
            </header>

            <section>
                <h2 className="abschnittstitel">Ausgaben {beschreibung}</h2>
                {ausgabenDerKategorie.length === 0 ?
                    (
                        <p className="leerhinweis">
                            Für diesen Zeitraum gibt es in dieser Kategorie keine Ausgaben.
                        </p>
                    ) :
                    (
                        <Ausgabenliste
                            ausgaben={ausgabenDerKategorie}
                            kategorien={kategorien}
                            personen={personen}
                            onAuswahl={onAusgabeAuswahl}
                        />
                    )}
            </section>
        </>
    )
}