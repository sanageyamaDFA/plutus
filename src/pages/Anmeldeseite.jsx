import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { Eingabefeld } from '../components/ui/Eingabefeld'
import { Fehlermeldung } from '../components/ui/Fehlermeldung'
import { Passwortfeld } from '../components/ui/Passwortfeld'
import { pruefeAnmeldeeingaben } from '../utils/anmeldung'
import { ApiFehler, formuliereFehlermeldung } from '../api/client'
import './Anmeldeseite.css'

export function Anmeldeseite({ onAnmelden }) {
    const [eingaben, setEingaben] = useState({ email: '', passwort: '' })
    const [fehler, setFehler] = useState({})
    const [istFehlgeschlagen, setIstFehlgeschlagen] = useState(false)

    const [istAnmeldend, setIstAnmeldend] = useState(false)
    const [anmeldefehler, setAnmeldefehler] = useState(null)


    function aendere(feld, wert) {
        setEingaben((bisher) => ({ ...bisher, [feld]: wert }))
        setFehler((bisher) => ({ ...bisher, [feld]: undefined }))
    }

    async function meldeAn(ereignis) {
        ereignis.preventDefault()

        const gefundeneFehler = pruefeAnmeldeeingaben(eingaben)
        if (Object.keys(gefundeneFehler).length > 0) {
            setFehler(gefundeneFehler)
            return
        }

        setIstAnmeldend(true)
        setAnmeldefehler(null)
        try {
            await onAnmelden(eingaben.email, eingaben.passwort)
        } catch (fehler) {
            const sindZugangsdatenFalsch = fehler instanceof ApiFehler && fehler.status === 401
            setAnmeldefehler(
                sindZugangsdatenFalsch
                    ? 'E-Mail oder Passwort ist falsch. Bitte versuche es erneut.'
                    : formuliereFehlermeldung(fehler),
            )
            setIstAnmeldend(false)
        }
    }

    return (
        <div className="anmeldeseite">
            <header className="anmeldeseite__kopf">
                <div className="anmeldeseite__logo" aria-hidden="true" />
                <h1 className="anmeldeseite__titel">Plutus</h1>
                <p className="anmeldeseite__untertitel">Gemeinsam den Überblick behalten</p>
            </header>

            <form className="anmeldeseite__formular" onSubmit={meldeAn} noValidate>
                {anmeldefehler && <Fehlermeldung>{anmeldefehler}</Fehlermeldung>}

                <Eingabefeld
                    label="E-Mail"
                    type="email"
                    autoComplete="username"
                    placeholder="name@beispiel.de"
                    value={eingaben.email}
                    fehler={fehler.email}
                    onChange={(ereignis) => aendere('email', ereignis.target.value)}
                />

                <Passwortfeld
                    label="Passwort"
                    autoComplete="current-password"
                    placeholder="Passwort eingeben"
                    value={eingaben.passwort}
                    fehler={fehler.passwort}
                    onChange={(ereignis) => aendere('passwort', ereignis.target.value)}
                />

                <Button type="submit" disabled={istAnmeldend}>
                    {istAnmeldend ? 'Wird angemeldet …' : 'Anmelden'}
                </Button>
            </form>

            <p className="anmeldeseite__hinweis">
                Testzugang: leandro@beispiel.de oder max@beispiel.de, Passwort „plutus“
            </p>
        </div>
    )
}