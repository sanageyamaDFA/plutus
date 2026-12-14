import { useState } from 'react'
import { useHaushalte } from '../HaushalteContext'
import { useSitzung } from '../SitzungContext'
import { Haushaltsformular } from '../../features/haushalte/Haushaltsformular'
import { Haushaltsauswahl } from '../../features/haushalte/Haushaltsauswahl'
import { Kopfzeile } from './Kopfzeile'
import { Navigationsleiste } from './Navigationsleiste'
import { Seitenmenue } from './Seitenmenue'
import './Mainlayout.css'

const DIALOGE = Object.freeze({
    MENUE: 'menue',
    HAUSHALTSAUSWAHL: 'haushaltsauswahl',
    NEUER_HAUSHALT: 'neuer-haushalt',
})

export function Mainlayout({ mitglieder, aktiveSeite, onNavigation, onNeueAusgabe, children }) {
    const { nutzer, meldeAb } = useSitzung()
    const { haushalte, aktiverHaushalt, waehleHaushalt, legeHaushaltAn } = useHaushalte()
    const [offenerDialog, setOffenerDialog] = useState(null)

    function schliesse(dialog) {
        setOffenerDialog((aktuell) => (aktuell === dialog ? null : aktuell))
    }

    function wechsleHaushalt(haushaltId) {
        setOffenerDialog(null)
        waehleHaushalt(haushaltId)
    }

    return (
        <div className="mainlayout">
            <div className="mainlayout__kopf">
                <Kopfzeile
                    haushaltsName={aktiverHaushalt.name}
                    mitglieder={mitglieder}
                    onMenueOeffnen={() => setOffenerDialog(DIALOGE.MENUE)}
                    onHaushaltsauswahlOeffnen={() => setOffenerDialog(DIALOGE.HAUSHALTSAUSWAHL)}
                />
            </div>
            <main className="mainlayout__inhalt">{children}</main>
            <div className="mainlayout__navigation">
                <Navigationsleiste
                    aktiveSeite={aktiveSeite}
                    onNavigation={onNavigation}
                    onNeueAusgabe={onNeueAusgabe}
                />
            </div>

            <Seitenmenue
                offen={offenerDialog === DIALOGE.MENUE}
                nutzer={nutzer}
                onAbmelden={meldeAb}
                onSchliessen={() => schliesse(DIALOGE.MENUE)}
            />
            <Haushaltsauswahl
                offen={offenerDialog === DIALOGE.HAUSHALTSAUSWAHL}
                haushalte={haushalte}
                aktiveId={aktiverHaushalt.id}
                onAuswahl={wechsleHaushalt}
                onNeuerHaushalt={() => setOffenerDialog(DIALOGE.NEUER_HAUSHALT)}
                onSchliessen={() => schliesse(DIALOGE.HAUSHALTSAUSWAHL)}
            />
            {offenerDialog === DIALOGE.NEUER_HAUSHALT && (
                // Nach dem Anlegen wechselt die App in den neuen Haushalt und baut die Ansicht neu auf
                <Haushaltsformular
                    titel="Neuer Haushalt"
                    bestaetigung="Anlegen"
                    onSpeichern={legeHaushaltAn}
                    onSchliessen={() => schliesse(DIALOGE.NEUER_HAUSHALT)}
                />
            )}
        </div>
    )
}