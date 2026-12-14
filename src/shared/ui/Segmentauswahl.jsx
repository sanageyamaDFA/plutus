import { useId } from 'react'
import './Segmentauswahl.css'

export function Segmentauswahl({ legende, optionen, gewaehlterWert, onAuswahl }) {
    const gruppenName = useId()

    return (
        <fieldset className="segmentauswahl">
            <legend className="formularlabel">{legende}</legend>
            <div className="segmentauswahl__optionen">
                {optionen.map((option) => (
                    <label key={option.wert} className="segmentauswahl__option">
                        <input
                            type="radio"
                            className="visuell-versteckt"
                            name={gruppenName}
                            checked={option.wert === gewaehlterWert}
                            onChange={() => onAuswahl(option.wert)}
                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </fieldset>
    )
}