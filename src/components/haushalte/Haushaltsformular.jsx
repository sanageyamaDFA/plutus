import { useState } from 'react'
import { formuliereFehlermeldung } from '../../api/client'
import { MAX_LAENGE_HAUSHALTSNAME, pruefeHaushaltsname } from '../../utils/haushalte'
import { Bottomsheet } from '../ui/Bottomsheet'
import { Button } from '../ui/Button'
import { Eingabefeld } from '../ui/Eingabefeld'
import { Fehlermeldung } from '../ui/Fehlermeldung'
import './Haushaltsformular.css'

export function Haushaltsformular({ titel, anfangsname = '', bestaetigung, onSpeichern, onSchliessen }) {
    const [name, setName] = useState(anfangsname)
    const [fehler, setFehler] = useState(null)
    const [istSpeichernd, setIstSpeichernd] = useState(false)
    const [speicherfehler, setSpeicherfehler] = useState(null)

    function aendereName(ereignis) {
        setName(ereignis.target.value)
        setFehler(null)
    }

    async function speichere(ereignis) {
        ereignis.preventDefault()

        const gefundenerFehler = pruefeHaushaltsname(name)
        if (gefundenerFehler) {
            setFehler(gefundenerFehler)
            return
        }

        setIstSpeichernd(true)
        setSpeicherfehler(null)
        try {
            await onSpeichern(name.trim())
        } catch (fehler) {
            setSpeicherfehler(formuliereFehlermeldung(fehler))
            setIstSpeichernd(false)
        }
    }

    return (
        <Bottomsheet offen titel={titel} onSchliessen={onSchliessen}>
            <form className="haushaltsformular" onSubmit={speichere} noValidate>
                <Eingabefeld
                    label="Name"
                    placeholder="z. B. WG Lindenstraße"
                    autoComplete="off"
                    maxLength={MAX_LAENGE_HAUSHALTSNAME}
                    value={name}
                    fehler={fehler}
                    onChange={aendereName}
                />
                {speicherfehler && <Fehlermeldung>{speicherfehler}</Fehlermeldung>}
                <Button type="submit" disabled={istSpeichernd}>
                    {istSpeichernd ? 'Wird gespeichert …' : bestaetigung}
                </Button>
            </form>
        </Bottomsheet>
    )
}