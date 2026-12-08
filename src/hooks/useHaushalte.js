import { useCallback, useState } from 'react'
import { erstellePlutusApi } from '../api/plutusApi'
import { useServerdaten } from './useServerdaten'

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
        // Ohne Speicher gilt die Auswahl nur bis zum Neuladen
    }
}

export function useHaushalte(zugang, nutzerId) {
    const lade = useCallback(() => erstellePlutusApi(zugang).ladeHaushalte(), [zugang])
    const { status, daten: haushalte, ladeErneut } = useServerdaten(lade, [])
    const [gewaehlteId, setGewaehlteId] = useState(() => leseGemerktenHaushalt(nutzerId))

    // Die gemerkte Auswahl gilt nur, wenn die Person dort noch Mitglied ist
    const aktiverHaushalt =
        haushalte.find((haushalt) => haushalt.id === gewaehlteId) ?? haushalte[0] ?? null

    function waehleHaushalt(haushaltId) {
        setGewaehlteId(haushaltId)
        merkeHaushalt(nutzerId, haushaltId)
    }

    return { status, haushalte, aktiverHaushalt, waehleHaushalt, ladeErneut }
}