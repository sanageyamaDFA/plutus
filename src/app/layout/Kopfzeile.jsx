import './Kopfzeile.css'
import { Avatar } from '../../shared/ui/Avatar'
import { ChevronDown, Menu } from 'lucide-react'

export function Kopfzeile({ haushaltsName, mitglieder, onMenueOeffnen, onHaushaltsauswahlOeffnen }) {

    return (
        <header className="kopfzeile">
            <button className="kopfzeile__menue" aria-label="Menü öffnen" onClick={onMenueOeffnen}>
                <Menu />
            </button>

            <button
                className="kopfzeile__haushalt"
                aria-haspopup="dialog"
                onClick={onHaushaltsauswahlOeffnen}
            >
                {haushaltsName}
                <ChevronDown />
            </button>

            <div className="kopfzeile__mitglieder">
                {mitglieder.map((mitglied) => (
                    <Avatar
                        key={mitglied.id}
                        initial={mitglied.initial}
                        name={mitglied.name}
                        farbe={mitglied.farbe}
                    />
                ))}
            </div>
        </header>
    )
}