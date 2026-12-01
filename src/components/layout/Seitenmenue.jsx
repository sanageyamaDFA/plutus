import { LogOut } from 'lucide-react'
import { useModalerDialog } from '../../hooks/useModalerDialog'
import { Avatar } from '../ui/Avatar'
import './Seitenmenue.css'

export function Seitenmenue({ offen, mitglied, onAbmelden, onSchliessen }) {
    const dialogRef = useModalerDialog(offen)

    function schliesseBeiKlickDaneben(ereignis) {
        if (ereignis.target === ereignis.currentTarget) {
            onSchliessen()
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="seitenmenue"
            aria-label="Menü"
            onClose={onSchliessen}
            onClick={schliesseBeiKlickDaneben}
        >
            <div className="seitenmenue__inhalt">
                <div className="seitenmenue__kopf">
                    <Avatar initial={mitglied.initial} name={mitglied.name} farbe={mitglied.farbe} />
                    <p className="seitenmenue__name">{mitglied.name}</p>
                    <p className="seitenmenue__email">{mitglied.email}</p>
                </div>

                <button className="seitenmenue__abmelden" onClick={onAbmelden}>
                    <LogOut />
                    Abmelden
                </button>
            </div>
        </dialog>
    )
}