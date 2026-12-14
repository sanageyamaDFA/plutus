import { useEffect, useState } from 'react'
import { ApiFehler } from '../../shared/api/apiClient'
import { erstelleZugang, ladeAngemeldetenNutzer } from '../../shared/api/plutusApi'
import { leseZugang, loescheZugang, speichereZugang } from './zugangsCookie'

export const ANMELDESTATUS = Object.freeze({
    PRUEFEND: 'pruefend',
    ABGEMELDET: 'abgemeldet',
    ANGEMELDET: 'angemeldet',
})

const ABGEMELDET = Object.freeze({ status: ANMELDESTATUS.ABGEMELDET, zugang: null, nutzer: null })

function erstelleAnfangszustand() {
    const zugang = leseZugang()
    return zugang ? { status: ANMELDESTATUS.PRUEFEND, zugang, nutzer: null } : ABGEMELDET
}

export function useAnmeldung() {
    const [zustand, setZustand] = useState(erstelleAnfangszustand)
    useEffect(() => {
        if (zustand.status !== ANMELDESTATUS.PRUEFEND) return

        let istVeraltet = false
        ladeAngemeldetenNutzer(zustand.zugang)
            .then((nutzer) => {
                if (istVeraltet) return
                setZustand({ status: ANMELDESTATUS.ANGEMELDET, zugang: zustand.zugang, nutzer })
            })
            .catch((fehler) => {
                if (istVeraltet) return
                if (fehler instanceof ApiFehler && fehler.status === 401) {
                    loescheZugang()
                }
                setZustand(ABGEMELDET)
            })

        return () => {
            istVeraltet = true
        }
    }, [zustand.status, zustand.zugang])

    async function meldeAn(email, passwort) {
        const zugang = erstelleZugang(email, passwort)
        const nutzer = await ladeAngemeldetenNutzer(zugang)
        speichereZugang(zugang)
        setZustand({ status: ANMELDESTATUS.ANGEMELDET, zugang, nutzer })
    }

    function meldeAb() {
        loescheZugang()
        setZustand(ABGEMELDET)
    }

    return { ...zustand, meldeAn, meldeAb }
}