import { istObjekt } from '../shared/validation.js'

const MAX_LAENGE_NAME = 40

export function pruefeHaushalt(daten) {
    if (!istObjekt(daten)) {
        return { allgemein: 'Erwartet wird ein Objekt mit dem Namen des Haushalts.' }
    }

    const fehler = {}

    if (typeof daten.name !== 'string' || daten.name.trim() === '') {
        fehler.name = 'Darf nicht leer sein.'
    } else if (daten.name.trim().length > MAX_LAENGE_NAME) {
        fehler.name = `Darf höchstens ${MAX_LAENGE_NAME} Zeichen lang sein.`
    }

    return fehler
}

export function bereinigeHaushalt(daten) {
    return { name: daten.name.trim() }
}