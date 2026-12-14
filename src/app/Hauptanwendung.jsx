import { useState } from 'react'
import { Einzellayout } from './layout/Einzellayout'
import { Ladeanzeige } from '../shared/ui/Ladeanzeige'
import { HaushalteContext } from './HaushalteContext'
import { useSitzung } from './SitzungContext'
import { Haushaltsansicht } from './Haushaltsansicht'
import { useHaushaltsverwaltung } from '../features/haushalte/useHaushaltsverwaltung'
import { LADESTATUS } from '../shared/hooks/useServerdaten'
import { Einstiegsseite } from '../features/haushalte/Einstiegsseite'
import { Ladefehlerseite } from '../shared/seiten/Ladefehlerseite'
import { heuteAlsIsoDatum } from '../shared/lib/datum'
import { ZEITRAUMARTEN } from '../features/auswertung/zeitraum'

export function Hauptanwendung() {
    const { zugang, nutzer, meldeAb } = useSitzung()
    const verwaltung = useHaushaltsverwaltung(zugang, nutzer.id)
    const [zeitraum, setZeitraum] = useState(() => ({
        art: ZEITRAUMARTEN.MONAT,
        bezugsdatum: heuteAlsIsoDatum(),
    }))

    if (verwaltung.status === LADESTATUS.LAEDT) {
        return (
            <Einzellayout>
                <Ladeanzeige text="Haushalte werden geladen …" />
            </Einzellayout>
        )
    }

    if (verwaltung.status === LADESTATUS.FEHLER) {
        return (
            <Einzellayout>
                <Ladefehlerseite onErneutVersuchen={verwaltung.ladeErneut} onAbmelden={meldeAb} />
            </Einzellayout>
        )
    }

    if (!verwaltung.aktiverHaushalt) {
        return (
            <Einzellayout>
                <Einstiegsseite onHaushaltAnlegen={verwaltung.legeHaushaltAn} onAbmelden={meldeAb} />
            </Einzellayout>
        )
    }

    return (
        <HaushalteContext value={verwaltung}>
            <Haushaltsansicht
                key={verwaltung.aktiverHaushalt.id}
                zeitraum={zeitraum}
                onZeitraumAenderung={setZeitraum}
            />
        </HaushalteContext>
    )
}