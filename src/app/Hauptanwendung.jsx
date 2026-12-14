import { useState } from 'react'
import { Einzelseite } from './layout/Einzelseite'
import { Ladeanzeige } from '../shared/ui/Ladeanzeige'
import { HaushalteContext } from './HaushalteContext'
import { useSitzung } from './SitzungContext'
import { Haushaltsansicht } from './Haushaltsansicht'
import { useHaushaltsverwaltung } from '../features/haushalte/useHaushaltsverwaltung'
import { LADESTATUS } from '../shared/hooks/useServerdaten'
import { KeinHaushaltseite } from '../features/haushalte/KeinHaushaltseite'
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
            <Einzelseite>
                <Ladeanzeige text="Haushalte werden geladen …" />
            </Einzelseite>
        )
    }

    if (verwaltung.status === LADESTATUS.FEHLER) {
        return (
            <Einzelseite>
                <Ladefehlerseite onErneutVersuchen={verwaltung.ladeErneut} onAbmelden={meldeAb} />
            </Einzelseite>
        )
    }

    if (!verwaltung.aktiverHaushalt) {
        return (
            <Einzelseite>
                <KeinHaushaltseite onHaushaltAnlegen={verwaltung.legeHaushaltAn} onAbmelden={meldeAb} />
            </Einzelseite>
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