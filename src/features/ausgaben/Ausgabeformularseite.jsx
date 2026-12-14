import { X } from "lucide-react";
import { useId, useState } from 'react'
import { Aktionsleiste } from '../../shared/ui/Aktionsleiste'
import { Button } from '../../shared/ui/Button'
import { Eingabefeld } from '../../shared/ui/Eingabefeld'
import { Fehlermeldung } from '../../shared/ui/Fehlermeldung'
import { Kategorieauswahl } from '../kategorien/Kategorieauswahl'
import { Segmentauswahl } from '../../shared/ui/Segmentauswahl'
import { formuliereFehlermeldung } from '../../shared/api/apiClient'
import { pruefeAusgabeEingaben } from './ausgabeformular.validation'
import { betragAlsEingabe, leseBetrag } from '../../shared/lib/zahlenformat'
import { findeNachId } from '../../shared/lib/listen'
import { heuteAlsIsoDatum } from '../../shared/lib/datum'
import './Ausgabeformularseite.css'

function erstelleAnfangswerte(ausgabe, kategorien, aktuellesMitgliedId) {
    if (ausgabe) {
        return {
            betrag: betragAlsEingabe(ausgabe.betrag),
            beschreibung: ausgabe.beschreibung,
            kategorieId: ausgabe.kategorieId,
            datum: ausgabe.datum,
            bezahltVon: ausgabe.bezahltVon,
            notiz: ausgabe.notiz
        }
    }
    return {
        betrag: '',
        beschreibung: '',
        kategorieId: kategorien[0].id,
        datum: heuteAlsIsoDatum(),
        bezahltVon: aktuellesMitgliedId,
        notiz: '',
    }
}

function erstelleZahleroptionen(mitglieder, ehemaligeMitglieder, bisherigerZahlerId) {
    const optionen = mitglieder.map((mitglied) => ({ wert: mitglied.id, label: mitglied.name }))
    const ehemalig = findeNachId(ehemaligeMitglieder, bisherigerZahlerId)
    if (ehemalig) {
        optionen.push({ wert: ehemalig.id, label: `${ehemalig.name} (ehem.)` })
    }
    return optionen
}

export function Ausgabeformularseite({
    ausgabe,
    kategorien,
    mitglieder,
    ehemaligeMitglieder = [],
    aktuellesMitgliedId,
    onSpeichern,
    onSchliessen,
}) {
    const istBearbeitung = ausgabe !== undefined
    const [eingaben, setEingaben] = useState(() =>
        erstelleAnfangswerte(ausgabe, kategorien, aktuellesMitgliedId),
    )
    const [fehler, setFehler] = useState({})
    const [istSpeichernd, setIstSpeichernd] = useState(false)
    const [speicherfehler, setSpeicherfehler] = useState(null)
    const betragId = useId()
    const betragFehlerId = `${betragId}-fehler`

    function aendere(feld, wert) {
        setEingaben((bisher) => ({ ...bisher, [feld]: wert }))
        setFehler((bisher) => ({ ...bisher, [feld]: undefined }))
    }

    async function speichere(ereignis) {
        ereignis.preventDefault()

        const gefundeneFehler = pruefeAusgabeEingaben(eingaben)
        if (Object.keys(gefundeneFehler).length > 0) {
            setFehler(gefundeneFehler)
            return
        }

        setIstSpeichernd(true)
        setSpeicherfehler(null)
        try {
            await onSpeichern({
                betrag: leseBetrag(eingaben.betrag),
                beschreibung: eingaben.beschreibung.trim(),
                kategorieId: eingaben.kategorieId,
                datum: eingaben.datum,
                bezahltVon: eingaben.bezahltVon,
                notiz: eingaben.notiz.trim(),
            })
        } catch (fehler) {
            setSpeicherfehler(formuliereFehlermeldung(fehler))
            setIstSpeichernd(false)
        }
    }

    const zahleroptionen = erstelleZahleroptionen(mitglieder, ehemaligeMitglieder, ausgabe?.bezahltVon)

    return (
        <form className="ausgabeformularseite" onSubmit={speichere} noValidate>
            <header className="ausgabeformularseite__kopf">
                <button
                    type="button"
                    className="ausgabeformularseite__schliessen"
                    aria-label="Schließen ohne zu speichern"
                    onClick={onSchliessen}
                >
                    <X />
                </button>
                <h1 className="ausgabeformularseite__titel">
                    {istBearbeitung ? 'Ausgabe bearbeiten' : 'Neue Ausgabe'}
                </h1>
            </header>

            <div className="ausgabeformularseite__betrag">
                <label htmlFor={betragId} className="visuell-versteckt">
                    Betrag in Euro
                </label>
                <input
                    id={betragId}
                    className="ausgabeformularseite__betrag-eingabe"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="0,00"
                    value={eingaben.betrag}
                    aria-invalid={fehler.betrag ? true : undefined}
                    aria-describedby={fehler.betrag ? betragFehlerId : undefined}
                    onChange={(ereignis) => aendere('betrag', ereignis.target.value)}
                />
                <span className="ausgabeformularseite__waehrung" aria-hidden="true">
                    €
                </span>
            </div>
            {fehler.betrag && (
                <p id={betragFehlerId} className="ausgabeformularseite__betragsfehler">
                    {fehler.betrag}
                </p>
            )}

            <Eingabefeld
                label="Beschreibung"
                placeholder="z. B. Rewe"
                value={eingaben.beschreibung}
                fehler={fehler.beschreibung}
                onChange={(ereignis) => aendere('beschreibung', ereignis.target.value)}
            />

            <Kategorieauswahl
                kategorien={kategorien}
                gewaehlteId={eingaben.kategorieId}
                onAuswahl={(kategorieId) => aendere('kategorieId', kategorieId)}
            />

            <Eingabefeld
                label="Datum"
                type="date"
                value={eingaben.datum}
                fehler={fehler.datum}
                onChange={(ereignis) => aendere('datum', ereignis.target.value)}
            />

            {zahleroptionen.length > 1 && (
                <Segmentauswahl
                    legende="Bezahlt von"
                    optionen={zahleroptionen}
                    gewaehlterWert={eingaben.bezahltVon}
                    onAuswahl={(mitgliedId) => aendere('bezahltVon', mitgliedId)}
                />
            )}

            <Eingabefeld
                label="Notiz (optional)"
                placeholder="Notiz hinzufügen"
                value={eingaben.notiz}
                onChange={(ereignis) => aendere('notiz', ereignis.target.value)}
            />

            {speicherfehler && <Fehlermeldung>{speicherfehler}</Fehlermeldung>}

            <Aktionsleiste>
                <Button type="submit" disabled={istSpeichernd}>
                    {istSpeichernd ? 'Wird gespeichert …' : istBearbeitung ? 'Änderungen speichern' : 'Speichern'}
                </Button>
            </Aktionsleiste>
        </form>
    )
}