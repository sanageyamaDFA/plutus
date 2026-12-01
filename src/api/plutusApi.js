import { anfrage } from './client'

// Server = Cent, Frontend = Euro ==> Umrechnung hier
function ausServer({ betragInCent, ...ausgabe }) {
    return { ...ausgabe, betrag: betragInCent / 100 }
}

function fuerServer({ betrag, ...daten }) {
    return { ...daten, betragInCent: Math.round(betrag * 100) }
}


function kodiereBase64(text) {
    // btoa kennt nur einfache Zeichen; so funktionieren auch Umlaute im Passwort
    const bytes = new TextEncoder().encode(text)
    return btoa(String.fromCharCode(...bytes))
}

function erstelleZugang(email, passwort) {
    return `Basic ${kodiereBase64(`${email.trim().toLowerCase()}:${passwort}`)}`
}

export async function sendeAnmeldung(email, passwort) {
    const zugang = erstelleZugang(email, passwort)
    const mitglied = await anfrage('/login', { methode: 'POST', zugang })
    return { zugang, mitglied }
}


export function erstellePlutusApi(zugang) {
    return {
        ladeHaushalt: () => anfrage('/haushalt', { zugang }),
        ladeKategorien: () => anfrage('/kategorien', { zugang }),

        async ladeAusgaben() {
            const ausgaben = await anfrage('/ausgaben', { zugang })
            return ausgaben.map(ausServer)
        },

        async legeAusgabeAn(daten) {
            const ausgabe = await anfrage('/ausgaben', { methode: 'POST', daten: fuerServer(daten), zugang })
            return ausServer(ausgabe)
        },

        async aktualisiereAusgabe(id, daten) {
            const ausgabe = await anfrage(`/ausgaben/${id}`, {
                methode: 'PUT',
                daten: fuerServer(daten),
                zugang,
            })
            return ausServer(ausgabe)
        },

        async loescheAusgabe(id) {
            await anfrage(`/ausgaben/${id}`, { methode: 'DELETE', zugang })
        },
    }
}

export async function ladeHaushalt() {
    return anfrage('/haushalt')
}

export async function ladeKategorien() {
    return anfrage('/kategorien')
}

export async function ladeAusgaben() {
    const ausgaben = await anfrage('/ausgaben')
    return ausgaben.map(ausServer)
}

export async function legeAusgabeAn(daten) {
    const ausgabe = await anfrage('/ausgaben', { methode: 'POST', daten: fuerServer(daten) })
    return ausServer(ausgabe)
}

export async function aktualisiereAusgabe(id, daten) {
    const ausgabe = await anfrage(`/ausgaben/${id}`, { methode: 'PUT', daten: fuerServer(daten) })
    return ausServer(ausgabe)
}

export async function loescheAusgabe(id) {
    await anfrage(`/ausgaben/${id}`, { methode: 'DELETE' })
}