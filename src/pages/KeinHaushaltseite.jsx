import { useState } from 'react'
import { Haushaltsformular } from '../components/haushalte/Haushaltsformular'
import { Button } from '../components/ui/Button'
import './KeinHaushaltseite.css'

export function KeinHaushaltseite({ onHaushaltAnlegen, onAbmelden }) {
    const [istFormularOffen, setIstFormularOffen] = useState(false)

    return (
        <div className="kein-haushalt">
            <h1 className="seitentitel">Noch kein Haushalt</h1>
            <p className="leerhinweis">Lege einen Haushalt an, um deine Ausgaben zu erfassen.</p>
            <Button onClick={() => setIstFormularOffen(true)}>Haushalt anlegen</Button>
            <Button variante="sekundaer" onClick={onAbmelden}>
                Abmelden
            </Button>

            {istFormularOffen && (
                <Haushaltsformular
                    titel="Neuer Haushalt"
                    bestaetigung="Anlegen"
                    onSpeichern={onHaushaltAnlegen}
                    onSchliessen={() => setIstFormularOffen(false)}
                />
            )}
        </div>
    )
}