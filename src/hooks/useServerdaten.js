import { useEffect, useState } from 'react'

export const LADESTATUS = Object.freeze({
    LAEDT: 'laedt',
    BEREIT: 'bereit',
    FEHLER: 'fehler',
})

export function useServerdaten(lade, anfangswert) {
    const [daten, setDaten] = useState(anfangswert)
    const [status, setStatus] = useState(LADESTATUS.LAEDT)
    const [ladeversuch, setLadeversuch] = useState(0)

    useEffect(() => {
        let istVeraltet = false

        lade()
            .then((ergebnis) => {
                if (istVeraltet) return
                setDaten(ergebnis)
                setStatus(LADESTATUS.BEREIT)
            })
            .catch(() => {
                if (istVeraltet) return
                setStatus(LADESTATUS.FEHLER)
            })

        return () => {
            istVeraltet = true
        }
    }, [lade, ladeversuch])

    function ladeErneut() {
        setStatus(LADESTATUS.LAEDT)
        setLadeversuch((bisher) => bisher + 1)
    }

    return { status, daten, setDaten, ladeErneut }
}