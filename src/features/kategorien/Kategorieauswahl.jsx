import { useId } from 'react'
import { KategorieSymbol } from './KategorieSymbol'
import './Kategorieauswahl.css'

export function Kategorieauswahl({ kategorien, gewaehlteId, onAuswahl }) {
    const gruppenName = useId()

    return (
        <fieldset className="kategorieauswahl">
            <legend className="formularlabel">Kategorie</legend>
            <div className="kategorieauswahl__raster">
                {kategorien.map((kategorie) => (
                    <label key={kategorie.id} className="kategorieauswahl__option">
                        <input
                            type="radio"
                            className="visuell-versteckt"
                            name={gruppenName}
                            checked={kategorie.id === gewaehlteId}
                            onChange={() => onAuswahl(kategorie.id)}
                        />
                        <KategorieSymbol symbol={kategorie.symbol} farbe={kategorie.farbe} />
                        <span className="kategorieauswahl__name">{kategorie.name}</span>
                    </label>
                ))}
            </div>
        </fieldset>
    )
}