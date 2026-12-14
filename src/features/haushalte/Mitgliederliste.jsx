import { Avatar } from '../../shared/ui/Avatar'
import './Mitgliederliste.css'

export function Mitgliederliste({ personen, nutzerId }) {
    return (
        <ul className="kartenliste mitgliederliste">
            {personen.map((person) => (
                <li key={person.id} className="mitgliederliste__eintrag">
                    <Avatar initial={person.initial} name={person.name} farbe={person.farbe} />
                    <span className="mitgliederliste__text">
                        <span className="mitgliederliste__name">
                            {person.name}
                            {person.id === nutzerId && <span className="mitgliederliste__du"> (du)</span>}
                        </span>
                        <span className="mitgliederliste__email">{person.email}</span>
                    </span>
                </li>
            ))}
        </ul>
    )
}