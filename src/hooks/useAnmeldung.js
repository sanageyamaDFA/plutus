import { useEffect, useState } from 'react'
import { ApiFehler } from '../api/client'
import { erstelleZugang, ladeAngemeldetesMitglied } from '../api/plutusApi'
import { leseZugang, loescheZugang, speichereZugang } from '../auth/zugangsCookie'

export const ANMELDESTATUS = Object.freeze({
    PRUEFEND: 'pruefend',
    ABGEMELDET: 'abgemeldet',
    ANGEMELDET: 'angemeldet',
})

const ABGEMELDET = Object.freeze({ status: ANMELDESTATUS.ABGEMELDET, zugang: null, mitglied: null })

function erstelleAnfangszustand() {
    const zugang = leseZugang()
    return zugang ? { status: ANMELDESTATUS.PRUEFEND, zugang, mitglied: null } : ABGEMELDET
}

export function useAnmeldung() {
    const [zustand, setZustand] = useState(erstelleAnfangszustand)
    useEffect(() => {
        if (zustand.status !== ANMELDESTATUS.PRUEFEND) return

        let istVeraltet = false
        ladeAngemeldetesMitglied(zustand.zugang)
            .then((mitglied) => {
                if (istVeraltet) return
                setZustand({ status: ANMELDESTATUS.ANGEMELDET, zugang: zustand.zugang, mitglied })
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
        const mitglied = await ladeAngemeldetesMitglied(zugang)
        speichereZugang(zugang)
        setZustand({ status: ANMELDESTATUS.ANGEMELDET, zugang, mitglied })
    }

    function meldeAb() {
        loescheZugang()
        setZustand(ABGEMELDET)
    }

    return { ...zustand, meldeAn, meldeAb }
}