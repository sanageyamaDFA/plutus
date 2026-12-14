function vergleicheNeuesteZuerst(a, b) {
    return b.datum.localeCompare(a.datum) || b.erstelltAm.localeCompare(a.erstelltAm)
}

export function gruppiereNachDatum(ausgaben) {
    const sortiert = ausgaben.toSorted(vergleicheNeuesteZuerst)
    const gruppen = Object.groupBy(sortiert, (ausgabe) => ausgabe.datum)

    return Object.entries(gruppen).map(([datum, ausgabenDesTages]) => ({
        datum,
        ausgaben: ausgabenDesTages,
    }))
}

export function sortiereNeuesteZuerst(ausgaben) {
    return ausgaben.toSorted(vergleicheNeuesteZuerst)
}

export function ermittleNeuesteAusgaben(ausgaben, anzahl) {
    return sortiereNeuesteZuerst(ausgaben).slice(0, anzahl)
}
