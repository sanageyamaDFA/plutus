import { useCallback, useMemo } from 'react'
import { erstellePlutusApi } from '../shared/api/plutusApi'
import { useServerdaten } from '../shared/hooks/useServerdaten'

const KEINE_DATEN = { haushalt: null, kategorien: [], ausgaben: [] }

export function useHaushaltsdaten(zugang, haushaltId) {
    const api = useMemo(
        () => erstellePlutusApi(zugang).fuerHaushalt(haushaltId),
        [zugang, haushaltId],
    )

    const lade = useCallback(async () => {
        const [haushalt, kategorien, ausgaben] = await Promise.all([
            api.ladeHaushalt(),
            api.ladeKategorien(),
            api.ladeAusgaben(),
        ])
        return { haushalt, kategorien, ausgaben }
    }, [api])

    const { status, daten, setDaten, ladeErneut } = useServerdaten(lade, KEINE_DATEN)

    async function legeAusgabeAn(werte) {
        const neu = await api.legeAusgabeAn(werte)
        setDaten((bisher) => ({ ...bisher, ausgaben: [...bisher.ausgaben, neu] }))
    }

    async function aktualisiereAusgabe(id, werte) {
        const geaendert = await api.aktualisiereAusgabe(id, werte)
        setDaten((bisher) => ({
            ...bisher,
            ausgaben: bisher.ausgaben.map((ausgabe) => (ausgabe.id === id ? geaendert : ausgabe)),
        }))
    }

    async function loescheAusgabe(id) {
        await api.loescheAusgabe(id)
        setDaten((bisher) => ({
            ...bisher,
            ausgaben: bisher.ausgaben.filter((ausgabe) => ausgabe.id !== id),
        }))
    }

    const mitglieder = daten.haushalt?.mitglieder ?? []
    const ehemaligeMitglieder = daten.haushalt?.ehemaligeMitglieder ?? []

    return {
        status,
        mitglieder,
        ehemaligeMitglieder,
        personen: [...mitglieder, ...ehemaligeMitglieder],
        kategorien: daten.kategorien,
        ausgaben: daten.ausgaben,
        ladeErneut,
        legeAusgabeAn,
        aktualisiereAusgabe,
        loescheAusgabe,
    }
}