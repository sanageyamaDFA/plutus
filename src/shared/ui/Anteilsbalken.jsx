import { alsCSSFarbe } from '../../features/kategorien/kategorieSymbole'
import './Anteilsbalken.css'

export function Anteilsbalken({ anteil, farbe }) {
    return (
        <span className="anteilsbalken" aria-hidden="true">
            <span
                className="anteilsbalken__fuellung"
                style={{ width: `${anteil}%`, backgroundColor: alsCSSFarbe(farbe) }}
            />
        </span>
    )
}