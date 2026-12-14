export function istObjekt(wert) {
    return typeof wert === 'object' && wert !== null && !Array.isArray(wert)
}

export function hatFehler(fehler) {
    return Object.keys(fehler).length > 0
}