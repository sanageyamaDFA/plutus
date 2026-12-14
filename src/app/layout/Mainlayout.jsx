import { useState } from 'react'
import { useHaushalte } from '../HaushalteContext'
import { useSitzung } from '../SitzungContext'
import { Haushaltsformular } from '../../features/haushalte/Haushaltsformular'
import { Haushaltswahl } from '../../features/haushalte/Haushaltswahl'
import { Kopfzeile } from './Kopfzeile'
import { Navigationsleiste } from './Navigationsleiste'
import { Seitenmenue } from './Seitenmenue'
import './Mainlayout.css'

const DIALOGE = Object.freeze({
    MENUE: 'menue',
    HAUSHALTSWAHL: 'haushaltswahl',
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
                    onHaushaltswahlOeffnen={() => setOffenerDialog(DIALOGE.HAUSHALTSWAHL)}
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
            <Haushaltswahl
                offen={offenerDialog === DIALOGE.HAUSHALTSWAHL}
                haushalte={haushalte}
                aktiveId={aktiverHaushalt.id}
                onAuswahl={wechsleHaushalt}
                onNeuerHaushalt={() => setOffenerDialog(DIALOGE.NEUER_HAUSHALT)}
                onSchliessen={() => schliesse(DIALOGE.HAUSHALTSWAHL)}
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