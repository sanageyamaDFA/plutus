import { Button } from '../components/ui/Button'
import './KeinHaushaltseite.css'

export function KeinHaushaltseite({ onAbmelden }) {
    return (
        <div className="kein-haushalt">
            <h1 className="seitentitel">Noch kein Haushalt</h1>
            <p className="leerhinweis">Du gehörst noch keinem Haushalt an.</p>
            <Button variante="sekundaer" onClick={onAbmelden}>
                Abmelden
            </Button>
        </div>
    )
}