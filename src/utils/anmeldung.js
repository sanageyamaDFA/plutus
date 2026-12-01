export function pruefeAnmeldeeingaben(eingaben) {
    const fehler = {}

    if (eingaben.email.trim() === '') {
        fehler.email = 'Gib deine E-Mail-Adresse ein.'
    }
    if (eingaben.passwort === '') {
        fehler.passwort = 'Gib dein Passwort ein.'
    }

    return fehler
}