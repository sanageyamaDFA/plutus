import { anfrage } from './apiClient'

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

export function erstelleZugang(email, passwort) {
    return `Basic ${kodiereBase64(`${email.trim().toLowerCase()}:${passwort}`)}`
}

export async function ladeAngemeldetenNutzer(zugang) {
    return anfrage('/login', { methode: 'POST', zugang })
}

function erstelleHaushaltsApi(zugang, haushaltId) {
    const basis = `/haushalte/${encodeURIComponent(haushaltId)}`

    return {
        ladeHaushalt: () => anfrage(basis, { zugang }),
        ladeKategorien: () => anfrage(`${basis}/kategorien`, { zugang }),

        async ladeAusgaben() {
            const ausgaben = await anfrage(`${basis}/ausgaben`, { zugang })
            return ausgaben.map(ausServer)
        },

        async legeAusgabeAn(daten) {
            const ausgabe = await anfrage(`${basis}/ausgaben`, {
                methode: 'POST',
                daten: fuerServer(daten),
                zugang,
            })
            return ausServer(ausgabe)
        },

        async aktualisiereAusgabe(id, daten) {
            const ausgabe = await anfrage(`${basis}/ausgaben/${id}`, {
                methode: 'PUT',
                daten: fuerServer(daten),
                zugang,
            })
            return ausServer(ausgabe)
        },

        async loescheAusgabe(id) {
            await anfrage(`${basis}/ausgaben/${id}`, { methode: 'DELETE', zugang })
        },

        benenneUm: (name) => anfrage(basis, { methode: 'PATCH', daten: { name }, zugang }),

        async verlasse() {
            await anfrage(`${basis}/mitgliedschaft`, { methode: 'DELETE', zugang })
        },
    }
}

export function erstellePlutusApi(zugang) {
    return {
        legeHaushaltAn: (name) => anfrage('/haushalte', { methode: 'POST', daten: { name }, zugang }),
        ladeHaushalte: () => anfrage('/haushalte', { zugang }),
        fuerHaushalt: (haushaltId) => erstelleHaushaltsApi(zugang, haushaltId),
    }
}