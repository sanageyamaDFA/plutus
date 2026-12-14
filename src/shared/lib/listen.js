export function findeNachId(liste, id) {
    return liste.find((eintrag) => eintrag.id === id)
}

export function sortiereNachName(liste) {
    return liste.toSorted((a, b) => a.name.localeCompare(b.name, 'de'))
}