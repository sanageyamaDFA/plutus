import { berechneAnteil } from './berechnungen'
import { formatiereEuro } from '../../shared/lib/zahlenformat'
import './Balkendiagramm.css'

export function Balkendiagramm({ eintraege, beschriftung }) {
    const hoechsterBetrag = Math.max(0, ...eintraege.map((eintrag) => eintrag.betrag))

    return (
        <ol className="balkendiagramm" aria-label={beschriftung}>
            {eintraege.map((eintrag) => {
                const beschreibung = `${eintrag.beschriftung}: ${formatiereEuro(eintrag.betrag)}`
                const className = eintrag.istHervorgehoben
                    ? 'balkendiagramm__balken balkendiagramm__balken--hervorgehoben'
                    : 'balkendiagramm__balken'

                return (
                    <li key={eintrag.id} className="balkendiagramm__eintrag" title={beschreibung}>
                        <span className="balkendiagramm__flaeche" aria-hidden="true">
                            <span
                                className={className}
                                style={{ height: `${berechneAnteil(eintrag.betrag, hoechsterBetrag)}%` }}
                            />
                        </span>
                        <span className="balkendiagramm__beschriftung" aria-hidden="true">
                            {eintrag.kurzbeschriftung}
                        </span>
                        <span className="visuell-versteckt">{beschreibung}</span>
                    </li>
                )
            })}
        </ol>
    )
}