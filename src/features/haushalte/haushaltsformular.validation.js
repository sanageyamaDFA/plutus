export const MAX_LAENGE_HAUSHALTSNAME = 40

export function pruefeHaushaltsname(name) {
    return name.trim() === '' ? 'Bitte gib einen Namen ein.' : null
}