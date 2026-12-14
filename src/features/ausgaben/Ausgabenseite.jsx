import { useState } from 'react'
import { Ausgabenliste } from './Ausgabenliste'
import { Filterauswahl } from '../../shared/ui/Filterauswahl'
import { gruppiereNachDatum } from './ausgabenAbfragen'
import { formatiereTagesueberschrift, heuteAlsIsoDatum } from '../../shared/lib/datum'
import './Ausgabenseite.css'

const ALLE = 'alle'

export function Ausgabenseite({ ausgaben, kategorien, personen, onAusgabeAuswahl }) {
    const [kategorieFilter, setKategorieFilter] = useState(ALLE)

    const gefilterteAusgaben =
        kategorieFilter === ALLE
            ? ausgaben
            : ausgaben.filter((ausgabe) => ausgabe.kategorieId === kategorieFilter)
    const tage = gruppiereNachDatum(gefilterteAusgaben)
    const heute = heuteAlsIsoDatum()

    const filteroptionen = [
        { id: ALLE, label: 'Alle' },
        ...kategorien.map((kategorie) => ({ id: kategorie.id, label: kategorie.name })),
    ]

    return (
        <div className="ausgabenseite">
            <h1 className="seitentitel">Ausgaben</h1>
            <Filterauswahl
                optionen={filteroptionen}
                aktiveId={kategorieFilter}
                beschriftung="Nach Kategorie filtern"
                onAuswahl={setKategorieFilter}
            />

            {tage.length === 0 && (
                <p className="leerhinweis">Hier gibt es noch keine Ausgaben.</p>
            )}

            {tage.map((tag) => (
                <section key={tag.datum} className="ausgabenseite__tag">
                    <h2 className="ausgabenseite__datum">
                        {formatiereTagesueberschrift(tag.datum, heute)}
                    </h2>
                    <Ausgabenliste
                        ausgaben={tag.ausgaben}
                        kategorien={kategorien}
                        personen={personen}
                        onAuswahl={onAusgabeAuswahl}
                    />
                </section>
            ))}
        </div>
    )
}