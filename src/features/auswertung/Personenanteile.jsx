import { berechneAnteil } from './berechnungen'
import { formatiereEuro } from '../../shared/lib/zahlenformat'
import { Anteilsbalken } from '../../shared/ui/Anteilsbalken'
import { Avatar } from '../../shared/ui/Avatar'
import './Personenanteile.css'

export function Personenanteile({ personen, gesamtbetrag }) {
    return (
        <ul className="personenanteile">
            {personen.map((person) => {
                const anteil = berechneAnteil(person.betrag, gesamtbetrag)

                return (
                    <li key={person.id} className="personenanteile__eintrag">
                        <Avatar initial={person.initial} name={person.name} farbe={person.farbe} />
                        <span className="personenanteile__text">
                            <span className="personenanteile__name">{person.name}</span>
                            <Anteilsbalken anteil={anteil} farbe={person.farbe} />
                        </span>
                        <span className="personenanteile__werte">
                            <span className="personenanteile__betrag">{formatiereEuro(person.betrag)}</span>
                            <span className="personenanteile__anteil">{Math.round(anteil)} %</span>
                        </span>
                    </li>
                )
            })}
        </ul>
    )
}