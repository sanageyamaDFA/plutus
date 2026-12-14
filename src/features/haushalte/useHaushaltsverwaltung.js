import { useCallback, useMemo, useState } from 'react'
import { erstellePlutusApi } from '../../shared/api/plutusApi'
import { sortiereNachName } from '../../shared/lib/listen'
import { useServerdaten } from '../../shared/hooks/useServerdaten'

function speicherschluessel(nutzerId) {
    return `plutus_haushalt_${nutzerId}`
}

function leseGemerktenHaushalt(nutzerId) {
    try {
        return localStorage.getItem(speicherschluessel(nutzerId))
    } catch {
        return null
    }
}

function merkeHaushalt(nutzerId, haushaltId) {
    try {
        localStorage.setItem(speicherschluessel(nutzerId), haushaltId)
    } catch {
        // Speicher nicht verfügbar: Auswahl gilt dann nur bis zum Neuladen
    }
}

export function useHaushaltsverwaltung(zugang, nutzerId) {
    const api = useMemo(() => erstellePlutusApi(zugang), [zugang])
    const lade = useCallback(() => api.ladeHaushalte(), [api])
    const { status, daten: haushalte, setDaten: setHaushalte, ladeErneut } = useServerdaten(lade, [])
    const [gewaehlteId, setGewaehlteId] = useState(() => leseGemerktenHaushalt(nutzerId))

    const aktiverHaushalt =
        haushalte.find((haushalt) => haushalt.id === gewaehlteId) ?? haushalte[0] ?? null

    function waehleHaushalt(haushaltId) {
        setGewaehlteId(haushaltId)
        merkeHaushalt(nutzerId, haushaltId)
    }

    async function legeHaushaltAn(name) {
        const neu = await api.legeHaushaltAn(name)
        setHaushalte((bisher) => sortiereNachName([...bisher, neu]))
        waehleHaushalt(neu.id)
    }

    async function benenneHaushaltUm(haushaltId, name) {
        const geaendert = await api.fuerHaushalt(haushaltId).benenneUm(name)
        setHaushalte((bisher) =>
            sortiereNachName(bisher.map((haushalt) => (haushalt.id === haushaltId ? geaendert : haushalt))),
        )
    }

    async function verlasseHaushalt(haushaltId) {
        await api.fuerHaushalt(haushaltId).verlasse()
        setHaushalte((bisher) => bisher.filter((haushalt) => haushalt.id !== haushaltId))
    }

    return {
        status,
        haushalte,
        aktiverHaushalt,
        ladeErneut,
        waehleHaushalt,
        legeHaushaltAn,
        benenneHaushaltUm,
        verlasseHaushalt,
    }
}