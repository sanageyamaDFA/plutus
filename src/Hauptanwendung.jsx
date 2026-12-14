import { useState } from 'react'
import { Einzelseite } from './components/layout/Einzelseite'
import { Ladeanzeige } from './components/ui/Ladeanzeige'
import { HaushalteContext } from './context/HaushalteContext'
import { useSitzung } from './context/SitzungContext'
import { Haushaltsansicht } from './Haushaltsansicht'
import { useHaushaltsverwaltung } from './hooks/useHaushaltsverwaltung'
import { LADESTATUS } from './hooks/useServerdaten'
import { KeinHaushaltseite } from './pages/KeinHaushaltseite'
import { Ladefehlerseite } from './pages/Ladefehlerseite'
import { heuteAlsIsoDatum } from './utils/datum'
import { ZEITRAUMARTEN } from './utils/zeitraum'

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