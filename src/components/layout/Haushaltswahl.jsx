import { Check } from 'lucide-react'
import { Bottomsheet } from '../ui/Bottomsheet'
import './Haushaltswahl.css'

export function Haushaltswahl({ offen, haushalte, aktiveId, onAuswahl, onSchliessen }) {
    return (
        <Bottomsheet offen={offen} titel="Haushalt wechseln" onSchliessen={onSchliessen}>
            <ul className="haushaltswahl">
                {haushalte.map((haushalt) => {
                    const istAktiv = haushalt.id === aktiveId
                    return (
                        <li key={haushalt.id}>
                            <button
                                className="haushaltswahl__option"
                                aria-current={istAktiv ? 'true' : undefined}
                                onClick={() => onAuswahl(haushalt.id)}
                            >
                                {haushalt.name}
                                {istAktiv && <Check aria-hidden="true" />}
                            </button>
                        </li>
                    )
                })}
            </ul>
        </Bottomsheet>
    )
}