import { useState } from 'react'
import { formuliereFehlermeldung } from '../api/client'
import { Haushaltsformular } from '../components/haushalte/Haushaltsformular'
import { Mitgliederliste } from '../components/haushalte/Mitgliederliste'
import { Bestaetigungsdialog } from '../components/ui/Bestaetigungsdialog'
import { Button } from '../components/ui/Button'
import { Fehlermeldung } from '../components/ui/Fehlermeldung'
import './Haushaltsseite.css'

const DIALOGE = Object.freeze({ UMBENENNEN: 'umbenennen', AUSTRITT: 'austritt' })

// Wer als Letzte:r geht, löscht den Haushalt; das soll die Oberfläche auch so nennen
function beschreibeAustritt(haushaltsname, istLetztesMitglied) {
    if (istLetztesMitglied) {
        return {
            aktion: 'Haushalt löschen',
            titel: 'Haushalt löschen?',
            text: `„${haushaltsname}“ wird mit allen Ausgaben und Kategorien endgültig gelöscht.`,
            bestaetigung: 'Löschen',
            laufend: 'Wird gelöscht …',
        }
    }
    return {
        aktion: 'Haushalt verlassen',
        titel: 'Haushalt verlassen?',
        text: `Du verlässt „${haushaltsname}“. Deine bisherigen Ausgaben bleiben für die anderen Mitglieder erhalten.`,
        bestaetigung: 'Verlassen',
        laufend: 'Wird verlassen …',
    }
}

export function Haushaltsseite({
    haushaltsname,
    mitglieder,
    ehemaligeMitglieder,
    nutzerId,
    onUmbenennen,
    onVerlassen,
}) {
    const [offenerDialog, setOffenerDialog] = useState(null)
    const [istAustretend, setIstAustretend] = useState(false)
    const [austrittsfehler, setAustrittsfehler] = useState(null)
    const austritt = beschreibeAustritt(haushaltsname, mitglieder.length === 1)

    function schliesseDialog() {
        setOffenerDialog(null)
    }

    async function benenneUm(name) {
        await onUmbenennen(name)
        schliesseDialog()
    }

    async function bestaetigeAustritt() {
        setIstAustretend(true)
        setAustrittsfehler(null)
        try {
            await onVerlassen()
        } catch (fehler) {
            setAustrittsfehler(formuliereFehlermeldung(fehler))
            setIstAustretend(false)
            schliesseDialog()
        }
    }

    return (
        <div className="haushaltsseite">
            <h1 className="seitentitel">{haushaltsname}</h1>

            <section className="haushaltsseite__abschnitt">
                <h2 className="abschnittstitel">Mitglieder</h2>
                <Mitgliederliste personen={mitglieder} nutzerId={nutzerId} />
            </section>

            {ehemaligeMitglieder.length > 0 && (
                <section className="haushaltsseite__abschnitt">
                    <h2 className="abschnittstitel">Ehemalige Mitglieder</h2>
                    <Mitgliederliste personen={ehemaligeMitglieder} />
                    <p className="haushaltsseite__hinweis">Ihre Ausgaben bleiben im Haushalt erhalten.</p>
                </section>
            )}

            {austrittsfehler && <Fehlermeldung>{austrittsfehler}</Fehlermeldung>}

            <div className="haushaltsseite__aktionen">
                <Button variante="sekundaer" onClick={() => setOffenerDialog(DIALOGE.UMBENENNEN)}>
                    Umbenennen
                </Button>
                <Button variante="destruktiv-dezent" onClick={() => setOffenerDialog(DIALOGE.AUSTRITT)}>
                    {austritt.aktion}
                </Button>
            </div>

            {offenerDialog === DIALOGE.UMBENENNEN && (
                <Haushaltsformular
                    titel="Haushalt umbenennen"
                    anfangsname={haushaltsname}
                    bestaetigung="Speichern"
                    onSpeichern={benenneUm}
                    onSchliessen={schliesseDialog}
                />
            )}

            <Bestaetigungsdialog
                offen={offenerDialog === DIALOGE.AUSTRITT}
                titel={austritt.titel}
                text={austritt.text}
                bestaetigung={austritt.bestaetigung}
                beschaeftigtText={austritt.laufend}
                istBeschaeftigt={istAustretend}
                onBestaetigen={bestaetigeAustritt}
                onSchliessen={schliesseDialog}
            />
        </div>
    )
}