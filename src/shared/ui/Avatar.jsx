import './Avatar.css'
import { alsCSSFarbe } from '../../features/kategorien/kategorieSymbole'

export function Avatar({ initial, name, farbe }) {
    return (
        <span className="avatar" title={name} style={{ backgroundColor: alsCSSFarbe(farbe) }}>{initial}</span>
    )
}