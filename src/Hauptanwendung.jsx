import { useState } from 'react'
import { Einzelseite } from './components/layout/Einzelseite'
import { Ladeanzeige } from './components/ui/Ladeanzeige'
import { Haushaltsansicht } from './Haushaltsansicht'
import { useHaushalte } from './hooks/useHaushalte'
import { LADESTATUS } from './hooks/useServerdaten'
import { KeinHaushaltseite } from './pages/KeinHaushaltseite'
import { Ladefehlerseite } from './pages/Ladefehlerseite'
import { heuteAlsIsoDatum } from './utils/datum'
import { ZEITRAUMARTEN } from './utils/zeitraum'

export function Hauptanwendung({ zugang, nutzer, onAbmelden }) {
    const haushalte = useHaushalte(zugang, nutzer.id)
    const [zeitraum, setZeitraum] = useState(() => ({
        art: ZEITRAUMARTEN.MONAT,
        bezugsdatum: heuteAlsIsoDatum(),
    }))

    if (haushalte.status === LADESTATUS.LAEDT) {
        return (
            <Einzelseite>
                <Ladeanzeige text="Haushalte werden geladen …" />
            </Einzelseite>
        )
    }

    if (haushalte.status === LADESTATUS.FEHLER) {
        return (
            <Einzelseite>
                <Ladefehlerseite onErneutVersuchen={haushalte.ladeErneut} onAbmelden={onAbmelden} />
            </Einzelseite>
        )
    }

    if (!haushalte.aktiverHaushalt) {
        return (
            <Einzelseite>
                <KeinHaushaltseite onAbmelden={onAbmelden} />
            </Einzelseite>
        )
    }

    return (
        <Haushaltsansicht
            key={haushalte.aktiverHaushalt.id}
            zugang={zugang}
            nutzer={nutzer}
            haushaltId={haushalte.aktiverHaushalt.id}
            haushalte={haushalte.haushalte}
            onHaushaltWechsel={haushalte.waehleHaushalt}
            zeitraum={zeitraum}
            onZeitraumAenderung={setZeitraum}
            onAbmelden={onAbmelden}
        />
    )
}