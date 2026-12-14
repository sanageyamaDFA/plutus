import './Avatar.css'
import { alsCSSFarbe } from '../lib/farben'

export function Avatar({ initial, name, farbe }) {
    return (
        <span className="avatar" title={name} style={{ backgroundColor: alsCSSFarbe(farbe) }}>{initial}</span>
    )
}