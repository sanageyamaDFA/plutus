import { useState } from 'react'
import { Bestaetigungsdialog } from '../../shared/ui/Bestaetigungsdialog'
import { Aktionsleiste } from '../../shared/ui/Aktionsleiste'
import { Avatar } from '../../shared/ui/Avatar'
import { Button } from '../../shared/ui/Button'
import { Fehlermeldung } from '../../shared/ui/Fehlermeldung'
import { KategorieSymbol } from '../kategorien/KategorieSymbol'
import { formuliereFehlermeldung } from '../../shared/api/apiClient'
import { ZurueckButton } from '../../shared/ui/ZurueckButton'
import { formatiereDatum } from '../../shared/lib/datum'
import { formatiereEuro } from '../../shared/lib/zahlenformat'
import { findeNachId } from '../../shared/lib/listen'
import './Ausgabedetailseite.css'

function Detailzeile({ bezeichnung, children }) {
    return (
        <div className="ausgabedetailseite__zeile">
            <dt className="ausgabedetailseite__bezeichnung">{bezeichnung}</dt>
            <dd className="ausgabedetailseite__wert">{children}</dd>
        </div>
    )
}

export function Ausgabedetailseite({ ausgabe, kategorien, personen, onZurueck, onBearbeiten, onLoeschen }) {
    const [istLoeschdialogOffen, setIstLoeschdialogOffen] = useState(false)
    const [istLoeschend, setIstLoeschend] = useState(false)
    const [loeschfehler, setLoeschfehler] = useState(null)
    const kategorie = findeNachId(kategorien, ausgabe.kategorieId)
    const person = findeNachId(personen, ausgabe.bezahltVon)

    async function bestaetigeLoeschen() {
        setIstLoeschend(true)
        setLoeschfehler(null)
        try {
            await onLoeschen()
        } catch (fehler) {
            setLoeschfehler(formuliereFehlermeldung(fehler))
            setIstLoeschend(false)
            setIstLoeschdialogOffen(false)
        }
    }

    return (
        <>
            <ZurueckButton onClick={onZurueck} />

            <header className="ausgabedetailseite__kopf">
                <p className="ausgabedetailseite__betrag">{formatiereEuro(ausgabe.betrag)}</p>
                <h1 className="ausgabedetailseite__beschreibung">{ausgabe.beschreibung}</h1>
            </header>

            <dl className="ausgabedetailseite__karte">
                <Detailzeile bezeichnung="Kategorie">
                    <KategorieSymbol symbol={kategorie.symbol} farbe={kategorie.farbe} />
                    {kategorie.name}
                </Detailzeile>
                <Detailzeile bezeichnung="Datum">{formatiereDatum(ausgabe.datum)}</Detailzeile>
                <Detailzeile bezeichnung="Bezahlt von">
                    <Avatar initial={person.initial} name={person.name} farbe={person.farbe} />
                    {person.name}
                </Detailzeile>
                {ausgabe.notiz && <Detailzeile bezeichnung="Notiz">{ausgabe.notiz}</Detailzeile>}
            </dl>

            {loeschfehler && <Fehlermeldung>{loeschfehler}</Fehlermeldung>}

            <Aktionsleiste>
                <Button onClick={onBearbeiten}>Bearbeiten</Button>
                <Button variante="destruktiv-dezent" onClick={() => setIstLoeschdialogOffen(true)}>
                    Löschen
                </Button>
            </Aktionsleiste>

            <Bestaetigungsdialog
                offen={istLoeschdialogOffen}
                titel="Ausgabe löschen?"
                text={`Möchtest du „${ausgabe.beschreibung} – ${formatiereEuro(ausgabe.betrag)}“ wirklich löschen? Die Ausgabe wird für alle Mitglieder des Haushalts entfernt.`}
                bestaetigung={"Löschen"}
                istBeschaeftigt={istLoeschend}
                onBestaetigen={bestaetigeLoeschen}
                onSchliessen={() => setIstLoeschdialogOffen(false)}
            />
        </>
    )
}